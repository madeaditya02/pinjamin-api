CREATE TABLE IF NOT EXISTS pengajuan_inventaris (
  id SERIAL PRIMARY KEY,
  pengajuan_id INT NOT NULL REFERENCES pengajuan(id) ON DELETE CASCADE,
  inventaris_id INT NOT NULL REFERENCES inventaris(id) ON DELETE CASCADE,
  jumlah_dipinjam INT NOT NULL CHECK (jumlah_dipinjam > 0)
);
