// WhatsApp/Facebook paylaşım resmi: /share/{dil}.jpg
// Yılbaşı kampanyası bitince (4 Ocak 2027 00:00 Amsterdam) kendiliğinden og-image.jpg döner.
const ENDS_AT = Date.UTC(2027, 0, 3, 23, 0, 0);
const LANGS = ['en', 'nl', 'tr', 'ar', 'ru', 'fa', 'es'];

export async function onRequestGet({ request, params, env }) {
  const lang = LANGS.find((l) => params.file === `${l}.jpg`);
  if (!lang) return new Response('Not found', { status: 404 });

  const left = Math.floor((ENDS_AT - Date.now()) / 1000);
  const path = left > 0 ? `/promo/newyear-${lang}.jpg` : '/og-image.jpg';
  const image = await env.ASSETS.fetch(new URL(path, request.url));
  return new Response(image.body, {
    status: image.status,
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': `public, max-age=${left > 0 ? Math.min(3600, left) : 86400}`,
    },
  });
}
