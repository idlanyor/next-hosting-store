import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

// Konfigurasi transporter email (simulasi)
const transporter = nodemailer.createTransporter({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER || 'noreply@hostingstore.com',
    pass: process.env.EMAIL_PASS || 'password123'
  }
});

export async function POST(request: NextRequest) {
  try {
    const { to, subject, type, data } = await request.json();

    let htmlContent = '';
    
    if (type === 'order_confirmation') {
      htmlContent = generateOrderConfirmationEmail(data);
    } else if (type === 'welcome') {
      htmlContent = generateWelcomeEmail(data);
    } else {
      return NextResponse.json(
        { error: 'Tipe email tidak valid' },
        { status: 400 }
      );
    }

    // Simulasi pengiriman email (dalam production, uncomment kode di bawah)
    /*
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'HostingStore <noreply@hostingstore.com>',
      to: to,
      subject: subject,
      html: htmlContent
    };

    await transporter.sendMail(mailOptions);
    */

    // Untuk demo, kita hanya log email yang akan dikirim
    console.log('📧 Email yang akan dikirim:');
    console.log('To:', to);
    console.log('Subject:', subject);
    console.log('Content:', htmlContent.substring(0, 200) + '...');

    return NextResponse.json({
      success: true,
      message: 'Email berhasil dikirim'
    });

  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Gagal mengirim email' },
      { status: 500 }
    );
  }
}

function generateOrderConfirmationEmail(data: any) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Konfirmasi Pembelian Server</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
        .server-info { background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #667eea; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        .button { display: inline-block; background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 10px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎉 Server Berhasil Dibuat!</h1>
          <p>Terima kasih atas pembelian Anda</p>
        </div>
        <div class="content">
          <p>Halo <strong>${data.customerName}</strong>,</p>
          
          <p>Server Anda telah berhasil dibuat dan siap digunakan! Berikut adalah detail server Anda:</p>
          
          <div class="server-info">
            <h3>📋 Detail Server</h3>
            <p><strong>Nama Server:</strong> ${data.serverName}</p>
            <p><strong>Paket:</strong> ${data.packageName}</p>
            <p><strong>IP Address:</strong> ${data.serverIp}</p>
            <p><strong>Server ID:</strong> ${data.serverId}</p>
            <p><strong>Harga:</strong> ${data.price}</p>
            <p><strong>Expired:</strong> ${data.expiresAt}</p>
          </div>
          
          <p>🚀 <strong>Server Anda sudah aktif dan dapat digunakan sekarang!</strong></p>
          
          <p>Untuk mengelola server Anda, silakan login ke dashboard:</p>
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard" class="button">Buka Dashboard</a>
          
          <p>Jika Anda memiliki pertanyaan atau membutuhkan bantuan, jangan ragu untuk menghubungi tim support kami 24/7.</p>
          
          <p>Terima kasih telah mempercayai HostingStore!</p>
        </div>
        <div class="footer">
          <p>© 2024 HostingStore. Semua hak dilindungi.</p>
          <p>Email ini dikirim secara otomatis, mohon jangan membalas.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

function generateWelcomeEmail(data: any) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Selamat Datang di HostingStore</title>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
        .footer { text-align: center; margin-top: 30px; color: #666; font-size: 14px; }
        .button { display: inline-block; background: #667eea; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; margin: 10px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🎉 Selamat Datang!</h1>
          <p>Akun Anda berhasil dibuat</p>
        </div>
        <div class="content">
          <p>Halo <strong>${data.name}</strong>,</p>
          
          <p>Selamat datang di HostingStore! Akun Anda telah berhasil dibuat dan Anda sekarang dapat menikmati layanan hosting server gaming dan VPS terbaik.</p>
          
          <p>🚀 <strong>Apa yang bisa Anda lakukan sekarang:</strong></p>
          <ul>
            <li>Jelajahi berbagai paket server yang tersedia</li>
            <li>Buat server gaming atau VPS sesuai kebutuhan</li>
            <li>Kelola semua server dari dashboard yang mudah digunakan</li>
            <li>Dapatkan dukungan 24/7 dari tim expert kami</li>
          </ul>
          
          <p>Mulai perjalanan hosting Anda sekarang:</p>
          <a href="${process.env.NEXT_PUBLIC_APP_URL}/packages" class="button">Lihat Paket Server</a>
          
          <p>Jika Anda memiliki pertanyaan, tim support kami siap membantu Anda 24/7.</p>
          
          <p>Terima kasih telah bergabung dengan HostingStore!</p>
        </div>
        <div class="footer">
          <p>© 2024 HostingStore. Semua hak dilindungi.</p>
          <p>Email ini dikirim secara otomatis, mohon jangan membalas.</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

