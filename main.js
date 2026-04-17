// ═══════════ DATA ═══════════
const historialData = [
    { type: 'visita', detail: 'Mesa Blackjack #04 — Sala VIP', date: '12/03/2026', pts: '+150', icon: 'fa-door-open' },
    { type: 'reserva', detail: 'Reserva Restaurante & Bar', date: '11/03/2026', pts: '+45', icon: 'fa-utensils' },
    { type: 'interaccion', detail: 'Consulta sobre puntos Gold', date: '10/03/2026', pts: '+10', icon: 'fa-comment-dots' },
    { type: 'visita', detail: 'Slots Sala A — Diamond Slots', date: '08/03/2026', pts: '+210', icon: 'fa-dice' },
    { type: 'reserva', detail: 'Reserva Mesa Poker #12', date: '05/03/2026', pts: '+80', icon: 'fa-calendar-check' },
    { type: 'visita', detail: 'Ruleta Luxe — Mesa Principal', date: '01/03/2026', pts: '+175', icon: 'fa-door-open' },
    { type: 'interaccion', detail: 'Reclamo resuelto — Bebidas', date: '28/02/2026', pts: '+5', icon: 'fa-comment-dots' },
];

const complaintsData = [
    { id: 'QC-00142', type: 'Queja', desc: 'Demora excesiva en el servicio de bar durante hora pico.', date: '12/03/2026', status: 'En revisión' },
    { id: 'QC-00098', type: 'Consulta', desc: '¿Cómo acumulo puntos Gold más rápido?', date: '05/03/2026', status: 'Respondida' },
];

// ═══════════ RENDER HISTORY ═══════════
function renderHistory(filter = 'all') {
    const container = document.getElementById('history-list');
    const filtered = filter === 'all' ? historialData : historialData.filter(h => h.type === filter);
    container.innerHTML = filtered.map(h => `
        <div class="history-item">
            <div style="display:flex;align-items:center;gap:14px;">
                <div style="width:36px;height:36px;border-radius:10px;background:rgba(212,168,67,0.08);display:grid;place-items:center;color:var(--gold);font-size:14px;">
                    <i class="fas ${h.icon}"></i>
                </div>
                <div>
                    <div class="detail-text">${h.detail}</div>
                    <div class="detail-meta">${h.date} · ${h.type.charAt(0).toUpperCase() + h.type.slice(1)}</div>
                </div>
            </div>
            <div class="detail-pts">${h.pts} PTS</div>
        </div>
    `).join('');
}

function filterHistory(type, btn) {
    document.querySelectorAll('.history-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    renderHistory(type);
}

// ═══════════ RENDER COMPLAINTS ═══════════
function renderComplaints() {
    const container = document.getElementById('complaint-list');
    container.innerHTML = complaintsData.map(c => `
        <div class="complaint-item">
            <div class="c-type">${c.type} · ${c.id}</div>
            <div class="c-desc">${c.desc}</div>
            <div class="c-meta">${c.date} · ${c.status}</div>
        </div>
    `).join('');
}

function submitComplaint() {
    const type = document.getElementById('complaint-type');
    const desc = document.getElementById('complaint-desc');
    if (!desc.value.trim()) { showToast('Escribe una descripción', 'error'); return; }
    const id = 'QC-' + String(Math.floor(Math.random() * 90000) + 10000).slice(0, 5);
    const today = new Date();
    const dateStr = `${String(today.getDate()).padStart(2,'0')}/${String(today.getMonth()+1).padStart(2,'0')}/${today.getFullYear()}`;
    complaintsData.unshift({
        id, type: type.options[type.selectedIndex].text, desc: desc.value.trim(), date: dateStr, status: 'Enviada'
    });
    renderComplaints();
    desc.value = '';
    showToast(`Registro ${id} enviado correctamente`, 'success');
}

// ═══════════ MODALS ═══════════
function openModal(type) {
    closeAllModals();
    document.getElementById('modal-' + type).classList.add('open');
    document.body.style.overflow = 'hidden';
}
function closeAllModals() {
    document.querySelectorAll('.modal-overlay').forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
}
function switchModal(type) { openModal(type); }

// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', e => { if (e.target === overlay) closeAllModals(); });
});

// ═══════════ LOGIN ═══════════
function handleLogin() {
    const dni = document.getElementById('login-dni').value.trim();
    const pass = document.getElementById('login-pass').value;
    if (!dni || !pass) { showToast('Completa todos los campos', 'error'); return; }
    if (dni.length < 8) { showToast('El DNI debe tener al menos 8 dígitos', 'error'); return; }
    showToast(`Bienvenido de vuelta — Sesión iniciada`, 'success');
    closeAllModals();
}

// ═══════════ REGISTER ═══════════
function handleRegister() {
    const nombres = document.getElementById('reg-nombres').value.trim();
    const apellidos = document.getElementById('reg-apellidos').value.trim();
    const dni = document.getElementById('reg-dni').value.trim();
    const telf = document.getElementById('reg-telf').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const fecha = document.getElementById('reg-fecha').value;
    const user = document.getElementById('reg-user').value.trim();
    const pass = document.getElementById('reg-pass').value;

    // Reset errors
    document.querySelectorAll('.error-msg').forEach(e => e.style.display = 'none');

    if (!nombres || !apellidos || !dni || !telf || !email || !fecha || !user || !pass) {
        showToast('Completa todos los campos obligatorios', 'error');
        return;
    }

    // DNI validation
    if (!/^\d{8}$/.test(dni)) {
        document.getElementById('err-dni').style.display = 'block';
        return;
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById('err-email').style.display = 'block';
        return;
    }

    // Age validation (18+)
    const birth = new Date(fecha);
    const today = new Date();
    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;

    if (age < 18) {
        document.getElementById('err-age').style.display = 'block';
        showToast('Registro denegado — Solo mayores de 18 años', 'error');
        return;
    }

    showToast(`¡Registro exitoso! Bienvenido, ${nombres}`, 'success');
    closeAllModals();
}

// ═══════════ TOAST ═══════════
function showToast(message, type = 'info') {
    const container = document.getElementById('toasts');
    const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle' };
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<i class="fas ${icons[type]}"></i> ${message}`;
    container.appendChild(toast);
    setTimeout(() => { toast.remove(); }, 3200);
}

// ═══════════ INIT ═══════════
document.addEventListener('DOMContentLoaded', () => {
    renderHistory();
    renderComplaints();
});
