const productos = ["Laptop", "Smartphone", "Audífonos Bluetooth"];
const precios = [450.00, 280.00, 60.00];

alert("¡Bienvenido a TecnoShop! Simulador interactivo de cotizaciones.");

let cliente = prompt("Por favor, ingresa tu nombre:");

while(!cliente || cliente.trim() === "") {
    cliente = prompt("El nombre es obligatorio. Por favor, ingresa tu nombre:");
}
cliente = cliente.trim();

let deseaCotizar = confirm("Hola " + cliente + ", ¿deseas iniciar una cotización?");

if(!deseaCotizar) {
    alert("Gracias por visitar TecnoShop, " + cliente + ". ¡Vuelve pronto!");
}


while(deseaCotizar) {
	let menuTexto = "Selecciona el número del producto que deseas cotizar:\n";
	for(let i=0; i < productos.length; i++){
		menuTexto += (i + 1) + ". " + productos[i] + "- $" + precios[i].toFixed(2) + "/n";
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
	
	console.log("Selección validada -> Producto: " + productoElegido + " | Cantidad: " + cantidad);
	
	deseaCotizar = confirm(cliente + ", ¿deseas realizar otra cotización?");
	
	
}


	
