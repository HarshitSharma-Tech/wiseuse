/* ============================================
   CARDMAX — Card Benefit Activation Engine
   Core Application Logic & Data
   ============================================ */

// ============================================
// MOCK DATA
// ============================================

const CARDS = [
  {
    id: 'amex-plat',
    name: 'Platinum Card',
    issuer: 'American Express',
    color: '#6366f1',
    gradient: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
    lastFour: '4291',
  },
  {
    id: 'hdfc-infinia',
    name: 'Infinia',
    issuer: 'HDFC Bank',
    color: '#10b981',
    gradient: 'linear-gradient(135deg, #059669, #10b981)',
    lastFour: '8837',
  },
  {
    id: 'chase-sapphire',
    name: 'Sapphire Reserve',
    issuer: 'Chase',
    color: '#06b6d4',
    gradient: 'linear-gradient(135deg, #0891b2, #06b6d4)',
    lastFour: '5563',
  },
  {
    id: 'citi-prestige',
    name: 'Prestige',
    issuer: 'Citi',
    color: '#f59e0b',
    gradient: 'linear-gradient(135deg, #d97706, #f59e0b)',
    lastFour: '7120',
  },
];

function daysFromNow(d) {
  const dt = new Date();
  dt.setDate(dt.getDate() + d);
  return dt;
}

