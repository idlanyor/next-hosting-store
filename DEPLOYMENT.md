# 🚀 Panduan Deployment HostingStore

Panduan lengkap untuk deploy aplikasi HostingStore ke berbagai platform hosting.

## 📋 Persiapan Sebelum Deployment

### 1. Environment Variables
Pastikan semua environment variables sudah dikonfigurasi dengan benar:

```env
# Pterodactyl Panel Configuration
PTERODACTYL_URL=https://your-panel-domain.com/
PTERODACTYL_API_KEY=ptla_your_admin_api_key_here
PTERODACTYL_CLIENT_API_KEY=ptlc_your_client_api_key_here

# JWT Secret (generate random string)
JWT_SECRET=your-super-secret-jwt-key-minimum-32-characters

# Email Configuration
EMAIL_USER=noreply@yourdomain.com
EMAIL_PASS=your-email-password
EMAIL_FROM=YourStore <noreply@yourdomain.com>

# App URL (sesuaikan dengan domain production)
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### 2. Build Test
Pastikan aplikasi bisa di-build tanpa error:
```bash
npm run build
```

### 3. Pterodactyl Panel Setup
- Pastikan Pterodactyl Panel sudah running
- API keys sudah dibuat dengan permission yang tepat
- Node dan eggs sudah dikonfigurasi

## 🌐 Deployment ke Vercel (Recommended)

Vercel adalah platform hosting yang paling mudah untuk Next.js applications.

### Step 1: Persiapan Repository
```bash
# Push ke GitHub repository
git add .
git commit -m "Ready for deployment"
git push origin main
```

### Step 2: Connect ke Vercel
1. Buka [vercel.com](https://vercel.com)
2. Login dengan GitHub account
3. Click "New Project"
4. Import repository HostingStore
5. Configure project settings

### Step 3: Environment Variables
Di Vercel dashboard, tambahkan environment variables:
1. Go to Project Settings → Environment Variables
2. Tambahkan semua variables dari `.env.local`
3. Pastikan semua values sudah benar

### Step 4: Deploy
1. Click "Deploy"
2. Tunggu proses build selesai
3. Test aplikasi di URL yang diberikan

### Step 5: Custom Domain (Opsional)
1. Beli domain dari registrar
2. Di Vercel dashboard, go to Domains
3. Add custom domain
4. Configure DNS records sesuai instruksi

## 🐳 Deployment dengan Docker

### Step 1: Buat Dockerfile
```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
RUN \
  if [ -f yarn.lock ]; then yarn --frozen-lockfile; \
  elif [ -f package-lock.json ]; then npm ci; \
  elif [ -f pnpm-lock.yaml ]; then yarn global add pnpm && pnpm i --frozen-lockfile; \
  else echo "Lockfile not found." && exit 1; \
  fi

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the application
RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

### Step 2: Build Docker Image
```bash
docker build -t hostingstore .
```

### Step 3: Run Container
```bash
docker run -p 3000:3000 \
  -e PTERODACTYL_URL="https://your-panel.com/" \
  -e PTERODACTYL_API_KEY="your-api-key" \
  -e PTERODACTYL_CLIENT_API_KEY="your-client-key" \
  -e JWT_SECRET="your-jwt-secret" \
  -e NEXT_PUBLIC_APP_URL="https://yourdomain.com" \
  hostingstore
```

### Step 4: Docker Compose (Recommended)
Buat file `docker-compose.yml`:
```yaml
version: '3.8'
services:
  hostingstore:
    build: .
    ports:
      - "3000:3000"
    environment:
      - PTERODACTYL_URL=https://your-panel.com/
      - PTERODACTYL_API_KEY=your-api-key
      - PTERODACTYL_CLIENT_API_KEY=your-client-key
      - JWT_SECRET=your-jwt-secret
      - NEXT_PUBLIC_APP_URL=https://yourdomain.com
      - EMAIL_USER=noreply@yourdomain.com
      - EMAIL_PASS=your-email-password
      - EMAIL_FROM=YourStore <noreply@yourdomain.com>
    restart: unless-stopped
```

Run dengan:
```bash
docker-compose up -d
```

