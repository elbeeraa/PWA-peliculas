if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./service-worker.js").catch((error) => {
    console.error("No se ha podido registrar el service worker.", error);
  });
}

function actualizarConexion() {
    document.getElementById("texto-estado").textContent = navigator.onLine
    ? "ONLINE"
    : "OFFLINE";

    document.getElementById("color-estado").style.backgroundColor = navigator.onLine
    ? "green"
    : "red";
}

actualizarConexion();

window.addEventListener("online", actualizarConexion);
window.addEventListener("offline", actualizarConexion);