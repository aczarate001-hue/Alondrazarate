// 🌸 KBeauty App — Lógica del pedido de productos de skincare y maquillaje.
// Lee el formulario, calcula el total (producto * cantidad + extras + envío)
// y muestra un resumen adorable para el cliente. Incluye toques pastel y mensajes suaves.

/** 💰 Formatea a moneda MXN */
function toMXN(num) {
  return Number(num || 0).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' });
}

/** 🧴 Obtiene precio desde data-precio (en selects o checks) */
function getPrecioFromDataset(el) {
  const raw = el?.dataset?.precio;
  return raw ? Number(raw) : 0;
}

document.addEventListener('DOMContentLoaded', () => {
  // 🌷 Referencias principales del formulario
  const form = document.getElementById('formPedido');
  const outNombre = document.getElementById('outNombre');
  const outLista = document.getElementById('outLista');
  const outTotal = document.getElementById('outTotal');
  const btnConfirmar = document.getElementById('btnConfirmar');
  const confirmNombre = document.getElementById('confirmNombre');

  // 💕 Aviso tipo “toast” para UX agradable
  const toastBtn = document.getElementById('btnToast');
  const toastEl = document.getElementById('toastAviso');
  const toast = bootstrap.Toast.getOrCreateInstance(toastEl);
  toastBtn.addEventListener('click', () => toast.show());

  // 🧴 Evento principal del formulario (hacer pedido)
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita recargar la página

    // 1️⃣ Leemos los campos base
    const nombre = document.getElementById('nombreCliente').value.trim();
    const selProducto = document.getElementById('selProducto');
    const selTono = document.getElementById('selTono');
    const selTipoPiel = document.getElementById('selTipoPiel');
    const cantidad = Number(document.getElementById('inpCantidad').value || 0);

    // Validación mínima
    if (!nombre || !selProducto.value || !selTono.value || !selTipoPiel.value || cantidad < 1) {
      alert('Por favor, completa tu nombre, producto, tono, tipo de piel y cantidad (mínimo 1).');
      return;
    }

    // 2️⃣ Precio base del producto
    const optProducto = selProducto.options[selProducto.selectedIndex];
    const precioProducto = getPrecioFromDataset(optProducto);
    let total = precioProducto * cantidad;

    // 3️⃣ Extras (como regalo o envoltura especial)
    const chkRegalo = document.getElementById('chkRegalo');
    const chkMiniMuestras = document.getElementById('chkMiniMuestras');

    const extrasSeleccionados = [];
    if (chkRegalo.checked) {
      total += getPrecioFromDataset(chkRegalo) * cantidad;
      extrasSeleccionados.push('Envoltura tipo regalo 🎁');
    }
    if (chkMiniMuestras.checked) {
      total += getPrecioFromDataset(chkMiniMuestras) * cantidad;
      extrasSeleccionados.push('Mini muestras de skincare 💧');
    }

    // 4️⃣ Envío e instrucciones
    const selEnvio = document.getElementById('selEnvio');
    const optEnvio = selEnvio.options[selEnvio.selectedIndex];
    const costoEnvio = getPrecioFromDataset(optEnvio);
    total += costoEnvio;

    const txtInstr = document.getElementById('txtInstrucciones').value.trim();

    // 5️⃣ Mostramos resumen “aesthetic”
    outNombre.textContent = nombre;
    outLista.innerHTML = `
      <li><strong>Producto:</strong> ${selProducto.value} — ${toMXN(precioProducto)} c/u × ${cantidad}</li>
      <li><strong>Tono:</strong> ${selTono.value}</li>
      <li><strong>Tipo de piel:</strong> ${selTipoPiel.value}</li>
      <li><strong>Extras:</strong> ${extrasSeleccionados.length ? extrasSeleccionados.join(', ') : 'Ninguno'}</li>
      <li><strong>Envío:</strong> ${selEnvio.value} — ${toMXN(costoEnvio)}</li>
      ${txtInstr ? `<li><strong>Notas:</strong> ${txtInstr}</li>` : ''}
    `;
    outTotal.textContent = toMXN(total);

    // ✨ Activamos botón de confirmar
    btnConfirmar.disabled = false;
    confirmNombre.textContent = nombre;
  });

  // 🔄 Reset: limpia también el resumen
  form.addEventListener('reset', () => {
    setTimeout(() => {
      outNombre.textContent = '—';
      outLista.innerHTML = '<li class="text-muted">Aún no has generado tu pedido 💗</li>';
      outTotal.textContent = '$0';
      btnConfirmar.disabled = true;
    }, 0);
  });
});

// ===================== /app.js ======================
// ================== 🌸 Actividades DOM (Banner, Testimonios, Contacto) ==================
document.addEventListener('DOMContentLoaded', () => {
  // 💄 Banner promocional
  const banner = document.getElementById('banner');
  const btnPromo = document.getElementById('btnPromo');

  // Al hacer clic, cambio el color del banner a uno más “rosy glow”
  btnPromo?.addEventListener('click', () => {
    banner.classList.remove('bg-dark', 'bg-primary', 'bg-success', 'bg-info', 'bg-danger', 'bg-warning');
    banner.classList.add('bg-pink', 'bg-opacity-25');
    banner.classList.remove('text-white');
    banner.classList.add('text-dark');
  });

  // 🌟 Testimonios de clientas
  const vipItems = document.getElementsByClassName('testimonio-vip');
  for (const item of vipItems) {
    item.classList.add('text-pink'); // tono rosado elegante
  }

  // 💬 Todos los párrafos con un toque rosado (como blush)
  const allParagraphs = document.getElementsByTagName('p');
  for (const p of allParagraphs) {
    p.classList.add('text-rose-600');
  }

  // 💌 Formulario de contacto
  const firstTextInput = document.querySelector('#formContacto input[type="text"]');
  firstTextInput?.classList.add('bg-pink', 'bg-opacity-10');

  const contactoButtons = document.querySelectorAll('#formContacto button');
  contactoButtons.forEach(btn => {
    btn.classList.remove('btn-primary', 'btn-outline-secondary');
    btn.classList.add('btn-pink');
  });

  const nombreInputs = document.getElementsByName('nombre');
  if (nombreInputs.length > 0) {
    const nombreInput = nombreInputs[0];
    nombreInput.classList.add('text-pink');
    const label = document.querySelector('label[for="cNombre"]');
    label?.classList.add('text-pink');
  }
});
