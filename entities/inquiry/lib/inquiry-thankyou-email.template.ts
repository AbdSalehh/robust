import { escapeHtml } from '@/shared/lib/escape-html'
import { buildEmailLayout } from '@/shared/lib/email-layout'
import { contact } from '@/shared/config/site'

interface InquiryThankYouEmailProps {
  recipientName: string
}

export const buildInquiryThankYouEmailHtml = ({
  recipientName,
}: InquiryThankYouEmailProps): string =>
  buildEmailLayout({
    title: 'Terima kasih telah menghubungi kami',
    eyebrow: 'Permintaan diterima',
    heading: 'Terima kasih,<br />permintaan Anda kami terima.',
    bodyHtml: `
      <p style="color:#0c0c0d;font-size:14px;line-height:1.6;margin:0 0 12px 0;">Halo ${escapeHtml(recipientName)},</p>
      <p style="color:#404040;font-size:14px;line-height:1.6;margin:0 0 12px 0;">
        Tim kami akan menghubungi Anda dalam 1 hari kerja untuk menjadwalkan demo berdasarkan skenario bisnis Anda.
      </p>
      <p style="color:#404040;font-size:14px;line-height:1.6;margin:0;">
        Jam kerja: ${contact.businessHours}.
      </p>`,
  })
