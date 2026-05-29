import express from 'express'
import nodemailer from 'nodemailer'
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors({
  origin: /^http:\/\/localhost(:\d+)?$/,
  methods: ['GET', 'POST'],
}))
app.use(express.json())

// Create Gmail transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

// Verify transporter on startup
transporter.verify((error) => {
  if (error) {
    console.error('❌ Email transporter error:', error.message)
  } else {
    console.log('✅ Email server is ready to send messages')
  }
})

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body

  // Basic validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required.' })
  }

  const mailOptions = {
    from: `"Portfolio Contact" <${process.env.GMAIL_USER}>`,
    to: process.env.GMAIL_USER,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background: #f9f9f9; border-radius: 10px;">
        <h2 style="color: #a855f7; border-bottom: 2px solid #a855f7; padding-bottom: 10px;">
          📬 New Contact Form Message
        </h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr>
            <td style="padding: 10px 0; color: #666; font-weight: bold; width: 100px;">Name:</td>
            <td style="padding: 10px 0; color: #333;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #666; font-weight: bold;">Email:</td>
            <td style="padding: 10px 0; color: #333;"><a href="mailto:${email}" style="color: #a855f7;">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 10px 0; color: #666; font-weight: bold;">Subject:</td>
            <td style="padding: 10px 0; color: #333;">${subject}</td>
          </tr>
        </table>
        <div style="margin-top: 15px; padding: 15px; background: #fff; border-left: 4px solid #a855f7; border-radius: 4px;">
          <p style="color: #666; font-weight: bold; margin: 0 0 8px;">Message:</p>
          <p style="color: #333; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
        </div>
        <p style="color: #999; font-size: 12px; margin-top: 20px;">
          Sent from your portfolio contact form at ${new Date().toLocaleString()}
        </p>
      </div>
    `,
  }

  try {
    await transporter.sendMail(mailOptions)
    res.status(200).json({ success: true, message: 'Email sent successfully!' })
  } catch (error) {
    console.error('❌ Failed to send email:', error.message)
    res.status(500).json({ error: 'Failed to send email. Please try again.' })
  }
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
})
