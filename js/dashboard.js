const API = "https://restaurante-backend-31x7.onrender.com";
const userId = localStorage.getItem("userId");

const userIdtest = localStorage.getItem("userId");
console.log("userId almacenado:", userIdtest);

if (!userId) {
  Swal.fire({ text: "No has iniciado sesión", icon: "error" })
    .then(() => window.location.href = "index.html");
}

// 📝 Cargar órdenes
async function loadOrders() {
  const res = await fetch(`${API}/ordenes/${userId}`);
  const orders = await res.json();

  const orderList = document.getElementById("orderList");
  orderList.innerHTML = "";

  if (orders.length === 0) {
    orderList.innerHTML = `
      <tr>
        <td colspan="5" style="text-align:center; color:#666;">
          No tienes órdenes aún. ¡Crea la primera!
        </td>
      </tr>
    `;
    return;
  }

  orders.forEach((order, index) => {
    const tr = document.createElement("tr");

    // Estado legible
    let estadoTexto = "";
    if (order.estado === "pending") estadoTexto = "Pendiente";
    else if (order.estado === "preparing") estadoTexto = "Preparando";
    else if (order.estado === "delivered") estadoTexto = "Entregada";

    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${order.plato_nombre}</td>
      <td>${order.notas || "-"}</td>
      <td>
        <span class="status ${order.estado}">
          ${estadoTexto}
        </span>
      </td>
      <td>
        <button class="btn-icon" ${order.estado === "delivered" ? "disabled" : ""}
          onclick="advanceOrder(${order.id})"> Avanzar </button>
      </td>
    `;
    orderList.appendChild(tr);
  });
}

// 🆕 Crear una orden nueva
async function createOrder() {
  const plato = document.getElementById("platoNombre").value.trim();
  const notas = document.getElementById("platoNotas").value.trim();

  if (!plato) {
    return Swal.fire({ text: "El nombre del plato es obligatorio", icon: "warning" });
  }

  const res = await fetch(`${API}/ordenes`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      cliente_id: userId,
      plato_nombre: plato,
      notas: notas
    })
  });

  if (res.ok) {
    Swal.fire({ text: "Orden creada 🍽️", icon: "success" });
    document.getElementById("platoNombre").value = "";
    document.getElementById("platoNotas").value = "";
    loadOrders();
  } else {
    const error = await res.json();
    Swal.fire({ text: error.error || "Error al crear la orden", icon: "error" });
  }
}

// 🔄 Avanzar estado de la orden
async function advanceOrder(orderId) {
  const res = await fetch(`${API}/ordenes/${orderId}/status`, {
    method: "PUT"
  });

  if (res.ok) {
    Swal.fire({ text: "Orden actualizada ✅", icon: "success" });
    loadOrders();
  } else {
    const error = await res.json();
    Swal.fire({ text: error.error || "Error al avanzar la orden", icon: "error" });
  }
}

// Inicializar
loadOrders();
