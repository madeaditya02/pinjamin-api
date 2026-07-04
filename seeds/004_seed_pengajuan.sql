INSERT INTO
    pengajuan (
        user_id,
        jenis,
        status,
        tanggal_mulai,
        tanggal_selesai,
        waktu_mulai,
        waktu_selesai,
        alasan,
        durasi_sewa,
        total_biaya,
        surat_pengajuan,
        tanggal_pengajuan,
        approved_by,
        approved_at,
        returned_at,
        created_at
    )
VALUES (
        3,
        'Peminjaman Barang',
        'pending',
        '2024-07-01',
        '2024-07-01',
        '09:00:00',
        '12:00:00',
        'Acara rapat internal perusahaan.',
        3,
        150000.00,
        'surat_pengajuan_001.pdf',
        NOW (),
        NULL,
        NULL,
        NULL,
        NOW ()
    );