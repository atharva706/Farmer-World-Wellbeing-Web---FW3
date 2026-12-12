import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

if (!process.env.VERCEL) {
  transporter.verify((error) => {
    if (error) {
      console.log('Nodemailer verification failed:', error.message);
    } else {
      console.log('Nodemailer SMTP connection successful');
    }
  });
}

export default transporter;
