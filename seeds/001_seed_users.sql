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
        '$2b$10$CwTycUXWue0Thq9StjUM0uJ8dJQ9s6hYJxqK/7p3Q4xVxY9jJ7xg6',
        NOW (),
        NULL
    ),
    (
        'Organisasi HIMAIF',
        'organisasi himaif',
        'himaif@pinjamin.local',
        '$2b$10$CwTycUXWue0Thq9StjUM0uJ8dJQ9s6hYJxqK/7p3Q4xVxY9jJ7xg6',
        NOW (),
        NULL
    ),
    (
        'Mahasiswa Umum',
        'umum',
        'umum@pinjamin.local',
        '$2b$10$CwTycUXWue0Thq9StjUM0uJ8dJQ9s6hYJxqK/7p3Q4xVxY9jJ7xg6',
        NOW (),
        NULL
    )
ON CONFLICT (email) DO NOTHING;