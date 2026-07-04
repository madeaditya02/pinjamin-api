const fs = require('fs');
const path = require('path');
const swaggerJsdoc = require('swagger-jsdoc');

const specs = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Pinjamin API',
      version: '1.0.0',
      description: 'RESTful API Sistem Peminjaman Inventaris Fakultas',
    },
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
      schemas: {
        ApiResponse: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'success' },
            message: { type: 'string', example: 'OK' },
            data: {},
          },
        },
        User: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            name: { type: 'string', example: 'Admin Fakultas' },
            role: { type: 'string', example: 'admin' },
            email: { type: 'string', example: 'admin@pinjamin.local' },
            email_verified_at: { type: 'string', format: 'date-time', nullable: true },
            profile_photo: { type: 'string', nullable: true },
            created_at: { type: 'string', format: 'date-time' },
          },
        },
        AuthLoginResponse: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'success' },
            message: { type: 'string', example: 'Login berhasil' },
            data: {
              type: 'object',
              properties: {
                token: { type: 'string', example: 'eyJhbGciOiJIUzI1NiIs...' },
                user: { $ref: '#/components/schemas/User' },
              },
            },
          },
        },
        RegisterRequest: {
          type: 'object',
          required: ['name', 'email', 'password'],
          properties: {
            name: { type: 'string', example: 'Budi Santoso' },
            email: { type: 'string', example: 'budi@example.com' },
            password: { type: 'string', example: 'password123' },
            profile_photo: { type: 'string', nullable: true, example: 'https://example.com/photo.jpg' },
          },
        },
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: { type: 'string', example: 'admin@pinjamin.local' },
            password: { type: 'string', example: 'password123' },
          },
        },
        Kategori: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 1 },
            nama_kategori: { type: 'string', example: 'Elektronik' },
          },
        },
        Inventaris: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 5 },
            organisasi_id: { type: 'integer', example: 2 },
            kategori_inventaris_id: { type: 'integer', example: 1 },
            nama_inventaris: { type: 'string', example: 'Kamera Canon' },
            gambar_inventaris: { type: 'string', nullable: true, example: '/uploads/kamera.jpg' },
            deskripsi_inventaris: { type: 'string', example: 'Kamera untuk dokumentasi kegiatan' },
            jumlah_inventaris: { type: 'integer', example: 3 },
            harga_inventaris: { type: 'number', example: 2500000 },
            kondisi: { type: 'string', example: 'baik' },
            organisasi_name: { type: 'string', example: 'HIMAIF' },
            nama_kategori: { type: 'string', example: 'Elektronik' },
            jumlah_tersedia: { type: 'integer', example: 2 },
          },
        },
        PengajuanItem: {
          type: 'object',
          properties: {
            inventaris_id: { type: 'integer', example: 5 },
            jumlah_dipinjam: { type: 'integer', example: 2 },
          },
        },
        Pengajuan: {
          type: 'object',
          properties: {
            id: { type: 'integer', example: 10 },
            user_id: { type: 'integer', example: 3 },
            jenis: { type: 'string', example: 'peminjaman' },
            status: { type: 'string', example: 'pending' },
            tanggal_mulai: { type: 'string', format: 'date', example: '2026-07-10' },
            tanggal_selesai: { type: 'string', format: 'date', example: '2026-07-12' },
            waktu_mulai: { type: 'string', example: '08:00:00' },
            waktu_selesai: { type: 'string', example: '12:00:00' },
            alasan: { type: 'string', example: 'Kegiatan seminar jurusan' },
            durasi_sewa: { type: 'integer', example: 3 },
            total_biaya: { type: 'number', example: 150000 },
            surat_pengajuan: { type: 'string', example: '/uploads/surat.pdf' },
            tanggal_pengajuan: { type: 'string', format: 'date-time' },
            approved_by: { type: 'integer', nullable: true, example: 2 },
            approved_at: { type: 'string', format: 'date-time', nullable: true },
            returned_at: { type: 'string', format: 'date-time', nullable: true },
            items: {
              type: 'array',
              items: { $ref: '#/components/schemas/PengajuanItem' },
            },
          },
        },
        PaginationMeta: {
          type: 'object',
          properties: {
            page: { type: 'integer', example: 1 },
            limit: { type: 'integer', example: 10 },
            total: { type: 'integer', example: 20 },
          },
        },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: [path.join(process.cwd(), 'src', 'routes', '*.js')],
});

const outputPath = path.join(process.cwd(), 'swagger.json');
fs.writeFileSync(outputPath, JSON.stringify(specs, null, 2));
console.log(`Swagger JSON written to ${outputPath}`);
