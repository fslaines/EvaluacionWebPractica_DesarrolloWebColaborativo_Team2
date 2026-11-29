const productos = ["Laptop", "Smartphone", "Audífonos Bluetooth"];
const precios = [450.00, 280.00, 60.00];

alert("¡Bienvenido a TecnoShop! Simulador interactivo de cotizaciones.");

let cliente = prompt("Por favor, ingresa tu nombre:");

while (!cliente || cliente.trim() === "") {
    cliente = prompt("El nombre es obligatorio. Por favor, ingresa tu nombre:");
}
cliente = cliente.trim();

let deseaCotizar = confirm("Hola " + cliente + ", ¿deseas iniciar una cotización?");

if (!deseaCotizar) {
    alert("Gracias por visitar TecnoShop, " + cliente + ". ¡Vuelve pronto!");
}

while (deseaCotizar) {
    console.log("Sesión de cotización iniciada para: " + cliente);


	deseaCotizar = confirm(cliente + ", ¿deseas realizar otra cotización?");
}