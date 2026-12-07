import { escapeHtml } from '@/shared/lib/escape-html'
import { buildEmailLayout } from '@/shared/lib/email-layout'

interface WhitepaperEmailProps {
  recipientName: string
  whitepaperTitle: string
  downloadUrl: string
}

export const buildWhitepaperEmailHtml = ({
  recipientName,
  whitepaperTitle,
  downloadUrl,
}: WhitepaperEmailProps): string => {
  const safeName = escapeHtml(recipientName)
  const safeTitle = escapeHtml(whitepaperTitle)
  const safeUrl = escapeHtml(downloadUrl)

  return buildEmailLayout({
    title: 'Brosur robustapp siap diunduh',
    eyebrow: 'Brosur robustapp',
    heading: 'Brosur Anda<br />siap diunduh.',
    bodyHtml: `
      <p style="color:#0c0c0d;font-size:14px;line-height:1.6;margin:0 0 12px 0;">Halo ${safeName},</p>
      <p style="color:#404040;font-size:14px;line-height:1.6;margin:0 0 24px 0;">
        Terima kasih atas minat Anda. Berikut dokumen yang Anda minta:
      </p>
      <p style="color:#0c0c0d;font-size:16px;font-weight:700;line-height:1.4;margin:0 0 28px 0;">${safeTitle}</p>
      <a href="${safeUrl}" target="_blank" style="display:inline-block;background-color:#cf0202;color:#ffffff;text-decoration:none;font-size:14px;font-weight:700;padding:14px 28px;">
        Unduh PDF
      </a>
      <p style="color:#737373;font-size:12px;line-height:1.6;margin:28px 0 0 0;">
        Jika tombol tidak berfungsi, buka tautan aman ini:<br />
        <a href="${safeUrl}" target="_blank" style="color:#cf0202;text-decoration:underline;word-break:break-all;">${safeUrl}</a>
      </p>`,
  })
}
