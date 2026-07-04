const { query } = require('./sql');

const baseSelect = `
  SELECT i.*, u.name AS organisasi_name, k.nama_kategori
  FROM inventaris i
  JOIN users u ON u.id = i.organisasi_id
  JOIN kategori_inventaris k ON k.id = i.kategori_inventaris_id
`;

const listInventaris = async ({ limit, offset, organisasi_id, kategori_inventaris_id, search }) => {
  const params = [];
  let where = 'WHERE 1=1';
  if (organisasi_id) { params.push(organisasi_id); where += ` AND i.organisasi_id = $${params.length}`; }
  if (kategori_inventaris_id) { params.push(kategori_inventaris_id); where += ` AND i.kategori_inventaris_id = $${params.length}`; }
  if (search) { params.push(`%${search}%`); where += ` AND i.nama_inventaris ILIKE $${params.length}`; }
  params.push(limit, offset);
  const result = await query(`${baseSelect} ${where} ORDER BY i.id DESC LIMIT $${params.length - 1} OFFSET $${params.length}`, params);
  return result.rows;
};

const countInventaris = async ({ organisasi_id, kategori_inventaris_id, search }) => {
  const params = [];
  let where = 'WHERE 1=1';
  if (organisasi_id) { params.push(organisasi_id); where += ` AND organisasi_id = $${params.length}`; }
  if (kategori_inventaris_id) { params.push(kategori_inventaris_id); where += ` AND kategori_inventaris_id = $${params.length}`; }
  if (search) { params.push(`%${search}%`); where += ` AND nama_inventaris ILIKE $${params.length}`; }
  return (await query(`SELECT COUNT(*)::int AS total FROM inventaris ${where}`, params)).rows[0].total;
};

const findAvailableInventaris = async ({ limit, offset, organisasi_id, tanggal_mulai, tanggal_selesai, search }) => {
  const params = [tanggal_mulai, tanggal_selesai];
  let where = `WHERE i.jumlah_inventaris > 0`;
  if (organisasi_id) { params.push(organisasi_id); where += ` AND i.organisasi_id = $${params.length}`; }
  if (search) { params.push(`%${search}%`); where += ` AND i.nama_inventaris ILIKE $${params.length}`; }

  const result = await query(
    `
    SELECT
      i.*,
      u.name AS organisasi_name,
      k.nama_kategori,
      GREATEST(i.jumlah_inventaris - COALESCE(booked.total_dipinjam, 0), 0) AS jumlah_tersedia
    FROM inventaris i
    JOIN users u ON u.id = i.organisasi_id
    JOIN kategori_inventaris k ON k.id = i.kategori_inventaris_id
    LEFT JOIN LATERAL (
      SELECT SUM(pi.jumlah_dipinjam)::int AS total_dipinjam
      FROM pengajuan_inventaris pi
      JOIN pengajuan p ON p.id = pi.pengajuan_id
      WHERE pi.inventaris_id = i.id
        AND p.status IN ('pending', 'approved', 'overdue')
        AND p.tanggal_mulai <= $2
        AND p.tanggal_selesai >= $1
    ) booked ON TRUE
    ${where}
    AND GREATEST(i.jumlah_inventaris - COALESCE(booked.total_dipinjam, 0), 0) > 0
    ORDER BY i.id DESC
    LIMIT $${params.length + 1} OFFSET $${params.length + 2}
    `,
    [...params, limit, offset]
  );
  return result.rows;
};

const countAvailableInventaris = async ({ organisasi_id, tanggal_mulai, tanggal_selesai, search }) => {
  const params = [tanggal_mulai, tanggal_selesai];
  let where = `WHERE i.jumlah_inventaris > 0`;
  if (organisasi_id) { params.push(organisasi_id); where += ` AND i.organisasi_id = $${params.length}`; }
  if (search) { params.push(`%${search}%`); where += ` AND i.nama_inventaris ILIKE $${params.length}`; }
  return (await query(
    `
    SELECT COUNT(*)::int AS total
    FROM (
      SELECT i.id
      FROM inventaris i
      LEFT JOIN LATERAL (
        SELECT SUM(pi.jumlah_dipinjam)::int AS total_dipinjam
        FROM pengajuan_inventaris pi
        JOIN pengajuan p ON p.id = pi.pengajuan_id
        WHERE pi.inventaris_id = i.id
          AND p.status IN ('pending', 'approved', 'overdue')
          AND p.tanggal_mulai <= $2
          AND p.tanggal_selesai >= $1
      ) booked ON TRUE
      ${where}
      AND GREATEST(i.jumlah_inventaris - COALESCE(booked.total_dipinjam, 0), 0) > 0
    ) x
    `,
    params
  )).rows[0].total;
};

const createInventaris = async (data) => (await query(
  `INSERT INTO inventaris
   (organisasi_id, kategori_inventaris_id, nama_inventaris, gambar_inventaris, deskripsi_inventaris, jumlah_inventaris, harga_inventaris, kondisi)
   VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
   RETURNING *`,
  [data.organisasi_id, data.kategori_inventaris_id, data.nama_inventaris, data.gambar_inventaris || null, data.deskripsi_inventaris, data.jumlah_inventaris, data.harga_inventaris, data.kondisi]
)).rows[0];

const updateInventaris = async (id, data) => {
  const fields = [];
  const params = [];
  for (const key of ['kategori_inventaris_id', 'nama_inventaris', 'gambar_inventaris', 'deskripsi_inventaris', 'jumlah_inventaris', 'harga_inventaris', 'kondisi']) {
    if (data[key] !== undefined) {
      params.push(data[key]);
      fields.push(`${key} = $${params.length}`);
    }
  }
  if (fields.length === 0) {
    return getInventarisById(id);
  }
  params.push(id);
  return (await query(`UPDATE inventaris SET ${fields.join(', ')} WHERE id = $${params.length} RETURNING *`, params)).rows[0] || null;
};

const deleteInventaris = async (id) => query('DELETE FROM inventaris WHERE id = $1', [id]);

const getInventarisByOrg = async (organisasi_id) => (await query(baseSelect + ' WHERE i.organisasi_id = $1 ORDER BY i.id DESC', [organisasi_id])).rows;

const getInventarisById = async (id) => (await query(baseSelect + ' WHERE i.id = $1 LIMIT 1', [id])).rows[0] || null;

module.exports = {
  listInventaris,
  countInventaris,
  findAvailableInventaris,
  countAvailableInventaris,
  createInventaris,
  updateInventaris,
  deleteInventaris,
  getInventarisByOrg,
  getInventarisById,
};
