const { query } = require('./sql');

const listKategori = async () => (await query('SELECT id, nama_kategori FROM kategori_inventaris ORDER BY id ASC')).rows;
const getKategoryById = async (id) => (await query('SELECT id, nama_kategori FROM kategori_inventaris WHERE id = $1', [id])).rows[0] || null;
const countKategori = async () => (await query('SELECT COUNT(*)::int AS total FROM kategori_inventaris')).rows[0].total;
const createKategori = async (nama_kategori) => (await query('INSERT INTO kategori_inventaris (nama_kategori) VALUES ($1) RETURNING *', [nama_kategori])).rows[0];
const updateKategori = async (id, nama_kategori) => (await query('UPDATE kategori_inventaris SET nama_kategori = $1 WHERE id = $2 RETURNING *', [nama_kategori, id])).rows[0] || null;
const deleteKategori = async (id) => query('DELETE FROM kategori_inventaris WHERE id = $1', [id]);

module.exports = { listKategori, countKategori, getKategoryById, createKategori, updateKategori, deleteKategori };
