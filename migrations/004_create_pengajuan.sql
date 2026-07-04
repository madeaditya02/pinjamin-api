CREATE TABLE IF NOT EXISTS pengajuan (
  id SERIAL PRIMARY KEY,
  user_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  jenis VARCHAR(100) NOT NULL,
  status VARCHAR(20) NOT NULL CHECK (status IN ('pending', 'approved', 'rejected', 'returned', 'overdue')),
  tanggal_mulai DATE NOT NULL,
  tanggal_selesai DATE NOT NULL,
  waktu_mulai TIME NOT NULL,
  waktu_selesai TIME NOT NULL,
  alasan TEXT NOT NULL,
  durasi_sewa INT NOT NULL DEFAULT 0,
  total_biaya NUMERIC(14,2) NOT NULL DEFAULT 0,
  surat_pengajuan VARCHAR(255) NOT NULL,
  tanggal_pengajuan TIMESTAMP NOT NULL DEFAULT NOW(),
  approved_by INT NULL REFERENCES users(id) ON DELETE SET NULL,
  approved_at TIMESTAMP NULL,
  returned_at TIMESTAMP NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);
