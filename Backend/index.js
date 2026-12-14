import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import mongoose from 'mongoose'
import { createTransport } from 'nodemailer'

const app = express()
const port = process.env.PORT || 5000
const submissions = []
const mailer = process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD
  ? createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD.replace(/\s+/g, ''),
      },
    })
  : null
const contactInbox = process.env.CONTACT_TO_EMAIL || 'gokulgk0666@gmail.com'

app.use(cors())
app.use(express.json())

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true },
  message: { type: String, required: true, trim: true },
}, { timestamps: true })

const Contact = mongoose.model('Contact', contactSchema)

app.post('/api/contact', async (req, res) => {
  const body = req.body && typeof req.body === 'object' ? req.body : {}
  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Name, email and message are required.' })
  }
  if (name.length > 120 || email.length > 254 || message.length > 5000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ message: 'Please enter a valid name, email and message.' })
  }
  if (!mailer) {
    return res.status(503).json({ message: 'Email delivery is not configured on the server.' })
  }

  try {
    await mailer.sendMail({
      from: process.env.GMAIL_USER,
      to: contactInbox,
      replyTo: email,
      subject: 'New portfolio contact message',
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })
  } catch (error) {
    console.error('Unable to send contact email:', error)
    return res.status(502).json({ message: 'Unable to send your message right now. Please try again later.' })
  }

  try {
    if (mongoose.connection.readyState === 1) {
      await Contact.create({ name, email, message })
    } else {
      submissions.push({ name, email, message, createdAt: new Date() })
    }
  } catch (error) {
    console.error('Email sent, but unable to archive contact submission:', error)
    return res.status(201).json({ message: 'Your email was sent, but could not be archived.' })
  }

  return res.status(201).json({ message: 'Your message was sent successfully.' })
})

app.get('/api/health', (_req, res) => res.json({ status: 'ok' }))

if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((error) => console.error('MongoDB connection failed; using in-memory storage:', error.message))
}

app.listen(port, () => console.log(`Portfolio API running on http://localhost:${port}`))
