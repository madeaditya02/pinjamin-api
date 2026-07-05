const { query, pool } = require('./sql');

const getPengajuanById = async (id) => {
  const result = await query(
    `SELECT p.*, u.name AS user_name, a.name AS approved_by_name,
      COALESCE(
        json_agg(
          json_build_object(
            'id', pi.id,
            'inventaris_id', pi.inventaris_id,
            'jumlah_dipinjam', pi.jumlah_dipinjam,
            'nama_inventaris', i.nama_inventaris,
            'gambar_inventaris', i.gambar_inventaris
          )
        ) FILTER (WHERE pi.id IS NOT NULL),
        '[]'
      ) AS items
     FROM pengajuan p
     JOIN users u ON u.id = p.user_id
     LEFT JOIN users a ON a.id = p.approved_by
     LEFT JOIN pengajuan_inventaris pi ON pi.pengajuan_id = p.id
     LEFT JOIN inventaris i ON i.id = pi.inventaris_id
     WHERE p.id = $1
     GROUP BY p.id, u.name, a.name
     LIMIT 1`,
    [id]
  );
  return result.rows[0] || null;
};

const getPengajuanOrganisasiDetail = async (id, organisasi_id) => {
  const result = await query(
    `SELECT
      p.*,
      u.name AS user_name,
      a.name AS approved_by_name,
      COALESCE(
        json_agg(
          json_build_object(
            'id', pi.id,
            'inventaris_id', pi.inventaris_id,
            'jumlah_dipinjam', pi.jumlah_dipinjam,
            'nama_inventaris', i.nama_inventaris,
            'gambar_inventaris', i.gambar_inventaris,
            'deskripsi_inventaris', i.deskripsi_inventaris,
            'jumlah_inventaris', i.jumlah_inventaris,
            'harga_inventaris', i.harga_inventaris,
            'kondisi', i.kondisi,
            'kategori_inventaris_id', i.kategori_inventaris_id,
            'organisasi_id', i.organisasi_id
          )
        ) FILTER (WHERE pi.id IS NOT NULL),
        '[]'
      ) AS items
     FROM pengajuan p
     JOIN users u ON u.id = p.user_id
     LEFT JOIN users a ON a.id = p.approved_by
     LEFT JOIN pengajuan_inventaris pi ON pi.pengajuan_id = p.id
     LEFT JOIN inventaris i ON i.id = pi.inventaris_id AND i.organisasi_id = $2
     WHERE p.id = $1
     GROUP BY p.id, u.name, a.name
     LIMIT 1`,
    [id, organisasi_id]
  );
  const row = result.rows[0] || null;
  if (!row) return null;
  row.items = Array.isArray(row.items) ? row.items.filter((item) => item.inventaris_id) : [];
  return row;
};

const listPengajuanMe = async ({ user_id, limit, offset }) => {
  const result = await query(
    `SELECT p.*, u.name AS user_name
     FROM pengajuan p
     JOIN users u ON u.id = p.user_id
     WHERE p.user_id = $1
     ORDER BY p.tanggal_pengajuan DESC
     LIMIT $2 OFFSET $3`,
    [user_id, limit, offset]
  );
  return result.rows;
};

const countPengajuanMe = async (user_id) => (await query('SELECT COUNT(*)::int AS total FROM pengajuan WHERE user_id = $1', [user_id])).rows[0].total;

const listPengajuanOrganisasi = async ({ organisasi_id, limit, offset, status, search }) => {
  const params = [organisasi_id];
  let where = 'WHERE i.organisasi_id = $1';
  if (status) { params.push(status); where += ` AND p.status = $${params.length}`; }
  if (search) { params.push(`%${search}%`); where += ` AND (u.name ILIKE $${params.length} OR i.nama_inventaris ILIKE $${params.length})`; }
  params.push(limit, offset);
  return (await query(
    `SELECT DISTINCT p.*, u.name AS user_name
     FROM pengajuan p
     JOIN users u ON u.id = p.user_id
     JOIN pengajuan_inventaris pi ON pi.pengajuan_id = p.id
     JOIN inventaris i ON i.id = pi.inventaris_id
     ${where}
     ORDER BY p.tanggal_pengajuan DESC
     LIMIT $${params.length - 1} OFFSET $${params.length}`,
    params
  )).rows;
};

const countPengajuanOrganisasi = async ({ organisasi_id, status, search }) => {
  const params = [organisasi_id];
  let where = 'WHERE i.organisasi_id = $1';
  if (status) { params.push(status); where += ` AND p.status = $${params.length}`; }
  if (search) { params.push(`%${search}%`); where += ` AND (u.name ILIKE $${params.length} OR i.nama_inventaris ILIKE $${params.length})`; }
  return (await query(
    `SELECT COUNT(DISTINCT p.id)::int AS total
     FROM pengajuan p
     JOIN users u ON u.id = p.user_id
     JOIN pengajuan_inventaris pi ON pi.pengajuan_id = p.id
     JOIN inventaris i ON i.id = pi.inventaris_id
     ${where}`,
    params
  )).rows[0].total;
};

