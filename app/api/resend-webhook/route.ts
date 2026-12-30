import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

function escapeHtml(value: unknown) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(req: Request) {
  const secret = process.env.RESEND_WEBHOOK_SECRET
  if (!secret) {
    return Response.json({ error: 'Webhook secret not configured' }, { status: 500 })
  }

  // Verify the webhook signature
  const svixId = req.headers.get('svix-id')
  const svixTimestamp = req.headers.get('svix-timestamp')
  const svixSignature = req.headers.get('svix-signature')

  if (!svixId || !svixTimestamp || !svixSignature) {
    return Response.json({ error: 'Missing svix headers' }, { status: 400 })
  }

  const body = await req.text()

  // Verify signature using HMAC-SHA256
  const encoder = new TextEncoder()
  const msgData = encoder.encode(`${svixId}.${svixTimestamp}.${body}`)

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    Buffer.from(secret.replace('whsec_', ''), 'base64'),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  )
  const signature = await crypto.subtle.sign('HMAC', cryptoKey, msgData)
  const computed = `v1,${Buffer.from(signature).toString('base64')}`

  const validSignatures = svixSignature.split(' ')
  if (!validSignatures.includes(computed)) {
    return Response.json({ error: 'Invalid signature' }, { status: 401 })
  }

  const event = JSON.parse(body)
  const { type, data } = event

  if (type === 'email.bounced' || type === 'email.delivery_delayed' || type === 'email.complained') {
    await resend.emails.send({
      from: 'StayDriftn Alerts <contact@staydriftn.com>',
      to: [process.env.CONTACT_EMAIL!],
      subject: `Email alert: ${type}`,
      html: `
        <h2>Email Delivery Alert</h2>
        <p><strong>Event:</strong> ${escapeHtml(type)}</p>
        <p><strong>To:</strong> ${escapeHtml(data.to?.join(', '))}</p>
        <p><strong>Subject:</strong> ${escapeHtml(data.subject)}</p>
        <p><strong>Time:</strong> ${escapeHtml(data.created_at)}</p>
        ${data.bounce ? `<p><strong>Bounce reason:</strong> ${escapeHtml(JSON.stringify(data.bounce))}</p>` : ''}
      `,
    })
  }

  return Response.json({ received: true })
}
