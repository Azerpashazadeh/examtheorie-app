import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'

const MOLLIE_API = 'https://api.mollie.com/v2'
const MOLLIE_KEY = Deno.env.get('MOLLIE_LIVE_KEY')!
const SITE_URL = 'https://examtheorie.nl'

// Fiyatları sunucu belirler; tarayıcıdan gelen tutara güvenilmez.
const PLANS: Record<string, { name: string; price: string }> = {
  '1': { name: 'Basic', price: '14.99' },
  '2': { name: 'Premium', price: '24.99' },
  '3': { name: 'Pro', price: '34.99' },
  '4': { name: 'Ultimate', price: '58.99' },
}

const DAILY_PRICES: Record<number, string> = {
  1: '3.00', 2: '4.49', 3: '5.99', 4: '6.99', 5: '7.99',
  6: '8.99', 7: '9.49', 8: '9.99', 9: '10.99', 10: '11.49',
}

// Yılbaşı kampanyası — promo-newyear.js ile aynı olmalı (4 Ocak 2027 00:00 Amsterdam).
const PROMO = { planId: '4', price: '20.00', endsAt: Date.UTC(2027, 0, 3, 23, 0, 0) }

function resolveOrder(planId: unknown, days: unknown, now = Date.now()) {
  const id = String(planId)
  if (id === 'daily') {
    const count = Number(days)
    const price = DAILY_PRICES[count]
    return price ? { name: `${count}-Day Access`, price, days: count } : null
  }
  const plan = Object.hasOwn(PLANS, id) ? PLANS[id] : null
  if (!plan) return null
  const price = id === PROMO.planId && now < PROMO.endsAt ? PROMO.price : plan.price
  return { name: plan.name, price, days: null }
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
  })
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    }})
  }

  try {
    const { planId, amount, userId, userEmail, days, refCode } = await req.json()

    if (!planId || !amount || !userId) {
      return json({ error: 'Missing required fields' }, 400)
    }

    const order = resolveOrder(planId, days)
    if (!order) {
      return json({ error: 'Unknown plan' }, 400)
    }

    // Müşteriden ekranda gördüğünden fazlası çekilmez (ör. kampanya bitmiş, sayfa eski).
    if (!(Number(amount) >= Number(order.price))) {
      return json({ error: 'The price has changed. Please refresh the page and try again.' }, 409)
    }

    const cleanRefCode =
      typeof refCode === 'string' && /^[A-Z0-9]{6,12}$/i.test(refCode.trim())
        ? refCode.trim().toUpperCase()
        : null

    const mollieRes = await fetch(`${MOLLIE_API}/payments`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${MOLLIE_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: {
          currency: 'EUR',
          value: order.price
        },
        description: `ExamTheorie - ${order.name}`,
        redirectUrl: `${SITE_URL}/?payment=success&plan=${planId}`,
        webhookUrl: `https://rvbcsakzfadhtlfeigus.supabase.co/functions/v1/mollie-webhook`,
        metadata: {
          user_id: userId,
          user_email: userEmail,
          plan_id: planId,
          days: order.days,
          ref_code: cleanRefCode,
        }
      })
    })

    const payment = await mollieRes.json()

    if (!mollieRes.ok) {
      console.error('Mollie error:', payment)
      return json({ error: payment.detail || 'Mollie error' }, 500)
    }

    return json({
      paymentUrl: payment._links.checkout.href,
      paymentId: payment.id
    })

  } catch (err) {
    console.error('Error:', err)
    return json({ error: err.message }, 500)
  }
})
