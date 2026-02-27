// ─── Helpers ───────────────────────────────────────────────────────────────

function annuity(P, months, annualRate) {
  const r = annualRate / 100 / 12;
  if (r === 0) return P / months;
  return P * r * Math.pow(1 + r, months) / (Math.pow(1 + r, months) - 1);
}

function money(n, sym) {
  sym = sym || '₼';
  return n.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).replace(/\./g, ' ') + ' ' + sym;
}

function intMoney(n, sym) {
  sym = sym || '₼';
  return Math.round(n).toLocaleString('de-DE').replace(/\./g, ' ') + ' ' + sym;
}

function fillRange(id) {
  const el = document.getElementById(id);
  const pct = (+el.value - +el.min) / (+el.max - +el.min) * 100;
  el.style.background = `linear-gradient(to right, #2563eb ${pct}%, #e0e0e0 ${pct}%)`;
}

// ─── Active styles for toggle buttons ──────────────────────────────────────

const TOG_ACTIVE   = ['bg-gray-900', 'text-white', 'border-gray-900'];
const TOG_INACTIVE = ['bg-white', 'text-gray-500', 'border-gray-200'];

function activateTog(btn) {
  btn.classList.add(...TOG_ACTIVE);
  btn.classList.remove(...TOG_INACTIVE);
}

function deactivateTog(btn) {
  btn.classList.remove(...TOG_ACTIVE);
  btn.classList.add(...TOG_INACTIVE);
}

const PILL_ACTIVE   = ['border-2', 'border-blue-600', 'text-blue-600', 'shadow-[0_0_0_2px_#2563eb]'];
const PILL_INACTIVE = ['border', 'border-gray-200', 'text-gray-500'];

function activatePill(btn) {
  btn.classList.add(...PILL_ACTIVE);
  btn.classList.remove(...PILL_INACTIVE);
}

function deactivatePill(btn) {
  btn.classList.remove(...PILL_ACTIVE);
  btn.classList.add(...PILL_INACTIVE);
}

// ─── Tab Switching ──────────────────────────────────────────────────────────

function switchTab(name, btn) {
  document.querySelectorAll('.tab').forEach(t => {
    t.classList.remove('bg-gray-900', 'text-white');
    t.classList.add('text-gray-500');
  });
  btn.classList.add('bg-gray-900', 'text-white');
  btn.classList.remove('text-gray-500');

  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.getElementById('panel-' + name).classList.add('active');
}

// ─── KREDIT ────────────────────────────────────────────────────────────────

function calcKredit() {
  const P = +document.getElementById('k-amt').value;
  const months = +document.getElementById('k-term').value;
  const rate = +document.getElementById('k-rate').value;

  document.getElementById('k-amtLbl').textContent = intMoney(P);
  document.getElementById('k-termLbl').textContent = months + ' ay';
  document.getElementById('k-rateLbl').textContent = rate.toFixed(1) + ' %';

  const m = annuity(P, months, rate);
  const total = m * months;

  document.getElementById('k-monthly').textContent = money(m);
  document.getElementById('k-total').textContent = money(total);
  document.getElementById('k-interest').textContent = money(total - P);

  fillRange('k-amt');
  fillRange('k-term');
  fillRange('k-rate');
}

// ─── DEPOZIT ───────────────────────────────────────────────────────────────

let depPeriod = 'month';
let depCurrency = 'AZN';
let depTerm = 3;

const depRates = {
  AZN: { 3: 8, 6: 9, 12: 10, 18: 10.5, 24: 11, 36: 11.5 },
  USD: { 3: 2, 6: 2.5, 12: 3, 18: 3.2, 24: 3.5, 36: 3.8 }
};

function setDepPeriod(p) {
  depPeriod = p;
  const mBtn = document.getElementById('d-month-btn');
  const yBtn = document.getElementById('d-year-btn');
  p === 'month' ? activateTog(mBtn) : deactivateTog(mBtn);
  p === 'year'  ? activateTog(yBtn) : deactivateTog(yBtn);
  calcDepozit();
}

function setDepCurrency(c) {
  depCurrency = c;
  const aBtn = document.getElementById('d-azn-btn');
  const uBtn = document.getElementById('d-usd-btn');
  c === 'AZN' ? activateTog(aBtn) : deactivateTog(aBtn);
  c === 'USD' ? activateTog(uBtn) : deactivateTog(uBtn);
  calcDepozit();
}

