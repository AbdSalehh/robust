import { company, contact } from '@/shared/config/site'

/**
 * HTML frame for HRK transactional email (inline-styled tables for email client compatibility).
 * Callers must escape every piece of user input inside `bodyHtml`.
 */
export function buildEmailLayout({
  title,
  eyebrow,
  heading,
  bodyHtml,
}: {
  title: string
  eyebrow: string
  heading: string
  bodyHtml: string
}): string {
  const siteUrl = (import.meta.env.PUBLIC_SITE_URL ?? '').replace(/\/$/, '')

  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background-color:#f5f5f6;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f5f5f6;">
    <tr>
      <td align="center" style="padding:40px 16px;">
        <table width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background-color:#ffffff;text-align:left;">
          <tr>
            <td style="background-color:#cf0202;padding:28px 36px;">
              <table cellpadding="0" cellspacing="0"><tr>
                <td style="padding-right:12px;"><img src="${siteUrl}/icon/android/launchericon-96x96.png" alt="HRK" width="40" height="40" style="display:block;" /></td>
                <td style="color:#ffffff;font-size:15px;font-weight:700;line-height:1.2;">${company.shortName}<br /><span style="font-size:10px;font-weight:500;letter-spacing:2px;opacity:0.75;">KONSULTINDO</span></td>
              </tr></table>
            </td>
          </tr>
          <tr>
            <td style="padding:40px 36px 12px 36px;">
              <p style="color:#ab0202;font-size:11px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;margin:0 0 12px 0;">${eyebrow}</p>
              <h1 style="color:#0c0c0d;font-size:26px;font-weight:700;line-height:1.25;margin:0 0 28px 0;">${heading}</h1>
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:28px 36px 36px 36px;">
              <p style="color:#0c0c0d;font-size:14px;margin:0 0 4px 0;">Kind regards,</p>
              <p style="color:#0c0c0d;font-size:15px;font-weight:700;margin:0;">${company.legalName}</p>
            </td>
          </tr>
          <tr>
            <td style="background-color:#0c0c0d;padding:20px 36px;color:#a3a3a3;font-size:11px;line-height:1.6;">
              ${contact.addressLines.join(', ')} · Tel. ${contact.phone}<br />
              Bagian dari ${company.parentGroup}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}
