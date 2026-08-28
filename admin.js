const ADMIN_EMAIL = "aevloid@gmail.com";
const ADMIN_PASSWORD = "aevlo#324V";
const ORDERS_KEY = "aevlo_orders";

const login = document.getElementById("login");
const dash = document.getElementById("dash");
const orders = document.getElementById("orders");
const total = document.getElementById("total");
const pending = document.getElementById("pending");
const paid = document.getElementById("paid");

function getOrders() {
  try { return JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]"); }
  catch { return []; }
}
function saveOrders(list) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(list));
}
function escapeHtml(v) {
  return String(v ?? "").replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
}

document.getElementById("loginBtn").onclick = () => {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    sessionStorage.setItem("aevloAdminLoggedIn", "1");
    showDashboard();
  } else {
    document.getElementById("err").textContent = "Login gagal. Periksa email/password.";
  }
};

document.getElementById("logout").onclick = () => {
  sessionStorage.removeItem("aevloAdminLoggedIn");
  login.classList.remove("hidden");
  dash.classList.add("hidden");
};

function showDashboard() {
  login.classList.add("hidden");
  dash.classList.remove("hidden");
  loadOrders();
}

function loadOrders() {
  const list = getOrders().sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
  total.textContent = list.length;
  pending.textContent = list.filter(x => x.status === "PENDING").length;
  paid.textContent = list.filter(x => x.status === "PAID").length;

  if (!list.length) {
    orders.innerHTML = '<div class="order"><p>Belum ada order masuk.</p></div>';
    return;
  }

  orders.innerHTML = list.map(o => `
    <div class="order">
      <h3>${escapeHtml(o.id)} <span class="badge">${escapeHtml(o.status)}</span></h3>
      <p>
        <b>${escapeHtml(o.game)}</b> · ${escapeHtml(o.packageName)}<br>
        ID: ${escapeHtml(o.playerId)}${o.zoneId ? " · Zone: " + escapeHtml(o.zoneId) : ""}<br>
        Total: Rp ${Number(o.price).toLocaleString("id-ID")}<br>
        WA: ${escapeHtml(o.customerPhone || "-")}
      </p>
      ${o.status === "PENDING" ? `<button onclick="confirmPayment('${o.id}')">✓ Konfirmasi Pembayaran</button>` : ""}
      ${o.status === "PAID" ? `<span class="badge">✓ Sudah dikonfirmasi</span>` : ""}
    </div>
  `).join("");
}

window.confirmPayment = (id) => {
  if (!confirm("Pastikan pembayaran sudah masuk sebelum konfirmasi.")) return;
  const list = getOrders();
  const item = list.find(o => o.id === id);
  if (!item) return;
  item.status = "PAID";
  item.confirmedAt = new Date().toISOString();
  saveOrders(list);
  loadOrders();
};

window.addEventListener("storage", e => {
  if (e.key === ORDERS_KEY && sessionStorage.getItem("aevloAdminLoggedIn") === "1") loadOrders();
});

if (sessionStorage.getItem("aevloAdminLoggedIn") === "1") showDashboard();
