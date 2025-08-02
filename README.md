# HostingStore - Toko Hosting Server Gaming & VPS

Aplikasi web modern untuk penjualan server gaming dan VPS yang terintegrasi dengan Pterodactyl Panel. Dibangun menggunakan Next.js 15, TailwindCSS, dan TypeScript.

## 🚀 Fitur Utama

### 🎯 Landing Page & Marketing
- **Landing page yang menarik** dengan hero section, fitur unggulan, dan testimonial
- **Halaman paket server** dengan filter dan perbandingan paket
- **Design responsif** yang optimal untuk desktop dan mobile
- **SEO-friendly** dengan metadata yang tepat

### 🔐 Sistem Autentikasi
- **Registrasi dan login** dengan validasi form
- **Session management** menggunakan JWT
- **Password hashing** dengan bcrypt untuk keamanan
- **Auto-login** setelah registrasi berhasil

### 🛒 Proses Checkout
- **Checkout otomatis** yang terintegrasi dengan Pterodactyl Panel
- **Pembuatan server instan** setelah pembayaran
- **Konfigurasi server otomatis** sesuai paket yang dipilih
- **Notifikasi real-time** dengan toast notifications

### 📊 Dashboard Pengguna
- **Overview statistik** server dan pembelian
- **Manajemen server** (start, stop, restart)
- **Riwayat pembelian** dengan status tracking
- **Informasi server** lengkap (IP, port, status)

### 📧 Notifikasi & Email
- **Toast notifications** untuk feedback real-time
- **Email konfirmasi** setelah pembelian berhasil
- **Email welcome** untuk user baru
- **Template email** yang menarik dan profesional

### 🔧 Integrasi Pterodactyl
- **Auto create user** di Pterodactyl Panel
- **Auto create server** dengan konfigurasi sesuai paket
- **Real-time status** server dari Pterodactyl API
- **Server management** melalui Pterodactyl API

## 🛠️ Teknologi yang Digunakan

### Frontend
- **Next.js 15** - React framework dengan App Router
- **TypeScript** - Type safety dan developer experience
- **TailwindCSS** - Utility-first CSS framework
- **Lucide React** - Icon library yang modern
- **React Hot Toast** - Toast notifications

### Backend & API
- **Next.js API Routes** - Server-side API endpoints
- **Axios** - HTTP client untuk API calls
- **JWT** - JSON Web Tokens untuk autentikasi
- **bcryptjs** - Password hashing
- **Nodemailer** - Email sending

### Integrasi
- **Pterodactyl Panel API** - Server management
- **Admin API** - User dan server creation
- **Client API** - Server status dan management

## 📁 Struktur Proyek

```
hosting-store/
├── src/
│   ├── app/                    # App Router pages
│   │   ├── (auth)/            # Auth pages (login, register)
│   │   ├── (dashboard)/       # Dashboard pages
│   │   ├── api/               # API routes
│   │   │   ├── auth/          # Authentication endpoints
│   │   │   ├── orders/        # Order management
│   │   │   ├── servers/       # Server management
│   │   │   └── email/         # Email sending
│   │   ├── checkout/          # Checkout page
│   │   ├── packages/          # Packages listing
│   │   ├── layout.tsx         # Root layout
│   │   └── page.tsx           # Landing page
│   ├── components/            # Reusable components
│   │   ├── ui/                # UI components
│   │   └── layout/            # Layout components
│   ├── lib/                   # Utilities and configs
│   │   ├── auth.ts            # Auth utilities
│   │   ├── pterodactyl.ts     # Pterodactyl API client
│   │   └── AuthContext.tsx    # Auth context
│   ├── types/                 # TypeScript types
│   ├── utils/                 # Helper functions
│   └── data/                  # Static data (packages)
├── public/                    # Static assets
├── .env.local                 # Environment variables
└── package.json               # Dependencies
```

## ⚙️ Setup dan Instalasi

### 1. Clone Repository
```bash
git clone <repository-url>
cd hosting-store
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Buat file `.env.local` dan isi dengan konfigurasi berikut:

```env
# Pterodactyl Panel Configuration
PTERODACTYL_URL=https://panel.roidev.my.id/
PTERODACTYL_API_KEY=ptla_suW1wqLztnQUv7IRUnr9B395MQ7YFTcTmeHI4ThqiXv
PTERODACTYL_CLIENT_API_KEY=ptlc_ta0MQC7GuevhBa1kH5l2ILueL079hlLPHBBQPaqxMjy

# JWT Secret untuk autentikasi
JWT_SECRET=your-super-secret-jwt-key-here

# Email Configuration (opsional untuk production)
EMAIL_USER=noreply@hostingstore.com
EMAIL_PASS=your-email-password
EMAIL_FROM=HostingStore <noreply@hostingstore.com>

# App URL untuk email templates
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Jalankan Development Server
```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:3000`

### 5. Build untuk Production
```bash
npm run build
npm start
```

