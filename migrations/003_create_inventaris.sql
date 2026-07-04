CREATE TABLE IF NOT EXISTS inventaris (
  id SERIAL PRIMARY KEY,
  organisasi_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kategori_inventaris_id INT NOT NULL REFERENCES kategori_inventaris(id) ON DELETE RESTRICT,
  nama_inventaris VARCHAR(255) NOT NULL,
  gambar_inventaris VARCHAR(255) NULL,
  deskripsi_inventaris TEXT NOT NULL,
  jumlah_inventaris INT NOT NULL DEFAULT 0 CHECK (jumlah_inventaris >= 0),
  harga_inventaris NUMERIC(14,2) NOT NULL DEFAULT 0,
  kondisi VARCHAR(100) NOT NULL
);