function formatDate(d) {
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function daysUntil(d) {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(d);
  target.setHours(0, 0, 0, 0);
  return Math.ceil((target - now) / (1000 * 60 * 60 * 24));
}

const BENEFITS = [
  // Amex Platinum
  { id: 'b1', cardId: 'amex-plat', name: 'Airport Lounge Access', emoji: '✈️', category: 'travel', value: 3500, effort: 1, expiresAt: daysFromNow(2), status: 'active', description: '2 complimentary visits remaining', claimType: 'visit', conflictGroup: null, stackable: ['travel_insurance'] },
  { id: 'b2', cardId: 'amex-plat', name: 'Purchase Protection', emoji: '🛡️', category: 'insurance', value: 12000, effort: 3, expiresAt: daysFromNow(5), status: 'active', description: 'Covers laptop purchased on Jul 15', claimType: 'file', conflictGroup: 'laptop_claim', stackable: ['extended_warranty'] },
  { id: 'b3', cardId: 'amex-plat', name: 'Extended Warranty', emoji: '🔧', category: 'insurance', value: 8000, effort: 2, expiresAt: daysFromNow(45), status: 'active', description: 'Extra 1-year warranty on electronics', claimType: 'enroll', conflictGroup: null, stackable: ['purchase_protection'] },
  { id: 'b4', cardId: 'amex-plat', name: 'Travel Insurance Claim', emoji: '🏥', category: 'insurance', value: 15000, effort: 4, expiresAt: daysFromNow(8), status: 'active', description: 'Medical coverage from Delhi trip', claimType: 'file', conflictGroup: null, stackable: ['lounge_access'] },
  { id: 'b5', cardId: 'amex-plat', name: 'Hotel Credit', emoji: '🏨', category: 'travel', value: 7500, effort: 2, expiresAt: daysFromNow(15), status: 'active', description: '₹7,500 annual hotel credit unused', claimType: 'redeem', conflictGroup: null, stackable: [] },

  // HDFC Infinia
  { id: 'b6', cardId: 'hdfc-infinia', name: 'Reward Points Expiry', emoji: '⭐', category: 'rewards', value: 4200, effort: 1, expiresAt: daysFromNow(1), status: 'active', description: '42,000 points expiring tomorrow', claimType: 'redeem', conflictGroup: null, stackable: [] },
  { id: 'b7', cardId: 'hdfc-infinia', name: 'Golf Green Fee Waiver', emoji: '⛳', category: 'lifestyle', value: 5000, effort: 1, expiresAt: daysFromNow(12), status: 'active', description: '1 complimentary round remaining', claimType: 'visit', conflictGroup: null, stackable: [] },
  { id: 'b8', cardId: 'hdfc-infinia', name: 'Dining Discount', emoji: '🍽️', category: 'dining', value: 2000, effort: 1, expiresAt: daysFromNow(20), status: 'active', description: '20% off at partner restaurants', claimType: 'use', conflictGroup: null, stackable: [] },
  { id: 'b9', cardId: 'hdfc-infinia', name: 'Return Protection', emoji: '📦', category: 'insurance', value: 6500, effort: 3, expiresAt: daysFromNow(3), status: 'active', description: 'Covers sofa set purchase return', claimType: 'file', conflictGroup: 'sofa_claim', stackable: [] },

  // Chase Sapphire
  { id: 'b10', cardId: 'chase-sapphire', name: 'Trip Cancellation Cover', emoji: '❌', category: 'insurance', value: 18000, effort: 5, expiresAt: daysFromNow(6), status: 'active', description: 'Cancelled Goa trip reimbursement', claimType: 'file', conflictGroup: null, stackable: [] },
  { id: 'b11', cardId: 'chase-sapphire', name: 'Rental Car Insurance', emoji: '🚗', category: 'insurance', value: 3000, effort: 1, expiresAt: daysFromNow(30), status: 'active', description: 'Auto-activated on rental bookings', claimType: 'auto', conflictGroup: null, stackable: [] },
  { id: 'b12', cardId: 'chase-sapphire', name: 'Price Protection', emoji: '💰', category: 'insurance', value: 4500, effort: 3, expiresAt: daysFromNow(10), status: 'active', description: 'Price drop on TV purchased Jul 5', claimType: 'file', conflictGroup: 'tv_claim', stackable: [] },

  // Citi Prestige
  { id: 'b13', cardId: 'citi-prestige', name: 'Free Hotel Night', emoji: '🌙', category: 'travel', value: 10000, effort: 2, expiresAt: daysFromNow(7), status: 'active', description: 'Annual complimentary 4th night free', claimType: 'book', conflictGroup: null, stackable: [] },
  { id: 'b14', cardId: 'citi-prestige', name: 'Airline Credit', emoji: '💳', category: 'travel', value: 6000, effort: 1, expiresAt: daysFromNow(22), status: 'active', description: '₹6,000 annual airline fee credit', claimType: 'redeem', conflictGroup: null, stackable: [] },
  { id: 'b15', cardId: 'citi-prestige', name: 'Baggage Insurance', emoji: '🧳', category: 'insurance', value: 9000, effort: 4, expiresAt: daysFromNow(4), status: 'active', description: 'Lost baggage claim from Jun flight', claimType: 'file', conflictGroup: null, stackable: [] },

  // Already claimed / expired (for dashboard stats)
  { id: 'b16', cardId: 'amex-plat', name: 'Uber Credits', emoji: '🚕', category: 'lifestyle', value: 1500, effort: 1, expiresAt: daysFromNow(-10), status: 'claimed', description: 'Monthly Uber credits', claimType: 'redeem', conflictGroup: null, stackable: [] },
  { id: 'b17', cardId: 'hdfc-infinia', name: 'Movie Tickets', emoji: '🎬', category: 'lifestyle', value: 1000, effort: 1, expiresAt: daysFromNow(-5), status: 'claimed', description: '2 free movie tickets', claimType: 'redeem', conflictGroup: null, stackable: [] },
  { id: 'b18', cardId: 'chase-sapphire', name: 'Spa Voucher', emoji: '💆', category: 'lifestyle', value: 3500, effort: 1, expiresAt: daysFromNow(-15), status: 'expired', description: 'Complimentary spa session', claimType: 'visit', conflictGroup: null, stackable: [] },
  { id: 'b19', cardId: 'citi-prestige', name: 'Dining Voucher', emoji: '🍷', category: 'dining', value: 2500, effort: 1, expiresAt: daysFromNow(-3), status: 'expired', description: '₹2,500 dining credit', claimType: 'use', conflictGroup: null, stackable: [] },
];

const CONFLICTS = [
  {
    id: 'c1',
    title: 'Laptop Coverage Conflict',
    reason: 'Both protect the same laptop purchase — only one claim allowed per item',
    purchase: 'MacBook Pro — ₹1,49,000 on Jul 15',
    options: [
      { benefitId: 'b2', label: 'Purchase Protection', value: 12000, expiresAt: daysFromNow(5) },
      { benefitId: 'b3', label: 'Extended Warranty', value: 8000, expiresAt: daysFromNow(45) },
    ],
    recommendedIndex: 0,
    recommendation: 'Claim Purchase Protection now (₹12,000, expires in 5 days). Extended Warranty (₹8,000) has 45 days left — hold for now.'
  },
  {
    id: 'c2',
    title: 'TV Price Adjustment',
    reason: 'Price protection and return protection cannot both be filed on the same purchase',
    purchase: 'Samsung TV — ₹65,000 on Jul 5',
    options: [
      { benefitId: 'b12', label: 'Price Protection', value: 4500, expiresAt: daysFromNow(10) },
      { benefitId: 'b9', label: 'Return Protection', value: 6500, expiresAt: daysFromNow(3) },
    ],
    recommendedIndex: 1,
    recommendation: 'Claim Return Protection first (₹6,500, expires in 3 days). Price Protection (₹4,500) can wait 10 days.'
  },
];

const TRANSACTIONS = [
  { id: 't1', name: 'MacBook Pro Purchase', amount: 149000, date: daysFromNow(-12), cardId: 'amex-plat', category: 'electronics', eligibleBenefits: ['Purchase Protection', 'Extended Warranty', 'Price Protection'] },
  { id: 't2', name: 'Delhi Round Trip Flight', amount: 8500, date: daysFromNow(-20), cardId: 'amex-plat', category: 'travel', eligibleBenefits: ['Travel Insurance', 'Lounge Access', 'Trip Delay Coverage'] },
  { id: 't3', name: 'Samsung 65" TV', amount: 65000, date: daysFromNow(-22), cardId: 'chase-sapphire', category: 'electronics', eligibleBenefits: ['Price Protection', 'Extended Warranty'] },
  { id: 't4', name: 'Sofa Set — Urban Ladder', amount: 42000, date: daysFromNow(-8), cardId: 'hdfc-infinia', category: 'shopping', eligibleBenefits: ['Return Protection', 'Purchase Protection'] },
  { id: 't5', name: 'Goa Hotel Booking', amount: 15000, date: daysFromNow(-18), cardId: 'citi-prestige', category: 'travel', eligibleBenefits: ['Free Hotel Night', 'Travel Insurance'] },
];

const ACTIVITIES = [
  { type: 'auto', text: '<strong>Autopilot</strong> filed baggage insurance claim — ₹9,000', time: '2 hrs ago' },
  { type: 'claimed', text: '<strong>Uber Credits</strong> redeemed for Jul — ₹1,500', time: '1 day ago' },
  { type: 'claimed', text: '<strong>Movie Tickets</strong> claimed — 2 tickets worth ₹1,000', time: '3 days ago' },
  { type: 'pending', text: '<strong>Hotel Credit</strong> reminder set for Aug 5', time: '4 days ago' },
  { type: 'expired', text: '<strong>Spa Voucher</strong> expired — ₹3,500 lost', time: '5 days ago' },
  { type: 'expired', text: '<strong>Dining Voucher</strong> expired — ₹2,500 lost', time: '7 days ago' },
  { type: 'auto', text: '<strong>Autopilot</strong> detected price drop on Samsung TV', time: '8 days ago' },
];

const NOTIFICATIONS = [
  { type: 'urgent', icon: '🔥', title: 'Reward Points Expiring Tomorrow', desc: '42,000 HDFC Infinia points expire in 24 hours — worth ₹4,200' },
  { type: 'info', icon: '🔍', title: 'New Benefit Detected', desc: 'Your MacBook purchase qualifies for Extended Warranty enrollment' },
  { type: 'success', icon: '✅', title: 'Claim Filed Successfully', desc: 'Baggage insurance claim submitted via Autopilot — ₹9,000' },
];

const WHAT_IF_DATA = {
  travel: [
    { emoji: '✈️', name: 'Trip Cancellation Cover', desc: 'Auto-activates on flight bookings', card: 'Chase Sapphire', value: 18000 },
    { emoji: '🏥', name: 'Travel Medical Insurance', desc: 'Up to ₹50L medical coverage', card: 'Amex Platinum', value: 15000 },
    { emoji: '✈️', name: 'Lounge Access', desc: 'Free airport lounge visits', card: 'Amex Platinum', value: 3500 },
    { emoji: '🧳', name: 'Baggage Protection', desc: 'Lost/delayed baggage coverage', card: 'Citi Prestige', value: 9000 },
    { emoji: '🚗', name: 'Rental Car Insurance', desc: 'Collision damage waiver included', card: 'Chase Sapphire', value: 3000 },
  ],
  hotel: [
    { emoji: '🌙', name: 'Free 4th Night', desc: 'Complimentary night on 4+ night stays', card: 'Citi Prestige', value: 10000 },
    { emoji: '🏨', name: 'Hotel Credit', desc: '₹7,500 annual credit applicable', card: 'Amex Platinum', value: 7500 },
    { emoji: '⭐', name: 'Elite Status Match', desc: 'Gold status at partner hotels', card: 'HDFC Infinia', value: 5000 },
  ],
  electronics: [
    { emoji: '🛡️', name: 'Purchase Protection', desc: 'Damage/theft coverage for 90 days', card: 'Amex Platinum', value: 12000 },
    { emoji: '🔧', name: 'Extended Warranty', desc: '+1 year manufacturer warranty', card: 'Amex Platinum', value: 8000 },
    { emoji: '💰', name: 'Price Protection', desc: 'Price drop refund within 60 days', card: 'Chase Sapphire', value: 4500 },
    { emoji: '📦', name: 'Return Protection', desc: '90-day return on merchant refusals', card: 'HDFC Infinia', value: 6500 },
  ],
  dining: [
    { emoji: '🍽️', name: 'Dining Discount', desc: '20% off at 500+ partner restaurants', card: 'HDFC Infinia', value: 2000 },
    { emoji: '🍷', name: 'Dining Credit', desc: '₹2,500 quarterly dining credit', card: 'Citi Prestige', value: 2500 },
  ],
  shopping: [
    { emoji: '🛡️', name: 'Purchase Protection', desc: 'Covers damage/theft for 90 days', card: 'Amex Platinum', value: 12000 },
    { emoji: '📦', name: 'Return Protection', desc: 'Extended return window', card: 'HDFC Infinia', value: 6500 },
    { emoji: '💰', name: 'Price Protection', desc: 'Price match guarantee', card: 'Chase Sapphire', value: 4500 },
  ],
};


// ============================================
// STATE
// ============================================
let currentPage = 'dashboard';
let selectedCardId = null;
let autopilotActive = false;
let claimingBenefit = null;


// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Set today's date for inputs
  const today = new Date().toISOString().split('T')[0];
  const whatifDateInput = document.getElementById('whatifDate');
  if (whatifDateInput) {
    const nextMonth = new Date();
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    whatifDateInput.value = nextMonth.toISOString().split('T')[0];
  }

  // Set header date
  document.getElementById('headerDate').textContent = new Date().toLocaleDateString('en-IN', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
  });

  // Set digest date
  const digestDateEl = document.getElementById('digestDate');
  if (digestDateEl) {
    digestDateEl.textContent = 'Today, ' + new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  }

  renderDashboard();
  renderNotifications();
  renderOptimizer();
  renderCards();
  renderStacking();
  renderConflicts();
  renderHeatmap();
  renderAutopilotDigest();

  // Animate KPI values
  setTimeout(() => animateKPIs(), 300);
});


