// Función para multiplicar por 2
function multiplyCount() {
  count = count * 2;
  updateCount();
  efectoFlash(); // Llamamos al efecto visual
}

// Función para dividir entre 2
function divideCount() {
  // Verificamos que no sea cero para evitar errores lógicos si lo deseas, 
  // aunque en matemáticas 0/2 es 0.
  count = count / 2;
  updateCount();
  efectoFlash();
}

// Creamos una función aparte para el flash y no repetir código
function efectoFlash() {
  document.body.bgColor = "#000000"; 
  setTimeout(function() {
    document.body.bgColor = "#FFFFFF";
  }, 50);
}