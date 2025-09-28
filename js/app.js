const API = "https://restaurante-backend-31x7.onrender.com";
let userId = null;

function toggleForm() {
  document.getElementById("loginCard").classList.toggle("hidden");
  document.getElementById("registerCard").classList.toggle("hidden");
}

async function register() {
  const nombre = document.getElementById("regName").value;
  const email = document.getElementById("regEmail").value;
  const password = document.getElementById("regPass").value;

  const res = await fetch(`${API}/clientes/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre, email, password })
  });

  if (res.ok) {
    Swal.fire({
      text: "Usuario registrado con éxito 🎉",
      icon: "success"
    });
    toggleForm();
  } else {
    const error = await res.json();
    Swal.fire({
      text: error.error || "Oops... Algo ha salido mal, intenta de nuevo.",
      icon: "error"
    });
  }
}

async function login() {
  const email = document.getElementById("logEmail").value;
  const password = document.getElementById("logPass").value;

  const res = await fetch(`${API}/clientes/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (res.ok) {
    // Guardar datos de sesión
    userId = data.user.id;
    localStorage.setItem("userId", userId);
    localStorage.setItem("userName", data.user.nombre);
    localStorage.setItem("token", data.token);

    Swal.fire({
      text: "Bienvenido " + data.user.nombre + " 🎉",
      icon: "success"
    }).then(() => {
      window.location.href = "dashboard.html"; // redirige a página interna
    });
  } else {
    Swal.fire({
      text: data.error || "Credenciales inválidas",
      icon: "error"
    });
  }
}
