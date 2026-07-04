CREATE EXTENSION IF NOT EXISTS pg_trgm;

CREATE INDEX IF NOT EXISTS idx_inventaris_organisasi ON inventaris(organisasi_id);
CREATE INDEX IF NOT EXISTS idx_pivot_pengajuan ON pengajuan_inventaris(pengajuan_id);
CREATE INDEX IF NOT EXISTS idx_pivot_inventaris ON pengajuan_inventaris(inventaris_id);
CREATE INDEX IF NOT EXISTS idx_pengajuan_tanggal_mulai ON pengajuan(tanggal_mulai);
CREATE INDEX IF NOT EXISTS idx_pengajuan_tanggal_selesai ON pengajuan(tanggal_selesai);
CREATE INDEX IF NOT EXISTS idx_pengajuan_user_tanggal ON pengajuan(user_id, tanggal_pengajuan DESC);
CREATE INDEX IF NOT EXISTS idx_inventaris_nama_search ON inventaris USING GIN (nama_inventaris gin_trgm_ops);
