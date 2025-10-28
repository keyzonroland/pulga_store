// Script para mostrar fecha y hora actual en el contenedor con id fecha-hora
function mostrarFechaHora() {
    const contenedor = document.getElementById('fecha-hora');
    if (contenedor) {
        const ahora = new Date();
        const opciones = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
        contenedor.textContent = ahora.toLocaleString('es-ES', opciones);
    }
}

// Actualizar cada segundo
setInterval(mostrarFechaHora, 1000);
window.onload = mostrarFechaHora;

// Función para validar el formulario
function validar() {
    // Obtener los elementos del formulario
    const nombre = document.getElementById('nombre').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();
    const mensajeError = document.getElementById('mensajeError');

    // Limpiar mensajes de error previos
    mensajeError.style.display = 'none';
    mensajeError.innerHTML = '';

    // Array para almacenar los mensajes de error
    let errores = [];

    // Validar cada campo
    if (!nombre) {
        errores.push('El nombre de usuario es requerido');
    }

    if (!correo) {
        errores.push('El correo electrónico es requerido');
    }

    if (!mensaje) {
        errores.push('El mensaje es requerido');
    }

    // Si hay errores, mostrarlos y prevenir el envío del formulario
    if (errores.length > 0) {
        mensajeError.innerHTML = errores.join('<br>');
        mensajeError.style.display = 'block';
        return false;
    }

    // Si no hay errores, permitir el envío del formulario
    return true;
}
