function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function renderAuthEmailOtpTemplate(email, otp) {
  const safeEmail = escapeHtml(email);
  const safeOtp = escapeHtml(otp);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Security code</title>
  </head>
  <body style="margin:0;padding:0;background-color:#f3f2f1;font-family:'Segoe UI',Arial,sans-serif;color:#323130;">
    <div style="display:none!important;visibility:hidden;mso-hide:all;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;">Your Gram Panchayat Portal security code is ${safeOtp}.</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f3f2f1" style="width:100%;border-collapse:collapse;background-color:#f3f2f1;">
      <tr>
        <td align="center" style="padding:32px 12px;">
          <table role="presentation" width="560" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="width:100%;max-width:560px;border-collapse:separate;border-spacing:0;background-color:#ffffff;border-radius:8px;box-shadow:0 2px 8px rgba(0,0,0,0.12);">
            <tr>
              <td bgcolor="#0b6e2f" style="padding:20px 32px;background-color:#0b6e2f;border-radius:8px 8px 0 0;">
                <div style="font-size:18px;line-height:24px;font-weight:600;color:#ffffff;">Gram Panchayat Portal</div>
                <div lang="hi" style="padding-top:3px;font-size:14px;line-height:20px;color:#c7e6d0;">ग्राम पंचायत पोर्टल</div>
              </td>
            </tr>
            <tr>
              <td style="padding:32px 32px 36px;">
                <div style="font-size:13px;line-height:20px;color:#605e5c;">Gram Panchayat Portal account</div>
                <h1 style="margin:22px 0 24px;font-size:40px;line-height:48px;font-weight:300;color:#0b6e2f;">Security code</h1>
                <p style="margin:0 0 24px;font-size:16px;line-height:24px;color:#323130;">
                  Please use the following security code for your Gram Panchayat Portal account<br>
                  <strong style="font-weight:600;color:#323130;">${safeEmail}</strong>
                </p>
                <p style="margin:0 0 8px;font-size:15px;line-height:22px;font-weight:600;color:#323130;">Security code:</p>
                <div style="padding:18px 12px;background-color:#f3f2f1;border-radius:6px;text-align:center;font-size:34px;line-height:42px;font-weight:700;letter-spacing:8px;color:#323130;">${safeOtp}</div>
                <p style="margin:22px 0 0;font-size:14px;line-height:21px;color:#605e5c;">
                  Only enter this code on the official Gram Panchayat Portal website. Don't share it with anyone. We'll never ask for it outside the official portal. This code expires in 10 minutes.
                </p>
              </td>
            </tr>
            <tr>
              <td style="padding:0 32px;">
                <div style="height:1px;background-color:#edebe9;font-size:1px;line-height:1px;">&nbsp;</div>
              </td>
            </tr>
            <tr>
              <td lang="hi" style="padding:20px 32px 24px;font-size:13px;line-height:20px;color:#605e5c;">
                Agar aapne ye code nahi manga hai to is email ko ignore kar dein.
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
