// Obtener el formulario usando getElementById
const form = document.getElementById('myForm');

// Usar querySelector para seleccionar el botón de envío (aunque no es necesario, pero para cumplir con el requisito)
const submitButton = document.querySelector('button[type="submit"]');

// Agregar evento de envío al formulario
form.addEventListener('submit', function(event) {
    // Evitar el comportamiento por defecto
    event.preventDefault();
    
    // Mostrar mensaje de alerta
    alert("Los datos fueron enviados correctamente");
});