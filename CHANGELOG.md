# Changelog

All notable changes to HostingStore project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-12-07

### Added
- 🎉 **Initial Release** - Complete HostingStore application
- 🏠 **Landing Page** - Modern and responsive landing page with hero section, features, and testimonials
- 📦 **Package Management** - Complete server package listing with filtering and comparison
- 🔐 **Authentication System** - User registration, login, and session management with JWT
- 🛒 **Checkout Process** - Automated server creation integrated with Pterodactyl Panel
- 📊 **User Dashboard** - Comprehensive dashboard with server management and statistics
- 📧 **Email Notifications** - Welcome emails and order confirmations with beautiful templates
- 🔔 **Toast Notifications** - Real-time feedback with react-hot-toast
- 🎨 **Modern UI/UX** - Clean and professional design with TailwindCSS
- 📱 **Responsive Design** - Optimized for desktop, tablet, and mobile devices
- 🔧 **Pterodactyl Integration** - Full integration with Pterodactyl Panel API
- 🚀 **Performance Optimized** - Fast loading with Next.js 15 and optimized assets

### Technical Features
- ⚡ **Next.js 15** with App Router
- 🎯 **TypeScript** for type safety
- 🎨 **TailwindCSS** for styling
- 🔒 **JWT Authentication** with bcrypt password hashing
- 📧 **Nodemailer** for email sending
- 🌐 **Axios** for API requests
- 🎭 **Lucide React** for icons
- 🍞 **React Hot Toast** for notifications

### Server Packages
- 🟢 **Starter** - 1GB RAM, 1 Core, 10GB SSD - Rp 25.000/month
- 🔵 **Basic** - 2GB RAM, 2 Cores, 20GB SSD - Rp 45.000/month
- ⭐ **Premium** - 4GB RAM, 3 Cores, 40GB SSD - Rp 85.000/month (Most Popular)
- 🚀 **Pro** - 8GB RAM, 4 Cores, 80GB SSD - Rp 150.000/month
- 💎 **Enterprise** - 16GB RAM, 6 Cores, 160GB SSD - Rp 280.000/month

### API Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `POST /api/orders/checkout` - Create server order
- `GET /api/orders` - Get order history
- `GET /api/servers` - Get user servers
- `POST /api/servers/[id]/power` - Server power management
- `POST /api/email/send` - Send email notifications

### Security Features
- 🔐 Password hashing with bcrypt
- 🎫 JWT token-based authentication
- 🛡️ Input validation and sanitization
- 🚫 Protected API routes
- 🔒 Environment variable security
- 🌐 CORS configuration

### Deployment Support
- 🌐 **Vercel** deployment ready
- 🐳 **Docker** containerization support
- 🖥️ **VPS/Server** deployment with PM2
- ☁️ **Netlify** deployment support
- 📋 Complete deployment documentation

### Documentation
- 📖 Comprehensive README.md
- 🚀 Detailed deployment guide
- 🔧 Configuration examples
- 🐛 Troubleshooting guide
- 📊 API documentation

## [Unreleased]

### Planned Features
- 💳 Payment gateway integration (Midtrans, PayPal)
- 📊 Advanced analytics dashboard
- 🎮 Multiple game server support (CS:GO, Rust, etc.)
- 🔄 Automatic backups
- 📱 Mobile app
- 🌍 Multi-language support
- 💬 Live chat support
- 📈 Resource usage monitoring
- 🔔 Discord/Telegram notifications
- 🎯 Affiliate program

### Known Issues
- Email sending is simulated in development (logs to console)
- Pterodactyl API errors are expected without proper server setup
- Some features require production environment for full functionality

---

## Version History

- **v1.0.0** - Initial release with complete functionality
- **v0.9.0** - Beta release for testing
- **v0.8.0** - Alpha release with core features
- **v0.7.0** - Development preview
- **v0.6.0** - Early development build

---

**Note**: This project follows semantic versioning. For more information about the changes in each version, please refer to the commit history and pull requests.

