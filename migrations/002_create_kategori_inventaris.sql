CREATE TABLE IF NOT EXISTS kategori_inventaris (
  id SERIAL PRIMARY KEY,
  nama_kategori VARCHAR(255) NOT NULL UNIQUE
);
