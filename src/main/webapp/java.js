let saldo = 0;
let divisa = "€";
const ratio = 1.16; // 1 € = 1.16 $


/**
 * Funcion para que el saldo de pantalla se actualice.
 */
function actualizarSaldo() {
  document.getElementById("saldo").innerText = saldo.toFixed(2) + " " + divisa;
}

/**
 * Funcion que nos permite realizar ingreso en la web.
 */
function ingresar() {
  const cantidad = parseFloat(document.getElementById("ingreso").value);

  if (isNaN(cantidad) || cantidad <= 0) {
    alert("Introduzca la cantidad a ingresar");
    return;
  }

  saldo += cantidad;
  actualizarSaldo();
}

/**
 * Funcion que nos permite realizar la retirada del dinero.
 */
function retirar() {
  const cantidad = parseFloat(document.getElementById("retiro").value);

  if (isNaN(cantidad) || cantidad <= 0) {
    alert("Introduzca la cantidad a retirar");
    return;
  }

  if (cantidad > saldo) {
    alert("No puedes retirar más de lo que tienes");
    return;
  }

  saldo -= cantidad;
  actualizarSaldo();
}

/**
 * Funcion que nos permite ver el resultado de nuestro dinero invertido.
 */
function invertir() {
  const cantidad = parseFloat(document.getElementById("inversion").value);
  const salida = document.getElementById("resultadoInversion");

  if (isNaN(cantidad) || cantidad <= 0) {
    alert("Introduce una cantidad válida");
    return;
  }

  if (cantidad > saldo) {
    alert("No puedes invertir más que tu saldo");
    return;
  }

  salida.textContent = ""; 

  let interes = 0;

  if (cantidad < 1000) interes = 1;
  else if (cantidad <= 5000) interes = 2.5;

  let total = cantidad;
  let texto = `Invirtiendo ${cantidad.toFixed(2)} ${divisa} al ${interes}% mensual:\n`;

  for (let mes = 1; mes <= 12; mes++) {
    total += total * (interes / 100);
    texto += `Mes ${mes}: ${total.toFixed(2)} ${divisa}\n`;
  }

  salida.textContent = texto;
}

/**
 * Funcion que nos permite cambiar Euros por Dolares y viceversa
 */
function cambiarDivisa() {
  if (divisa === "€") {
    divisa = "$";
    saldo = saldo * ratio;
  } else {
    divisa = "€";
    saldo = saldo / ratio;
  }

  actualizarSaldo();
}

actualizarSaldo();
