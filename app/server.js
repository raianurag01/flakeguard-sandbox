const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 4173;

app.use(express.json());
app.use('/public', express.static(path.join(__dirname, 'public')));

// In-memory state for deterministic local E2E runs
let userProfile = {
  email: 'demo@flakeguard.io',
  displayName: 'Anurag Rai',
  notifications: true,
};

const catalogItems = [
  { id: 1, name: 'FlakeGuard Pro License', category: 'Platform', price: 100 },
  { id: 2, name: 'Auto-Heal PR Engine', category: 'Automation', price: 50 },
  { id: 3, name: 'CI Runner Pack', category: 'Infrastructure', price: 30 },
  { id: 4, name: 'Trace Storage 1TB', category: 'Storage', price: 20 },
];

const ordersHistory = [
  { id: 'ORD-1001', item: 'FlakeGuard Pro License', total: '$80.00', status: 'Delivered', date: '2026-11-20' },
  { id: 'ORD-1002', item: 'Auto-Heal PR Engine', total: '$50.00', status: 'Processing', date: '2026-11-24' },
  { id: 'ORD-1003', item: 'CI Runner Pack', total: '$30.00', status: 'Delivered', date: '2026-11-27' },
];

// Page routes
app.get('/', (_req, res) => res.redirect('/login'));
app.get('/login', (_req, res) => res.sendFile(path.join(__dirname, 'views', 'login.html')));
app.get('/dashboard', (_req, res) => res.sendFile(path.join(__dirname, 'views', 'dashboard.html')));
app.get('/catalog', (_req, res) => res.sendFile(path.join(__dirname, 'views', 'catalog.html')));
app.get('/checkout', (_req, res) => res.sendFile(path.join(__dirname, 'views', 'checkout.html')));
app.get('/settings', (_req, res) => res.sendFile(path.join(__dirname, 'views', 'settings.html')));
app.get('/orders', (_req, res) => res.sendFile(path.join(__dirname, 'views', 'orders.html')));

// Health check for Playwright webServer
app.get('/health', (_req, res) => res.status(200).json({ status: 'ok' }));

// REST API endpoints
app.post('/api/login', (req, res) => {
  const { email, password } = req.body || {};
  if (email === 'demo@flakeguard.io' && password === 'Password123!') {
    return res.status(200).json({
      ok: true,
      token: 'fg-session-token-2026',
      user: userProfile,
    });
  }
  return res.status(401).json({ ok: false, error: 'Invalid email or password' });
});

app.get('/api/metrics', (_req, res) => {
  res.status(200).json({
    activeOrders: 42,
    revenue: '$12,480',
    conversionRate: '4.8%',
  });
});

app.get('/api/catalog', (_req, res) => {
  res.status(200).json({ items: catalogItems });
});

app.post('/api/checkout', (req, res) => {
  const { subtotal = 100, coupon = '', bug = '' } = req.body || {};
  let total = Number(subtotal);

  if (coupon.trim().toUpperCase() === 'SAVE20' && bug !== 'discount') {
    total = total * 0.8;
  }

  const bannerText =
    bug === 'banner'
      ? 'Order Error: undefined reference #000'
      : 'Order Confirmed! Thank you for your purchase.';

  res.status(200).json({
    ok: true,
    orderId: 'ORD-9042',
    subtotal: Number(subtotal),
    total,
    bannerText,
  });
});

app.get('/api/orders', (req, res) => {
  const simulate = req.query.simulate;
  if (simulate === '502') {
    return res.status(502).json({ error: 'Bad Gateway: upstream orders service unavailable' });
  }
  if (simulate === '504') {
    return res.status(504).json({ error: 'Gateway Timeout: orders database did not respond in time' });
  }
  return res.status(200).json({ orders: ordersHistory });
});

app.get('/api/settings', (_req, res) => {
  res.status(200).json({ profile: userProfile });
});

app.post('/api/settings', (req, res) => {
  const { displayName, notifications } = req.body || {};
  if (typeof displayName === 'string' && displayName.trim()) {
    userProfile.displayName = displayName.trim();
  }
  if (typeof notifications === 'boolean') {
    userProfile.notifications = notifications;
  }
  res.status(200).json({ ok: true, profile: userProfile });
});

app.listen(PORT, () => {
  console.log(`FlakeGuard Sandbox target app listening on http://localhost:${PORT}`);
});