## 🔧 Konfigurasi Pterodactyl Panel

### Persyaratan
- Pterodactyl Panel yang sudah terinstall dan berjalan
- Admin API Key dengan permission penuh
- Client API Key untuk manajemen server

### Setup API Keys
1. Login ke Pterodactyl Panel sebagai admin
2. Buat Admin API Key di `/admin/api`
3. Buat Client API Key di `/account/api`
4. Masukkan kedua API key ke file `.env.local`

### Konfigurasi Server Creation
Aplikasi akan otomatis membuat server dengan konfigurasi:
- **Node ID**: 1 (default)
- **Egg ID**: 5 (Minecraft Java)
- **Docker Image**: `ghcr.io/pterodactyl/yolks:java_17`
- **Startup Command**: Sesuai dengan game/aplikasi

## 📊 Paket Server yang Tersedia

### 🟢 Starter - Rp 25.000/bulan
- RAM: 1 GB
- CPU: 1 Core
- Storage: 10 GB SSD
- Cocok untuk: Testing dan server kecil

### 🔵 Basic - Rp 45.000/bulan
- RAM: 2 GB
- CPU: 2 Cores
- Storage: 20 GB SSD
- Cocok untuk: Komunitas kecil-menengah

### ⭐ Premium - Rp 85.000/bulan (Terpopuler)
- RAM: 4 GB
- CPU: 3 Cores
- Storage: 40 GB SSD
- Cocok untuk: Komunitas berkembang dengan plugin

### 🚀 Pro - Rp 150.000/bulan
- RAM: 8 GB
- CPU: 4 Cores
- Storage: 80 GB SSD
- Cocok untuk: Komunitas besar

### 💎 Enterprise - Rp 280.000/bulan
- RAM: 16 GB
- CPU: 6 Cores
- Storage: 160 GB SSD
- Cocok untuk: Server massive dengan performa maksimal

## 🔐 Keamanan

### Autentikasi
- Password di-hash menggunakan bcrypt
- JWT tokens untuk session management
- Protected routes dengan middleware
- Input validation di frontend dan backend

### API Security
- API keys disimpan di environment variables
- Request validation untuk semua endpoints
- Error handling yang aman tanpa expose sensitive data

### Data Protection
- Tidak ada data sensitif di localStorage
- Session cookies dengan httpOnly flag
- CORS configuration untuk production

## 📧 Email Templates

### Welcome Email
Dikirim otomatis setelah registrasi berhasil:
- Selamat datang di HostingStore
- Panduan memulai
- Link ke dashboard dan paket server

### Order Confirmation
Dikirim setelah pembelian server berhasil:
- Detail server yang dibuat
- Informasi akses (IP, port)
- Panduan manajemen server
- Link ke dashboard

## 🚀 Deployment

### Vercel (Recommended)
1. Push code ke GitHub repository
2. Connect repository ke Vercel
3. Set environment variables di Vercel dashboard
4. Deploy otomatis setiap push ke main branch

### Manual Deployment
1. Build aplikasi: `npm run build`
2. Upload folder `.next`, `public`, dan `package.json`
3. Install dependencies: `npm install --production`
4. Start aplikasi: `npm start`

### Docker Deployment
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🐛 Troubleshooting

### Common Issues

#### 1. Pterodactyl API Error 404
- Pastikan URL Pterodactyl Panel benar
- Cek API keys masih valid
- Verifikasi permissions API key

#### 2. Email tidak terkirim
- Cek konfigurasi SMTP di environment variables
- Untuk development, email hanya di-log ke console
- Untuk production, setup SMTP server yang valid

#### 3. Server creation gagal
- Cek node availability di Pterodactyl Panel
- Pastikan egg configuration benar
- Verifikasi resource allocation limits

#### 4. Authentication issues
- Clear browser cookies dan localStorage
- Cek JWT_SECRET di environment variables
- Restart development server

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Order Endpoints
- `POST /api/orders/checkout` - Create new server order
- `GET /api/orders` - Get user order history

### Server Management
- `GET /api/servers` - Get user servers
- `POST /api/servers/[id]/power` - Server power actions

### Email Endpoints
- `POST /api/email/send` - Send email notifications

## 🤝 Contributing

1. Fork repository
2. Create feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Support

Untuk bantuan dan support:
- Email: support@hostingstore.com
- Discord: [HostingStore Community](https://discord.gg/hostingstore)
- Documentation: [docs.hostingstore.com](https://docs.hostingstore.com)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [TailwindCSS](https://tailwindcss.com/) - CSS framework
- [Pterodactyl Panel](https://pterodactyl.io/) - Server management panel
- [Lucide](https://lucide.dev/) - Icon library
- [React Hot Toast](https://react-hot-toast.com/) - Toast notifications

---

**HostingStore** - Solusi hosting server gaming dan VPS terpercaya dengan teknologi modern dan performa tinggi. 🚀

