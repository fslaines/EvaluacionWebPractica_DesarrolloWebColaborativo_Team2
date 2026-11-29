const productos = ["Laptop", "Smartphone", "Audífonos Bluetooth"];
const precios = [450.00, 280.00, 60.00];

alert("¡Bienvenido a TecnoShop! Simulador interactivo de cotizaciones.");

const regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
let cliente = prompt("Por favor, ingresa tu nombre:");

while(!cliente || cliente.trim() === "" || !regexNombre.test(cliente.trim())) {
    cliente = prompt("Nombre inválido. Por favor ingresa solo letras (sin numeros ni simbolos):");
}
cliente = cliente.trim();

let deseaCotizar = confirm("Hola " + cliente + ", ¿deseas iniciar una cotización?");

if(!deseaCotizar) {
    alert("Gracias por visitar TecnoShop, " + cliente + ". ¡Vuelve pronto!");
}

let numeroCotizacion = 0;

while(deseaCotizar) {
	numeroCotizacion ++;
	let menuTexto = "Selecciona el número del producto que deseas cotizar:\n";
	for(let i=0; i < productos.length; i++){
		menuTexto += (i + 1) + ". " + productos[i] + "- $" + precios[i].toFixed(2) + "\n";
	}
	
	let opcion = Number(prompt(menuTexto));
	
	while(opcion !== 1 && opcion !== 2 && opcion !== 3){
		opcion = Number(prompt("Opción inválida. Por favor ingresa 1, 2, 3:\n\n" + menuTexto));
	}
	
	let productoElegido = productos[opcion - 1];
	let precioUnitario = precios[opcion -1];
	let cantidad = Number(prompt("Has elegido: " + productoElegido + " ($" + precioUnitario.toFixed(2) + " c/u). \nIngresa la cantidad de unidades:"));
	
	while (isNaN(cantidad) || !Number.isInteger(cantidad) || cantidad <= 0){
		cantidad = Number(prompt("Cantidad inválida. Ingresa un número entero mayor a 0 para " + productoElegido + ":"));
	}
	
	let subtotal = precioUnitario * cantidad;
	let porcentajeDescuento = 0;
	
	if (cantidad >= 6) {
        porcentajeDescuento = 15;
    } else if (cantidad >= 3) {
        porcentajeDescuento = 10;
    } else {
        porcentajeDescuento = 0;
    }
	
	let montoDescuento = subtotal * (porcentajeDescuento / 100);
	let totalPagar = subtotal - montoDescuento;
	
	let resumen = "=== RESUMEN DE COTIZACIÓN #" + numeroCotizacion + " ===\n" +
                  "Cliente: " + cliente + "\n" +
                  "Producto: " + productoElegido + "\n" +
                  "Precio unitario: $" + precioUnitario.toFixed(2) + "\n" +
                  "Cantidad: " + cantidad + " unidad(es)\n" +
                  "Subtotal: $" + subtotal.toFixed(2) + "\n" +
                  "Descuento (" + porcentajeDescuento + "%): -$" + montoDescuento.toFixed(2) + "\n" +
                  "TOTAL A PAGAR: $" + totalPagar.toFixed(2);
	alert(resumen);
	
	console.log("-----------------------------------------");
    console.log("COTIZACIÓN #" + numeroCotizacion + " - TECNOSHOP");
    console.log("Cliente: " + cliente);
    console.log("Ítem seleccionado: " + productoElegido);
    console.log("Precio unitario: $" + precioUnitario.toFixed(2));
    console.log("Cantidad: " + cantidad);
    console.log("Subtotal: $" + subtotal.toFixed(2));
    console.log("Descuento aplicado (" + porcentajeDescuento + "%): $" + montoDescuento.toFixed(2));
    console.log("Total final: $" + totalPagar.toFixed(2));
    console.log("-----------------------------------------");
	
	deseaCotizar = confirm(cliente + ", ¿deseas realizar otra cotización?");
	
	if(!deseaCotizar){
		alert("¡Gracias por cotizar en TechnoShop, " + cliente + "! Revisa la consola (F12) para ver tu historial detallado.");
	}
}


	
