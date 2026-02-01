import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_SERVER_USER,
    pass: process.env.EMAIL_SERVER_PASSWORD,
  },
})

const statusTexts = {
  PENDING: {
    title: 'Siparişiniz Alındı',
    message: 'Siparişiniz başarıyla oluşturuldu. En kısa sürede işleme alınacaktır.',
    color: '#3B82F6'
  },
  SHIPPED: {
    title: 'Siparişiniz Kargoya Verildi',
    message: 'Siparişiniz kargoya teslim edildi. Takip numaranız mail olarak iletilecektir.',
    color: '#F59E0B'
  },
  DELIVERED: {
    title: 'Siparişiniz Teslim Edildi',
    message: 'Siparişiniz başarıyla teslim edildi. Bizi tercih ettiğiniz için teşekkür ederiz!',
    color: '#10B981'
  },
  CANCELLED: {
    title: 'Siparişiniz İptal Edildi',
    message: 'Siparişiniz iptal edilmiştir. Sorularınız için bizimle iletişime geçebilirsiniz.',
    color: '#EF4444'
  },
}

export async function sendOrderEmail(to: string, orderNumber: string, status: keyof typeof statusTexts) {
  const statusInfo = statusTexts[status]

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: ${statusInfo.color}; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
        .content { background: #f9fafb; padding: 30px; border-radius: 0 0 8px 8px; }
        .order-number { background: white; padding: 15px; border-left: 4px solid ${statusInfo.color}; margin: 20px 0; }
        .footer { text-align: center; margin-top: 20px; color: #6b7280; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>${statusInfo.title}</h1>
        </div>
        <div class="content">
          <p>Merhaba,</p>
          <p>${statusInfo.message}</p>
          
          <div class="order-number">
            <strong>Sipariş Numarası:</strong> ${orderNumber}
          </div>
          
          <p>Siparişinizi <a href="${process.env.NEXTAUTH_URL}/siparis-takip?orderNumber=${orderNumber}">buradan</a> takip edebilirsiniz.</p>
          
          <p>Sorularınız için bizimle iletişime geçmekten çekinmeyin.</p>
        </div>
        <div class="footer">
          <p>© 2025 Özel Tişört Baskı</p>
        </div>
      </div>
    </body>
    </html>
  `

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      to,
      subject: `${statusInfo.title} - Sipariş #${orderNumber}`,
      html,
    })
  } catch (error) {
    console.error('Email gönderme hatası:', error)
  }
}