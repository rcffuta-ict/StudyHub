/* Branded StudyHub transactional email templates (Dark + Orange, table-safe, light/dark client compatible) */

function escHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wrapLayout({ preheader, heading, bodyHtml, footerNote }) {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark light">
<meta name="supported-color-schemes" content="dark light">
<title>${escHtml(heading)}</title>
</head>
<body style="margin:0;padding:0;background-color:#0F0F0F;color:#F5F1EA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Inter,Helvetica,Arial,sans-serif;-webkit-font-smoothing:antialiased;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;mso-hide:all;">${escHtml(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#0F0F0F;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background-color:#161616;border:1px solid #2B2824;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:24px 28px 16px;border-bottom:1px solid #2B2824;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="background-color:#FF5B1F;width:28px;height:28px;border-radius:8px;text-align:center;vertical-align:middle;font-weight:700;font-size:15px;color:#FFFFFF;">S</td>
                  <td style="padding-left:10px;font-size:18px;font-weight:700;color:#F5F1EA;letter-spacing:-0.02em;">StudyHub</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:28px 28px 24px;">
              ${bodyHtml}
            </td>
          </tr>
          <tr>
            <td style="padding:18px 28px;background-color:#11100E;border-top:1px solid #2B2824;font-size:12px;line-height:1.5;color:#9C958A;">
              <strong style="color:#F5F1EA;">StudyHub</strong> &middot; ${escHtml(footerNote || 'This is an automated message, please do not reply.')}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
  return html;
}

function welcomeVerificationEmail({ firstName, verifyUrl, expiresHours }) {
  const name = firstName ? escHtml(firstName) : 'there';
  const safeUrl = escHtml(verifyUrl);
  const hrs = expiresHours || 24;

  const subject = 'Verify your StudyHub email address';
  const bodyHtml = `
    <h1 style="margin:0 0 12px;font-size:22px;line-height:1.25;font-weight:700;color:#F5F1EA;letter-spacing:-0.02em;">Welcome to StudyHub, ${name}</h1>
    <p style="margin:0 0 22px;font-size:15px;line-height:1.6;color:#D4CEC4;">Thanks for signing up! Confirm your email address below to activate your account and start tracking your courses, past questions, and study sessions.</p>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px;">
      <tr>
        <td align="center" style="background-color:#FF5B1F;border-radius:10px;">
          <a href="${safeUrl}" target="_blank" rel="noopener" style="display:inline-block;padding:13px 24px;font-size:15px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:10px;background-color:#FF5B1F;">Verify email address</a>
        </td>
      </tr>
    </table>
    <p style="margin:0 0 10px;font-size:13px;line-height:1.55;color:#9C958A;">If the button doesn&rsquo;t work, copy and paste this link into your browser:</p>
    <p style="margin:0 0 18px;font-size:12px;line-height:1.5;word-break:break-all;color:#FF5B1F;"><a href="${safeUrl}" target="_blank" rel="noopener" style="color:#FF5B1F;text-decoration:underline;">${safeUrl}</a></p>
    <p style="margin:0;font-size:12px;line-height:1.5;color:#9C958A;">This verification link expires in ${hrs} hours. If you didn&rsquo;t create a StudyHub account, you can safely ignore this email.</p>
  `;

  const html = wrapLayout({
    preheader: `Welcome to StudyHub, ${firstName || 'Student'}. Verify your email to get started.`,
    heading: subject,
    bodyHtml
  });

  const text = [
    `Welcome to StudyHub, ${firstName || 'there'}!`,
    '',
    'Confirm your email address to activate your account:',
    verifyUrl,
    '',
    `This link expires in ${hrs} hours. If you didn't create a StudyHub account, you can safely ignore this email.`,
    '',
    'StudyHub — This is an automated message, please do not reply.'
  ].join('\n');

  return { subject, html, text };
}

function passwordResetEmail({ otp, resetUrl, expiresMinutes }) {
  const mins = expiresMinutes || 15;
  const safeOtp = escHtml(otp);
  const safeUrl = escHtml(resetUrl);

  const subject = `${otp} is your StudyHub password reset code`;
  const bodyHtml = `
    <h1 style="margin:0 0 12px;font-size:22px;line-height:1.25;font-weight:700;color:#F5F1EA;letter-spacing:-0.02em;">Reset your password</h1>
    <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#D4CEC4;">Use the 6-digit verification code below on the password reset page, or click the button to continue.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 22px;background-color:#0F0F0F;border:1px solid #FF5B1F;border-radius:12px;">
      <tr>
        <td align="center" style="padding:18px 16px;">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#9C958A;margin-bottom:6px;">One-time passcode</div>
          <div style="font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:32px;font-weight:700;letter-spacing:8px;color:#FF5B1F;line-height:1.2;">${safeOtp}</div>
        </td>
      </tr>
    </table>
    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 20px;">
      <tr>
        <td align="center" style="background-color:#FF5B1F;border-radius:10px;">
          <a href="${safeUrl}" target="_blank" rel="noopener" style="display:inline-block;padding:13px 24px;font-size:15px;font-weight:600;color:#FFFFFF;text-decoration:none;border-radius:10px;background-color:#FF5B1F;">Reset password</a>
        </td>
      </tr>
    </table>
    <p style="margin:0 0 10px;font-size:13px;line-height:1.55;color:#9C958A;">This code and single-use link expire in <strong style="color:#F5F1EA;">${mins} minutes</strong>.</p>
    <p style="margin:0;font-size:12px;line-height:1.55;color:#9C958A;">If you didn&rsquo;t request this, you can safely ignore this email.</p>
  `;

  const html = wrapLayout({
    preheader: `Your StudyHub password reset code is ${otp}. Expires in ${mins} minutes.`,
    heading: subject,
    bodyHtml
  });

  const text = [
    'Reset your StudyHub password',
    '',
    `Your 6-digit verification code: ${otp}`,
    `Or open this single-use link: ${resetUrl}`,
    '',
    `This code and link expire in ${mins} minutes.`,
    "If you didn't request this, you can safely ignore this email.",
    '',
    'StudyHub — This is an automated message, please do not reply.'
  ].join('\n');

  return { subject, html, text };
}

module.exports = { welcomeVerificationEmail, passwordResetEmail };