const createPengajuan = async ({ user_id, jenis, status, tanggal_mulai, tanggal_selesai, waktu_mulai, waktu_selesai, alasan, surat_pengajuan, items }) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const durasi_sewa = Math.max(
      Math.ceil((new Date(tanggal_selesai).getTime() - new Date(tanggal_mulai).getTime()) / 86400000),
      0
    );
    let total_biaya = 0;
    for (const item of items) {
      const inventaris = await client.query('SELECT jumlah_inventaris, harga_inventaris FROM inventaris WHERE id = $1 FOR UPDATE', [item.inventaris_id]);
      if (!inventaris.rows[0]) throw new Error('Inventaris tidak ditemukan');
      if (item.jumlah_dipinjam > inventaris.rows[0].jumlah_inventaris) throw new Error('Stok inventaris tidak mencukupi');
      total_biaya += Number(inventaris.rows[0].harga_inventaris) * Number(item.jumlah_dipinjam);
    }
    const insertPengajuan = await client.query(
      `INSERT INTO pengajuan
       (user_id, jenis, status, tanggal_mulai, tanggal_selesai, waktu_mulai, waktu_selesai, alasan, durasi_sewa, total_biaya, surat_pengajuan)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
       RETURNING *`,
      [user_id, jenis, status, tanggal_mulai, tanggal_selesai, waktu_mulai, waktu_selesai, alasan, durasi_sewa, total_biaya, surat_pengajuan]
    );
    const pengajuan = insertPengajuan.rows[0];
    for (const item of items) {
      await client.query(
        'INSERT INTO pengajuan_inventaris (pengajuan_id, inventaris_id, jumlah_dipinjam) VALUES ($1,$2,$3)',
        [pengajuan.id, item.inventaris_id, item.jumlah_dipinjam]
      );
    }
    pengajuan.durasi_sewa = durasi_sewa;
    pengajuan.total_biaya = total_biaya;
    await client.query('UPDATE pengajuan SET durasi_sewa = $1, total_biaya = $2 WHERE id = $3', [durasi_sewa, total_biaya, pengajuan.id]);
    const inserted = await client.query(
      `SELECT p.* FROM pengajuan p WHERE p.id = $1`,
      [pengajuan.id]
    );
    await client.query('COMMIT');
    return inserted.rows[0];
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

const updatePengajuanStatus = async (id, { status, approved_by }) => {
  const fields = ['status = $1'];
  const params = [status];
  if (approved_by !== undefined) {
    params.push(approved_by);
    fields.push(`approved_by = $${params.length}`);
  }
  if (status === 'approved') {
    fields.push('approved_at = NOW()');
  }
  params.push(id);
  return (await query(`UPDATE pengajuan SET ${fields.join(', ')} WHERE id = $${params.length} RETURNING *`, params)).rows[0] || null;
};

const returnPengajuan = async (id, items) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const pengajuan = (await client.query('SELECT * FROM pengajuan WHERE id = $1 FOR UPDATE', [id])).rows[0];
    if (!pengajuan) throw new Error('Pengajuan tidak ditemukan');
    const borrowed = await client.query(
      `SELECT pi.inventaris_id, pi.jumlah_dipinjam
       FROM pengajuan_inventaris pi
       WHERE pi.pengajuan_id = $1
       ORDER BY pi.inventaris_id ASC`,
      [id]
    );
    const borrowedIds = borrowed.rows.map((row) => String(row.inventaris_id)).sort();
    const returnIds = (items || []).map((row) => String(row.inventaris_id)).sort();
    if (borrowedIds.length !== returnIds.length || borrowedIds.some((val, index) => val !== returnIds[index])) {
      throw new Error('Daftar inventaris yang dikembalikan tidak sesuai dengan barang yang dipinjam');
    }
    for (const item of items) {
      const borrowedItem = borrowed.rows.find((row) => String(row.inventaris_id) === String(item.inventaris_id));
      await client.query('UPDATE inventaris SET jumlah_inventaris = jumlah_inventaris + $1 WHERE id = $2', [borrowedItem.jumlah_dipinjam, item.inventaris_id]);
    }
    await client.query("UPDATE pengajuan SET status = 'returned', returned_at = NOW() WHERE id = $1", [id]);
    await client.query('COMMIT');
    return true;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
};

module.exports = {
  getPengajuanById,
  getPengajuanOrganisasiDetail,
  listPengajuanMe,
  countPengajuanMe,
  listPengajuanOrganisasi,
  countPengajuanOrganisasi,
  createPengajuan,
  updatePengajuanStatus,
  returnPengajuan,
};