function setDepTerm(t, btn) {
  depTerm = t;
  document.querySelectorAll('#d-term-pills .pill').forEach(b => deactivatePill(b));
  activatePill(btn);
  calcDepozit();
}

function calcDepozit() {
  const sym = depCurrency === 'AZN' ? '₼' : '$';
  const P = +document.getElementById('d-amt').value;
  const annualRate = depRates[depCurrency][depTerm] || 8;

  document.getElementById('d-amtLbl').textContent = Math.round(P).toLocaleString('az-AZ') + ' ' + sym;
  document.getElementById('d-minLbl').textContent = '300 ' + sym;
  document.getElementById('d-maxLbl').textContent = '3000000 ' + sym;
  document.getElementById('d-rate').textContent = annualRate + ' %';

  const monthlyInt = P * annualRate / 100 / 12;
  const totalInt = depPeriod === 'month'
    ? monthlyInt * depTerm
    : P * annualRate / 100 * depTerm / 12;

  document.getElementById('d-total').textContent = money(totalInt, sym);
  document.getElementById('d-monthly').textContent = money(monthlyInt, sym);

  fillRange('d-amt');
}

// ─── AVTO ──────────────────────────────────────────────────────────────────

let avtoType = 'elektrik';
const avtoRates = { elektrik: 14, hibrid: 16, diger: 18 };

function setAvtoType(t) {
  avtoType = t;
  const eBtn = document.getElementById('avto-e-btn');
  const hBtn = document.getElementById('avto-h-btn');
  const dBtn = document.getElementById('avto-d-btn');
  [eBtn, hBtn, dBtn].forEach(b => deactivateTog(b));
  t === 'elektrik' ? activateTog(eBtn) : null;
  t === 'hibrid'   ? activateTog(hBtn) : null;
  t === 'diger'    ? activateTog(dBtn) : null;
  calcAvto();
}

function calcAvto() {
  const price = +document.getElementById('a-price').value;
  const downPct = +document.getElementById('a-down').value;
  const months = +document.getElementById('a-term').value;
  const rate = avtoRates[avtoType];

  document.getElementById('a-priceLbl').textContent = intMoney(price);
  document.getElementById('a-downLbl').textContent = downPct + ' %';
  document.getElementById('a-termLbl').textContent = months + ' ay';
  document.getElementById('a-rate').textContent = rate + ' %';

  const loan = price * (1 - downPct / 100);
  const m = annuity(loan, months, rate);
  const total = m * months;
  const commission = Math.max(20, loan * 0.005);

  document.getElementById('a-monthly').textContent = money(m);
  document.getElementById('a-loan').textContent = intMoney(loan);
  document.getElementById('a-commission').textContent = money(commission);
  document.getElementById('a-total').textContent = money(total + commission);

  fillRange('a-price');
  fillRange('a-down');
  fillRange('a-term');
}

// ─── İPOTEKA ───────────────────────────────────────────────────────────────

let ipotekaRate = 4;

function setIpotekaRate(r, btn) {
  ipotekaRate = r;
  document.querySelectorAll('#i-rate-pills .pill').forEach(b => deactivatePill(b));
  activatePill(btn);
  calcIpoteka();
}

function calcIpoteka() {
  const P = +document.getElementById('i-amt').value;
  const years = +document.getElementById('i-term').value;
  const months = years * 12;

  document.getElementById('i-amtLbl').textContent = intMoney(P);
  document.getElementById('i-termLbl').textContent = years + ' il';
  document.getElementById('i-rateDisplay').textContent = ipotekaRate + ' %';
  document.getElementById('i-loan').textContent = intMoney(P);
  document.getElementById('i-monthly').textContent = money(annuity(P, months, ipotekaRate));

  fillRange('i-amt');
  fillRange('i-term');
}

// ─── Init ───────────────────────────────────────────────────────────────────

// Set initial active states for toggles
activateTog(document.getElementById('d-month-btn'));
activateTog(document.getElementById('d-azn-btn'));
activateTog(document.getElementById('avto-e-btn'));

calcKredit();
calcDepozit();
calcAvto();
calcIpoteka();