// ============================================
// NAVIGATION
// ============================================
function navigateTo(page) {
  currentPage = page;

  // Update nav active state
  document.querySelectorAll('.nav-item').forEach(item => {
    item.classList.toggle('active', item.dataset.page === page);
  });

  // Show target page
  document.querySelectorAll('.page').forEach(p => {
    p.classList.remove('active');
  });
  const targetPage = document.getElementById(`page-${page}`);
  if (targetPage) {
    targetPage.classList.add('active');
  }

  // Update header title
  const titles = {
    dashboard: ['Dashboard', 'Your benefit optimization overview'],
    optimizer: ['Optimization Engine', 'Smart benefit prioritization and scheduling'],
    cards: ['My Cards', 'Multi-card portfolio & benefit breakdown'],
    stacking: ['Benefit Stacking', 'Combine benefits for maximum value'],
    conflicts: ['Conflict Resolution', 'Resolve competing benefit claims'],
    whatif: ['What-If Planner', 'Simulate future scenarios'],
    heatmap: ['Expiry Heatmap', 'Visual calendar of expiring benefits'],
    autopilot: ['Autopilot Mode', 'Automated benefit management'],
  };

  const [title, subtitle] = titles[page] || ['', ''];
  document.getElementById('pageTitle').innerHTML = `<h1>${title}</h1><p class="page-subtitle">${subtitle}</p>`;

  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

function toggleNotifications() {
  document.getElementById('notifPanel').classList.toggle('open');
}


// ============================================
// DASHBOARD
// ============================================
function renderDashboard() {
  renderUrgentBenefits();
  renderCaptureRing();
  renderActivityFeed();
  renderSpendTriggered();
  renderVelocityScores();
}

function animateKPIs() {
  const active = BENEFITS.filter(b => b.status === 'active');
  const claimed = BENEFITS.filter(b => b.status === 'claimed');
  const expired = BENEFITS.filter(b => b.status === 'expired');

  const totalValue = BENEFITS.reduce((s, b) => s + b.value, 0);
  const capturedValue = claimed.reduce((s, b) => s + b.value, 0);
  const wastedValue = expired.reduce((s, b) => s + b.value, 0);
  const captureRate = Math.round((capturedValue / (capturedValue + wastedValue || 1)) * 100);

  animateNumber('kpiTotalValue', totalValue, '₹');
  animateNumber('kpiCaptured', capturedValue, '₹');
  animateNumber('kpiWasted', wastedValue, '₹');
  animateNumber('kpiRate', captureRate, '', '%');
}

function animateNumber(elId, target, prefix = '', suffix = '') {
  const el = document.getElementById(elId);
  if (!el) return;
  let current = 0;
  const duration = 1200;
  const startTime = performance.now();

  function update(time) {
    const elapsed = time - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    current = Math.round(target * eased);
    el.textContent = prefix + current.toLocaleString('en-IN') + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function renderUrgentBenefits() {
  const active = BENEFITS.filter(b => b.status === 'active').sort((a, b) => daysUntil(a.expiresAt) - daysUntil(b.expiresAt));
  const urgent = active.filter(b => daysUntil(b.expiresAt) <= 15);
  document.getElementById('urgentCount').textContent = urgent.length;

  const html = urgent.map(b => {
    const days = daysUntil(b.expiresAt);
    const card = CARDS.find(c => c.id === b.cardId);
    let expiryClass = 'expiry-safe';
    let expiryText = `${days}d left`;
    if (days <= 2) { expiryClass = 'expiry-critical'; expiryText = days === 0 ? 'Today!' : days === 1 ? 'Tomorrow!' : `${days}d left`; }
    else if (days <= 7) { expiryClass = 'expiry-warning'; }

    return `
      <div class="urgent-item" onclick="openClaimModal('${b.id}')">
        <div class="urgent-icon" style="background:${card.gradient}">${b.emoji}</div>
        <div class="urgent-info">
          <div class="urgent-name">${b.name}</div>
          <div class="urgent-card-name">${card.issuer} ${card.name} •••${card.lastFour}</div>
        </div>
        <div class="urgent-meta">
          <div class="urgent-value">₹${b.value.toLocaleString('en-IN')}</div>
          <div class="urgent-expiry ${expiryClass}">${expiryText}</div>
        </div>
        <div class="urgent-action">
          <button class="btn-claim" onclick="event.stopPropagation(); openClaimModal('${b.id}')">Claim</button>
        </div>
      </div>
    `;
  }).join('');

  document.getElementById('urgentList').innerHTML = html;
}

function renderCaptureRing() {
  const claimed = BENEFITS.filter(b => b.status === 'claimed');
  const expired = BENEFITS.filter(b => b.status === 'expired');
  const capturedValue = claimed.reduce((s, b) => s + b.value, 0);
  const wastedValue = expired.reduce((s, b) => s + b.value, 0);
  const rate = Math.round((capturedValue / (capturedValue + wastedValue || 1)) * 100);

  const circumference = 2 * Math.PI * 52;
  const offset = circumference * (1 - rate / 100);

  setTimeout(() => {
    const path = document.getElementById('captureRingPath');
    if (path) path.style.strokeDashoffset = offset;
    const val = document.getElementById('ringValue');
    if (val) val.textContent = rate + '%';
  }, 500);
}

function renderActivityFeed() {
  const html = ACTIVITIES.map(a => `
    <div class="activity-item">
      <div class="activity-dot ${a.type}"></div>
      <div class="activity-text">${a.text}</div>
      <div class="activity-time">${a.time}</div>
    </div>
  `).join('');
  document.getElementById('activityFeed').innerHTML = html;
}

function renderSpendTriggered() {
  document.getElementById('spendTriggerCount').textContent = TRANSACTIONS.length;
  const html = TRANSACTIONS.map(t => {
    const card = CARDS.find(c => c.id === t.cardId);
    return `
      <div class="spend-item">
        <div class="spend-purchase">${t.name}</div>
        <div class="spend-details">₹${t.amount.toLocaleString('en-IN')} on ${card.issuer} •••${card.lastFour} — ${formatDate(t.date)}</div>
        <div class="spend-benefits">
          ${t.eligibleBenefits.map(b => `<span class="spend-benefit-tag">${b}</span>`).join('')}
        </div>
      </div>
    `;
  }).join('');
  document.getElementById('spendList').innerHTML = html;
}

function renderVelocityScores() {
  const active = BENEFITS.filter(b => b.status === 'active');
  const scored = active.map(b => {
    const days = Math.max(daysUntil(b.expiresAt), 1);
    const urgency = Math.max(1, 10 - Math.min(days, 10));
    const velocity = ((b.value * urgency) / b.effort).toFixed(0);
    return { ...b, velocity: parseFloat(velocity), urgency };
  }).sort((a, b) => b.velocity - a.velocity).slice(0, 5);

  const maxV = scored[0]?.velocity || 1;
  const html = scored.map(b => {
    const barWidth = (b.velocity / maxV * 100).toFixed(0);
    const card = CARDS.find(c => c.id === b.cardId);
    return `
      <div class="velocity-item">
        <div class="velocity-top">
          <span class="velocity-name">${b.emoji} ${b.name}</span>
          <span class="velocity-score">${b.velocity.toLocaleString('en-IN')} pts</span>
        </div>
        <div class="velocity-bar-bg">
          <div class="velocity-bar" style="width: ${barWidth}%"></div>
        </div>
        <div class="velocity-meta">
          <span>₹${b.value.toLocaleString('en-IN')} value</span>
          <span>${card.issuer} •••${card.lastFour}</span>
        </div>
      </div>
    `;
  }).join('');
  document.getElementById('velocityList').innerHTML = html;
}


// ============================================
// NOTIFICATIONS
// ============================================
function renderNotifications() {
  document.getElementById('notifCount').textContent = NOTIFICATIONS.length;
  const html = NOTIFICATIONS.map(n => `
    <div class="notif-item">
      <div class="notif-icon ${n.type}">${n.icon}</div>
      <div class="notif-text">
        <strong>${n.title}</strong>
        <span>${n.desc}</span>
      </div>
    </div>
  `).join('');
  document.getElementById('notifList').innerHTML = html;
}


// ============================================
// OPTIMIZER
// ============================================
function renderOptimizer() {
  runOptimizer();
}

function runOptimizer() {
  const active = BENEFITS.filter(b => b.status === 'active');

  // Calculate priority scores
  const scored = active.map(b => {
    const days = Math.max(daysUntil(b.expiresAt), 0.5);
    const urgencyFactor = Math.max(1, 15 / days);
    const score = (b.value * urgencyFactor) / b.effort;
    return { ...b, score: Math.round(score), urgencyFactor: urgencyFactor.toFixed(2), daysLeft: Math.ceil(days) };
  });

  // Greedy scheduling: sort by score, resolve conflicts
  const usedConflictGroups = new Set();
  const queue = scored.sort((a, b) => b.score - a.score).filter(b => {
    if (b.conflictGroup && usedConflictGroups.has(b.conflictGroup)) return false;
    if (b.conflictGroup) usedConflictGroups.add(b.conflictGroup);
    return true;
  });

  // Render priority queue
  const pqHtml = queue.map((b, i) => {
    const card = CARDS.find(c => c.id === b.cardId);
    let rankClass = 'pq-rank-default';
    if (i === 0) rankClass = 'pq-rank-1';
    else if (i === 1) rankClass = 'pq-rank-2';
    else if (i === 2) rankClass = 'pq-rank-3';

    return `
      <div class="pq-item" style="animation-delay: ${i * 0.08}s">
        <div class="pq-rank ${rankClass}">${i + 1}</div>
        <div style="font-size:1.3rem">${b.emoji}</div>
        <div class="pq-info">
          <div class="pq-name">${b.name}</div>
          <div class="pq-card">${card.issuer} •••${card.lastFour} · ${b.daysLeft}d left</div>
        </div>
        <div class="pq-score">
          <span class="pq-score-value">${b.score.toLocaleString('en-IN')}</span>
          <span class="pq-score-label">priority</span>
        </div>
        <div class="pq-action">
          <button class="btn-claim" onclick="openClaimModal('${b.id}')">Claim</button>
        </div>
      </div>
    `;
  }).join('');
  document.getElementById('priorityQueue').innerHTML = pqHtml;

  // Render algorithm steps
  const top3 = queue.slice(0, 3);
  const stepsHtml = top3.map((b, i) => `
    <div class="algo-step" style="animation-delay: ${0.6 + i * 0.2}s">
      <div class="algo-step-title">Step ${i + 1}: ${b.name}</div>
      <div class="algo-step-desc">
        Value ₹${b.value.toLocaleString('en-IN')} × Urgency ${b.urgencyFactor} ÷ Effort ${b.effort}
        = <strong style="color:var(--accent-indigo)">${b.score.toLocaleString('en-IN')}</strong> priority score.
        ${b.conflictGroup ? '⚠️ Conflict group resolved — won over competing claim.' : ''}
        ${b.daysLeft <= 3 ? '🔥 Critical — expires in ' + b.daysLeft + ' day(s)!' : ''}
      </div>
    </div>
  `).join('');
  document.getElementById('algoSteps').innerHTML = stepsHtml;

  // Render timeline
  const timelineItems = queue.slice(0, 8).sort((a, b) => daysUntil(a.expiresAt) - daysUntil(b.expiresAt));
  const timelineHtml = timelineItems.map(b => {
    const days = daysUntil(b.expiresAt);
    let dotClass = 'later';
    if (days <= 2) dotClass = 'today';
    else if (days <= 7) dotClass = 'soon';

    return `
      <div class="timeline-item">
        <div class="timeline-date">${formatDate(b.expiresAt)}</div>
        <div class="timeline-dot ${dotClass}"></div>
        <div class="timeline-content">
          <div class="timeline-name">${b.emoji} ${b.name}</div>
          <div class="timeline-value">₹${b.value.toLocaleString('en-IN')}</div>
        </div>
      </div>
    `;
  }).join('');
  document.getElementById('actionTimeline').innerHTML = timelineHtml;
}


// ============================================
// CARDS PAGE
// ============================================
function renderCards() {
  const html = CARDS.map(card => {
    const cardBenefits = BENEFITS.filter(b => b.cardId === card.id);
    const active = cardBenefits.filter(b => b.status === 'active');
    const totalValue = active.reduce((s, b) => s + b.value, 0);
    const claimed = cardBenefits.filter(b => b.status === 'claimed').length;

    return `
      <div class="card-item" onclick="selectCard('${card.id}')" id="card-${card.id}" style="--card-color: ${card.color}">
        <style>#card-${card.id}::before { background: ${card.gradient}; }</style>
        <div class="card-issuer">${card.issuer}</div>
        <div class="card-name">${card.name} <span style="color:var(--text-muted)">•••${card.lastFour}</span></div>
        <div class="card-stats">
          <div class="card-stat-item">
            <span class="card-stat-value" style="color:${card.color}">${active.length}</span>
            <span class="card-stat-label">Active</span>
          </div>
          <div class="card-stat-item">
            <span class="card-stat-value">₹${totalValue.toLocaleString('en-IN')}</span>
            <span class="card-stat-label">Value</span>
          </div>
          <div class="card-stat-item">
            <span class="card-stat-value">${claimed}</span>
            <span class="card-stat-label">Claimed</span>
          </div>
        </div>
      </div>
    `;
  }).join('');
  document.getElementById('cardsPortfolio').innerHTML = html;
}

function selectCard(cardId) {
  selectedCardId = cardId;

  // Update selection visual
  document.querySelectorAll('.card-item').forEach(el => el.classList.remove('selected'));
  document.getElementById(`card-${cardId}`)?.classList.add('selected');

  // Render benefits
  const cardBenefits = BENEFITS.filter(b => b.cardId === cardId);
  const card = CARDS.find(c => c.id === cardId);

  if (!cardBenefits.length) {
    document.getElementById('cardBenefitsDetail').innerHTML = '<p class="select-card-msg">No benefits found for this card</p>';
    return;
  }

  const html = `
    <h3 style="margin-bottom:16px">${card.issuer} ${card.name} — Benefits</h3>
    ${cardBenefits.map(b => {
      const days = daysUntil(b.expiresAt);
      let statusClass = 'status-active';
      let statusText = `${days}d left`;
      if (b.status === 'claimed') { statusClass = 'status-claimed'; statusText = 'Claimed'; }
      else if (b.status === 'expired') { statusClass = 'status-expired'; statusText = 'Expired'; }
      else if (days <= 3) { statusClass = 'status-pending'; statusText = `${days}d — Urgent`; }

      return `
        <div class="benefit-detail-item" ${b.status === 'active' ? `onclick="openClaimModal('${b.id}')" style="cursor:pointer"` : ''}>
          <div class="benefit-detail-left">
            <span class="benefit-emoji">${b.emoji}</span>
            <div>
              <div class="benefit-detail-name">${b.name}</div>
              <div class="benefit-detail-desc">${b.description}</div>
            </div>
          </div>
          <div class="benefit-detail-right">
            <div class="benefit-detail-value">₹${b.value.toLocaleString('en-IN')}</div>
            <span class="benefit-detail-status ${statusClass}">${statusText}</span>
          </div>
        </div>
      `;
    }).join('')}
  `;
  document.getElementById('cardBenefitsDetail').innerHTML = html;
}


// ============================================
// STACKING PAGE
// ============================================
function renderStacking() {
  const combos = [
    {
      title: 'Electronics Double Shield',
      purchase: 'MacBook Pro — ₹1,49,000',
      benefits: [
        { emoji: '🛡️', name: 'Purchase Protection', card: 'Amex Platinum', value: 12000 },
        { emoji: '🔧', name: 'Extended Warranty', card: 'Amex Platinum', value: 8000 },
      ]
    },
    {
      title: 'Travel Triple Cover',
      purchase: 'Delhi Round Trip — ₹8,500',
      benefits: [
        { emoji: '✈️', name: 'Lounge Access', card: 'Amex Platinum', value: 3500 },
        { emoji: '🏥', name: 'Travel Insurance', card: 'Amex Platinum', value: 15000 },
        { emoji: '🧳', name: 'Baggage Protection', card: 'Citi Prestige', value: 9000 },
      ]
    },
    {
      title: 'Hotel Value Maximizer',
      purchase: 'Goa 4-Night Stay — ₹15,000',
      benefits: [
        { emoji: '🌙', name: 'Free 4th Night', card: 'Citi Prestige', value: 10000 },
        { emoji: '🏨', name: 'Hotel Credit', card: 'Amex Platinum', value: 7500 },
      ]
    },
    {
      title: 'Dining Double Dip',
      purchase: 'Next Restaurant Visit',
      benefits: [
        { emoji: '🍽️', name: 'Dining Discount (20%)', card: 'HDFC Infinia', value: 2000 },
        { emoji: '🍷', name: 'Dining Credit', card: 'Citi Prestige', value: 2500 },
      ]
    },
  ];

  const html = combos.map(c => {
    const total = c.benefits.reduce((s, b) => s + b.value, 0);
    return `
      <div class="stack-combo">
        <div class="stack-title">${c.title}</div>
        <div class="stack-purchase">Applied to: ${c.purchase}</div>
        <div class="stack-benefits">
          ${c.benefits.map((b, i) => `
            ${i > 0 ? '<div class="stack-plus">+</div>' : ''}
            <div class="stack-benefit">
              <span class="stack-benefit-emoji">${b.emoji}</span>
              <div class="stack-benefit-info">
                <div class="stack-benefit-name">${b.name}</div>
                <div class="stack-benefit-card">${b.card}</div>
              </div>
              <span class="stack-benefit-value">₹${b.value.toLocaleString('en-IN')}</span>
            </div>
          `).join('')}
        </div>
        <div class="stack-total">
          <span class="stack-total-label">Combined Value</span>
          <span class="stack-total-value">₹${total.toLocaleString('en-IN')}</span>
        </div>
      </div>
    `;
  }).join('');
  document.getElementById('stackingGrid').innerHTML = html;
}


// ============================================
// CONFLICTS PAGE
// ============================================
function renderConflicts() {
  const html = CONFLICTS.map(c => {
    return `
      <div class="conflict-card">
        <div class="conflict-title">⚠️ ${c.title}</div>
        <div class="conflict-reason">${c.reason}</div>
        <div style="font-size:0.78rem; color:var(--text-muted); margin-bottom:12px">Purchase: ${c.purchase}</div>
        <div class="conflict-options">
          <div class="conflict-option ${c.recommendedIndex === 0 ? 'recommended' : ''}">
            <div class="conflict-option-label">${c.recommendedIndex === 0 ? '✅ Recommended' : 'Option A'}</div>
            <div class="conflict-option-name">${c.options[0].label}</div>
            <div class="conflict-option-value">₹${c.options[0].value.toLocaleString('en-IN')}</div>
            <div class="conflict-option-expiry">Expires in ${daysUntil(c.options[0].expiresAt)}d</div>
          </div>
          <div class="conflict-vs">VS</div>
          <div class="conflict-option ${c.recommendedIndex === 1 ? 'recommended' : ''}">
            <div class="conflict-option-label">${c.recommendedIndex === 1 ? '✅ Recommended' : 'Option B'}</div>
            <div class="conflict-option-name">${c.options[1].label}</div>
            <div class="conflict-option-value">₹${c.options[1].value.toLocaleString('en-IN')}</div>
            <div class="conflict-option-expiry">Expires in ${daysUntil(c.options[1].expiresAt)}d</div>
          </div>
        </div>
        <div class="conflict-recommendation">
          💡 <strong>Engine Recommendation:</strong> ${c.recommendation}
        </div>
      </div>
    `;
  }).join('');
  document.getElementById('conflictsList').innerHTML = html;
}


// ============================================
// WHAT-IF PLANNER
// ============================================
function runWhatIf() {
  const type = document.getElementById('whatifType').value;
  const amount = parseInt(document.getElementById('whatifAmount').value) || 0;
  const date = document.getElementById('whatifDate').value;

  const scenarios = WHAT_IF_DATA[type] || [];
  if (!scenarios.length) {
    document.getElementById('whatifResults').innerHTML = '<div class="whatif-placeholder"><p>No benefits found for this scenario type.</p></div>';
    return;
  }

  const total = scenarios.reduce((s, b) => s + b.value, 0);

  const html = `
    <h3 style="margin-bottom:16px">🎯 Benefits That Activate</h3>
    ${scenarios.map((s, i) => `
      <div class="whatif-result-item" style="animation-delay: ${i * 0.1}s">
        <div class="whatif-result-icon">${s.emoji}</div>
        <div class="whatif-result-info">
          <div class="whatif-result-name">${s.name}</div>
          <div class="whatif-result-desc">${s.desc}</div>
          <div class="whatif-result-card">${s.card}</div>
        </div>
        <div class="whatif-result-value">₹${s.value.toLocaleString('en-IN')}</div>
      </div>
    `).join('')}
    <div class="whatif-summary">
      <span class="whatif-summary-label">Total Unlockable Value</span>
      <span class="whatif-summary-value">₹${total.toLocaleString('en-IN')}</span>
    </div>
    <div style="margin-top:12px; padding:12px; background:rgba(99,102,241,0.08); border-radius:var(--radius-sm); font-size:0.82rem; color:var(--accent-indigo)">
      💡 <strong>Tip:</strong> Use your ${scenarios[0]?.card || 'eligible card'} for this ${type} purchase to maximize benefit activation.
      ${amount > 0 ? `At ₹${amount.toLocaleString('en-IN')} spend, the benefit-to-spend ratio is <strong>${((total / amount) * 100).toFixed(0)}%</strong>.` : ''}
    </div>
  `;
  document.getElementById('whatifResults').innerHTML = html;
}


// ============================================
// HEATMAP
// ============================================
function renderHeatmap() {
  const container = document.getElementById('heatmapCalendar');
  const today = new Date();
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const endDate = new Date(today.getFullYear(), today.getMonth() + 2, 0); // Show 2 months

  // Day labels
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  let html = dayLabels.map(d => `<div class="heatmap-day-label">${d}</div>`).join('');

  // Benefit expiry counts by date
  const active = BENEFITS.filter(b => b.status === 'active');
  const expiryCounts = {};
  const expiryBenefits = {};
  active.forEach(b => {
    const key = b.expiresAt.toISOString().split('T')[0];
    expiryCounts[key] = (expiryCounts[key] || 0) + 1;
    if (!expiryBenefits[key]) expiryBenefits[key] = [];
    expiryBenefits[key].push(b);
  });

  // Fill empty cells for first week
  const firstDay = startOfMonth.getDay();
  for (let i = 0; i < firstDay; i++) {
    html += '<div class="heatmap-cell empty"></div>';
  }

  // Generate cells
  const current = new Date(startOfMonth);
  while (current <= endDate) {
    const key = current.toISOString().split('T')[0];
    const count = expiryCounts[key] || 0;
    const isToday = current.toDateString() === today.toDateString();

    let bg = 'rgba(255,255,255,0.02)';
    let textColor = 'var(--text-muted)';
    if (count === 1) { bg = 'rgba(99,102,241,0.2)'; textColor = 'var(--accent-indigo)'; }
    else if (count === 2) { bg = 'rgba(245,158,11,0.3)'; textColor = 'var(--accent-amber)'; }
    else if (count >= 3) { bg = 'rgba(239,68,68,0.5)'; textColor = 'var(--accent-red)'; }

    let tooltip = '';
    if (count > 0) {
      const items = expiryBenefits[key] || [];
      tooltip = `
        <div class="cell-tooltip">
          <div class="cell-tooltip-title">${count} benefit${count > 1 ? 's' : ''} expiring</div>
          ${items.map(b => `<div class="cell-tooltip-item">${b.emoji} ${b.name} — ₹${b.value.toLocaleString('en-IN')}</div>`).join('')}
        </div>
      `;
    }

    html += `
      <div class="heatmap-cell ${isToday ? 'today' : ''}" style="background:${bg}; color:${textColor}">
        <span class="cell-date">${current.getDate()}</span>
        ${count > 0 ? `<span class="cell-count">${count} exp</span>` : ''}
        ${tooltip}
      </div>
    `;

    current.setDate(current.getDate() + 1);
  }

  container.innerHTML = html;
}


// ============================================
// AUTOPILOT
// ============================================
function toggleAutopilot() {
  const toggle = document.getElementById('autopilotToggle');
  const label = document.getElementById('autopilotLabel');
  const badge = document.getElementById('autopilotBadge');

  autopilotActive = toggle.checked;
  label.textContent = autopilotActive ? 'Active' : 'Disabled';
  label.classList.toggle('active', autopilotActive);
  badge.classList.toggle('active', autopilotActive);

  if (autopilotActive) {
    showToast('🛡️', 'Autopilot activated! CardMax will now manage your benefits automatically.');
  } else {
    showToast('⏸️', 'Autopilot paused. You\'ll need to manage claims manually.');
  }
}

function renderAutopilotDigest() {
  const digestItems = [
    { icon: '✅', title: 'Baggage Insurance Claim Filed', desc: 'Auto-submitted with uploaded documents', value: '₹9,000' },
    { icon: '📅', title: 'Hotel Credit Reminder Set', desc: 'Calendar event created for Aug 5', value: '₹7,500' },
    { icon: '⏳', title: 'Purchase Protection Queued', desc: 'Scheduled for filing on Jul 30', value: '₹12,000' },
    { icon: '🔍', title: 'Price Drop Detected', desc: 'Samsung TV dropped ₹4,500 — claim ready', value: '₹4,500' },
  ];

  const total = '₹33,000';

  const html = digestItems.map(d => `
    <div class="digest-item">
      <span class="digest-icon">${d.icon}</span>
      <div class="digest-text">
        <div class="digest-title">${d.title}</div>
        <div class="digest-desc">${d.desc}</div>
      </div>
      <span class="digest-value">${d.value}</span>
    </div>
  `).join('') + `
    <div class="digest-total">
      <span class="digest-total-label">Net Value Managed Today</span>
      <span class="digest-total-value">${total}</span>
    </div>
  `;
  document.getElementById('digestContent').innerHTML = html;
}


// ============================================
// CLAIM MODAL
// ============================================
function openClaimModal(benefitId) {
  const benefit = BENEFITS.find(b => b.id === benefitId);
  if (!benefit) return;
  claimingBenefit = benefit;

  const card = CARDS.find(c => c.id === benefit.cardId);
  document.getElementById('modalTitle').textContent = `File Claim — ${benefit.name}`;

  const claimTypeLabels = {
    file: 'Submit Insurance Claim',
    redeem: 'Redeem Benefit',
    visit: 'Book Visit',
    enroll: 'Enroll Now',
    book: 'Make Booking',
    use: 'Use Benefit',
    auto: 'Auto-Activated',
  };

  document.getElementById('modalBody').innerHTML = `
    <div style="padding:12px;background:var(--accent-indigo-glow);border-radius:var(--radius-sm);margin-bottom:16px;display:flex;justify-content:space-between;align-items:center">
      <span style="font-size:0.85rem;color:var(--accent-indigo)">Action: <strong>${claimTypeLabels[benefit.claimType] || 'Claim'}</strong></span>
      <span style="font-size:1rem;font-weight:800;color:var(--accent-emerald)">₹${benefit.value.toLocaleString('en-IN')}</span>
    </div>

    <div class="modal-field">
      <label>Card</label>
      <input type="text" value="${card.issuer} ${card.name} •••${card.lastFour}" readonly class="pre-filled" />
    </div>

    <div class="modal-field">
      <label>Benefit Description</label>
      <input type="text" value="${benefit.description}" readonly class="pre-filled" />
    </div>

    <div class="modal-field">
      <label>Expiry Date</label>
      <input type="text" value="${formatDate(benefit.expiresAt)} (${daysUntil(benefit.expiresAt)} days left)" readonly class="pre-filled" />
    </div>

    ${benefit.claimType === 'file' ? `
      <div class="modal-field">
        <label>Supporting Documents</label>
        <div style="padding:16px;border:2px dashed var(--border-glass);border-radius:var(--radius-sm);text-align:center;color:var(--text-muted);font-size:0.82rem;cursor:pointer">
          📎 Drag & drop files or click to upload<br/>
          <span style="font-size:0.72rem">Receipt, invoice, or proof of purchase</span>
        </div>
      </div>

      <div class="modal-field">
        <label>Additional Notes</label>
        <textarea placeholder="Add any details about this claim..."></textarea>
      </div>
    ` : ''}

    <div style="padding:10px;background:rgba(16,185,129,0.08);border:1px solid rgba(16,185,129,0.2);border-radius:var(--radius-sm);font-size:0.78rem;color:var(--accent-emerald)">
      ✨ <strong>Pre-filled by CardMax:</strong> Transaction data, card info, and dates auto-populated from your records.
    </div>
  `;

  document.getElementById('claimModal').classList.add('open');
}

function closeModal() {
  document.getElementById('claimModal').classList.remove('open');
  claimingBenefit = null;
}

function submitClaim() {
  if (!claimingBenefit) return;

  // Update benefit status
  const idx = BENEFITS.findIndex(b => b.id === claimingBenefit.id);
  if (idx !== -1) {
    BENEFITS[idx].status = 'claimed';
  }

  showToast('✅', `${claimingBenefit.name} claim submitted! ₹${claimingBenefit.value.toLocaleString('en-IN')} captured.`);
  closeModal();

  // Re-render affected views
  renderDashboard();
  renderOptimizer();
  if (selectedCardId) selectCard(selectedCardId);
  setTimeout(() => animateKPIs(), 100);
}


// ============================================
// TOAST NOTIFICATIONS
// ============================================
function showToast(icon, text) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span class="toast-icon">${icon}</span><span class="toast-text">${text}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 4000);
}


// ============================================
// KEYBOARD SHORTCUTS
// ============================================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    document.getElementById('notifPanel').classList.remove('open');
  }
});
