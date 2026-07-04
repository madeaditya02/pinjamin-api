INSERT INTO
    users (
        name,
        role,
        email,
        password,
        email_verified_at,
        profile_photo
    )
VALUES (
        'Admin Fakultas',
        'admin',
        'admin@pinjamin.local',
        '$2b$10$mz7bQYJjtUOUQkUj89IpGuJtdEjbR4frfQYA92Jfbp6OnQHCB/fJ.',
        NOW (),
        NULL
    ),
    (
        'Organisasi HIMAIF',
        'organisasi',
        'himaif@pinjamin.local',
        '$2b$10$mz7bQYJjtUOUQkUj89IpGuJtdEjbR4frfQYA92Jfbp6OnQHCB/fJ.',
        NOW (),
        NULL
    ),
    (
        'Mahasiswa Umum',
        'umum',
        'umum@pinjamin.local',
        '$2b$10$mz7bQYJjtUOUQkUj89IpGuJtdEjbR4frfQYA92Jfbp6OnQHCB/fJ.',
        NOW (),
        NULL
    )
ON CONFLICT (email) DO NOTHING;