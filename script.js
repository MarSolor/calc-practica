document.addEventListener('DOMContentLoaded', () => {
  //capturar elementos del dom
  const pantalla = document.querySelector('.pantalla');
  const botones = document.querySelectorAll('.boton');

  //variables de estado
  let numeroActual = '0';
  let numeroAnterior = '';
  let operacion = '';
  let expresion = ''; //muestra la expresion completa

  //actualizar contenido de la pantalla
  function actualizarPantalla() {
    pantalla.textContent = expresion || numeroActual;
  }

  //escuchar clics de botones
  botones.forEach((boton) => {
    boton.addEventListener('click', () => {
      const valor = boton.textContent.trim();

      //valores del 0 al 9
      if (valor >= '0' && valor <= '9') {
        if (operacion === '') {
          // Escribiendo el primer número
          if (numeroActual === '0') {
            numeroActual = valor;
            expresion = valor;
          } else {
            numeroActual += valor;
            expresion += valor;
          }
        } else {
          // Escribiendo el segundo número
          if (numeroActual === '0') {
            numeroActual = valor;
            expresion += valor;
          } else {
            numeroActual += valor;
            expresion += valor;
          }
        }
        actualizarPantalla();
        return;
      }

      //limpiar pantalla
      if (valor === 'C') {
        numeroActual = '0';
        numeroAnterior = '';
        operacion = '';
        expresion = '';
        actualizarPantalla();
        return;
      }
      // Punto decimal (.)
      if (valor === '.') {
        // Si el número actual no tiene ya un punto
        if (!numeroActual.includes('.')) {
          numeroActual += '.';
          expresion += '.';
        }
        actualizarPantalla();
        return;
      }

      //borrar de uno a uno
      if (valor === '←') {
        if (!operacion) {
          // Borrando el primer número
          if (numeroActual.length > 1) {
            numeroActual = numeroActual.slice(0, -1);
            expresion = expresion.slice(0, -1);
          } else {
            numeroActual = '0';
            expresion = '';
          }
        } else {
          // Borrando después del operador
          if (numeroActual === '0' && /[+\-x÷%]$/.test(expresion)) {
            // Borrar el operador
            operacion = '';
            expresion = expresion.slice(0, -1);
            numeroActual = numeroAnterior;
            numeroAnterior = '';
          } else {
            // Borrar dígitos del segundo número
            if (numeroActual.length > 1) {
              numeroActual = numeroActual.slice(0, -1);
              expresion = expresion.slice(0, -1);
            } else {
              numeroActual = '0';
            }
          }
        }
        actualizarPantalla();
        return;
      }

      //operadores
      if (['+', '-', 'x', '÷', '%'].includes(valor)) {
        operacion = valor;
        numeroAnterior = numeroActual;
        numeroActual = '0';

        // Evita operador duplicado
        if (!/[+\-x÷%]$/.test(expresion)) {
          expresion += valor;
        } else {
          expresion = expresion.slice(0, -1) + valor;
        }
        actualizarPantalla();
        return;
      }

      //calcular resultado
      if (valor === '=') {
        const a = parseFloat(numeroAnterior);
        const b = parseFloat(numeroActual);
        if (isNaN(a) || isNaN(b) || !operacion) return;

        let resultado;
        switch (operacion) {
          case '+':
            resultado = a + b;
            break;
          case '-':
            resultado = a - b;
            break;
          case 'x':
            resultado = a * b;
            break;
          case '÷':
            resultado = b === 0 ? 'Error' : a / b;
            break;
          case '%':
            resultado = a % b;
            break;
        }

        expresion = String(resultado);
        numeroActual = String(resultado);
        numeroAnterior = '';
        operacion = '';
        actualizarPantalla();
        return;
      }
    });
  });

  actualizarPantalla();
});
