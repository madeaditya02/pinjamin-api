INSERT INTO kategori_inventaris (nama_kategori)
VALUES
  ('Elektronik'),
  ('Furniture'),
  ('Peralatan Kegiatan')
ON CONFLICT (nama_kategori) DO NOTHING;
