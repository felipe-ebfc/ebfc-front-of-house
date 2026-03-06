/**
 * EBFC AI Platform — Health Endpoint
 * GET /api/health → { status: "ok", service: "ebfc-front-of-house", ... }
 */
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 'no-store');

  res.status(200).json({
    status: 'ok',
    service: 'ebfc-front-of-house',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    assets: {
      css: '/brand/ebfc.css',
      js: '/brand/ebfc-init.js',
      logo: '/brand/img/logo-square.png',
    },
  });
}
