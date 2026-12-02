export const config = {
  matcher: '/',
};

export default async function middleware(request) {
  const url = new URL(request.url);
  if (url.searchParams.get('tab') !== 'booking') {
    return;
  }

  const indexRes = await fetch(new URL('/index.html', url.origin));
  let html = await indexRes.text();

  html = html.replace(
    /<title>甯博八字<\/title>/,
    '<title>線上預約</title>\n    <meta property="og:title" content="線上預約" />\n    <meta name="twitter:title" content="線上預約" />'
  );

  return new Response(html, {
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, must-revalidate',
    },
  });
}