## 🖥️ Deployment ke VPS/Server

### Step 1: Persiapan Server
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 untuk process management
sudo npm install -g pm2

# Install Nginx untuk reverse proxy
sudo apt install nginx -y
```

### Step 2: Clone dan Setup Aplikasi
```bash
# Clone repository
git clone <your-repository-url>
cd hosting-store

# Install dependencies
npm install

# Build aplikasi
npm run build

# Setup environment variables
cp .env.example .env.local
nano .env.local  # Edit sesuai konfigurasi
```

### Step 3: Setup PM2
Buat file `ecosystem.config.js`:
```javascript
module.exports = {
  apps: [{
    name: 'hostingstore',
    script: 'npm',
    args: 'start',
    cwd: '/path/to/hosting-store',
    env: {
      NODE_ENV: 'production',
      PORT: 3000
    },
    instances: 'max',
    exec_mode: 'cluster',
    watch: false,
    max_memory_restart: '1G',
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
}
```

Start aplikasi:
```bash
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Step 4: Setup Nginx
Buat file konfigurasi `/etc/nginx/sites-available/hostingstore`:
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable site:
```bash
sudo ln -s /etc/nginx/sites-available/hostingstore /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### Step 5: Setup SSL dengan Let's Encrypt
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Generate SSL certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal
sudo crontab -e
# Tambahkan: 0 12 * * * /usr/bin/certbot renew --quiet
```

## ☁️ Deployment ke Netlify

### Step 1: Build Settings
Di Netlify dashboard:
- Build command: `npm run build`
- Publish directory: `.next`

### Step 2: Environment Variables
Tambahkan semua environment variables di Netlify dashboard.

### Step 3: Deploy
Connect repository dan deploy otomatis.

## 🔧 Post-Deployment Checklist

### ✅ Functionality Test
- [ ] Landing page loading dengan benar
- [ ] Registrasi user baru berfungsi
- [ ] Login/logout berfungsi
- [ ] Checkout process berfungsi
- [ ] Dashboard menampilkan data dengan benar
- [ ] Email notifications terkirim
- [ ] Pterodactyl integration berfungsi

### ✅ Performance Test
- [ ] Page load speed < 3 detik
- [ ] Images ter-optimize
- [ ] CSS/JS ter-minify
- [ ] GZIP compression aktif

### ✅ Security Check
- [ ] HTTPS aktif
- [ ] Environment variables aman
- [ ] API keys tidak ter-expose
- [ ] CORS dikonfigurasi dengan benar

### ✅ SEO & Analytics
- [ ] Meta tags lengkap
- [ ] Sitemap.xml
- [ ] Google Analytics (opsional)
- [ ] Search Console setup

## 🚨 Troubleshooting Deployment

### Build Errors
```bash
# Clear cache dan rebuild
rm -rf .next
rm -rf node_modules
npm install
npm run build
```

### Environment Variables Issues
- Pastikan semua variables ada di production
- Check typo di nama variables
- Restart aplikasi setelah update variables

### Pterodactyl Connection Issues
- Test API connection manual
- Check firewall settings
- Verify SSL certificates

### Performance Issues
- Enable caching di Nginx/CDN
- Optimize images
- Use Next.js Image component
- Enable compression

## 📊 Monitoring & Maintenance

### Log Monitoring
```bash
# PM2 logs
pm2 logs hostingstore

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### Health Checks
Setup monitoring untuk:
- Application uptime
- Response time
- Error rates
- Pterodactyl API connectivity

### Backup Strategy
- Database backup (jika ada)
- Environment variables backup
- Code repository backup
- SSL certificates backup

## 🔄 Update Deployment

### Vercel
Push ke repository, auto-deploy.

### VPS/Server
```bash
cd hosting-store
git pull origin main
npm install
npm run build
pm2 restart hostingstore
```

### Docker
```bash
docker-compose down
docker-compose build
docker-compose up -d
```

---

**Selamat! Aplikasi HostingStore Anda sudah siap melayani pelanggan! 🎉**

Untuk bantuan lebih lanjut, silakan hubungi tim support atau buka issue di repository.

