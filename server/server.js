require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Basic health endpoint
app.get('/', (req, res) => res.send('Portfolio server running'));

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ success: false, error: 'Missing required fields' });
  }

  try {
    // If SMTP credentials are not configured, fallback to saving messages to disk for development/testing
    const smtpConfigured = process.env.SMTP_USER && process.env.SMTP_PASS && process.env.SMTP_HOST;

    if (!smtpConfigured) {
      const messagesDir = path.join(__dirname, 'messages');
      if (!fs.existsSync(messagesDir)) fs.mkdirSync(messagesDir, { recursive: true });
      const safeName = (name || 'anonymous').replace(/[^a-z0-9-_]/gi, '_').slice(0, 40);
      const filePath = path.join(messagesDir, `${Date.now()}-${safeName}.json`);
      fs.writeFileSync(
        filePath,
        JSON.stringify({ name, email, message, receivedAt: new Date().toISOString() }, null, 2)
      );
      console.log('Saved contact message to', filePath);
      // respond with success so the frontend behaves as if the message was sent
      return res.json({ success: true, saved: true, file: filePath });
    }

    // Create transporter using SMTP credentials from environment variables
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
      secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: process.env.FROM_EMAIL || process.env.SMTP_USER,
      to: process.env.TO_EMAIL || 'hassann5744@gmail.com',
      subject: `Portfolio Contact: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p>${message}</p>`,
    };

    const info = await transporter.sendMail(mailOptions);

    console.log('Message sent: %s', info.messageId);
    return res.json({ success: true, messageId: info.messageId });
  } catch (err) {
    console.error('Error sending email', err);
    return res.status(500).json({ success: false, error: 'Failed to send email' });
  }
});

// Download CV endpoint - forces Content-Disposition download
app.get('/download-cv', (req, res) => {
  const publicDir = path.join(__dirname, '..', 'public');
  const candidates = ['Hassans_CV.pdf', "Hassan's CV.pdf", "Hassan%27s CV.pdf", 'Hassan%27s CV.pdf'];
  const found = candidates.map(f => path.join(publicDir, f)).find(p => fs.existsSync(p));

  if (!found) {
    return res.status(404).send('CV not found on server. Place the file in the frontend public folder as `Hassans_CV.pdf`.');
  }

  // Send as attachment with a safe filename
  res.download(found, 'Hassans_CV.pdf', (err) => {
    if (err) {
      console.error('Error sending CV:', err);
      res.status(500).end();
    }
  });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
