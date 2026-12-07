import nodemailer from 'nodemailer'
import { company } from '@/shared/config/site'

interface SmtpConfig {
  host: string
  port: number
  secure: boolean
  user: string
  pass: string
  from: string
}

export interface EmailResult {
  success: boolean
  message: string
}

interface MailMessage {
  to: string
  subject: string
  html: string
}

function fromProcess(name: string): string {
  return (typeof process !== 'undefined' ? process.env[name] : '') || ''
}

function getSmtpConfig(): SmtpConfig {
  const host = import.meta.env.SMTP_HOST || fromProcess('SMTP_HOST')
  const port = Number.parseInt(import.meta.env.SMTP_PORT || fromProcess('SMTP_PORT') || '465', 10)
  const secureSetting = import.meta.env.SMTP_SECURE || fromProcess('SMTP_SECURE')
  const secure = secureSetting ? secureSetting !== 'false' : port === 465
  const user = import.meta.env.SMTP_USER || fromProcess('SMTP_USER')
  const pass = import.meta.env.SMTP_PASS || fromProcess('SMTP_PASS')
  const from =
    import.meta.env.SMTP_FROM ||
    fromProcess('SMTP_FROM') ||
    (user ? `"${company.legalName}" <${user}>` : '')

  return { host, port, secure, user, pass, from }
}

function createTransporter() {
  const config = getSmtpConfig()

  if (!config.host || !config.user || !config.pass) {
    throw new Error(
      'SMTP configuration missing in environment variables (SMTP_HOST, SMTP_USER, SMTP_PASS).',
    )
  }

  return {
    transporter: nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: {
        user: config.user,
        pass: config.pass,
      },
      tls: {
        rejectUnauthorized: false,
      },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
    }),
    from: config.from,
  }
}

export async function sendMail(message: MailMessage): Promise<EmailResult> {
  try {
    const { transporter, from } = createTransporter()

    await transporter.sendMail({ from, ...message })

    return { success: true, message: 'Email sent successfully' }
  } catch (error: unknown) {
    console.error('SMTP email send error:', error)

    return {
      success: false,
      message: error instanceof Error ? error.message : 'Failed to send email',
    }
  }
}
