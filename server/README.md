# Portfolio Server (Contact Email)

This is a lightweight Express server that accepts contact form submissions and sends emails using Nodemailer.

Setup
1. Copy `.env.example` to `.env` and fill in your SMTP credentials (e.g., Gmail App Password or a transactional SMTP service).
2. Install dependencies:
   npm install

3. Start the server in dev mode (auto-reload):
   npm run dev

Endpoints
- POST /api/contact
  - Body: { name: string, email: string, message: string }
  - Response: { success: true, messageId: string } on success

CORS
The server allows requests from any origin via `cors()` for convenience during development. For production, lock this down to your site origin.

Notes
- If using Gmail, create an App Password and use it as `SMTP_PASS`.
- Test the endpoint using `curl` or Postman before wiring the frontend.
