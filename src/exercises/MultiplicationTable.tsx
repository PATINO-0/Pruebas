// Importamos "useState" desde React para manejar estado interno del componente.
import { useState } from "react"; // <-- importa la función de estado de React

/**
 * Componente: MultiplicationTable
 * Objetivo: Mostrar un input numérico y un botón; al hacer clic, renderizar la tabla del 1 al 10 del número ingresado.
 */
export default function MultiplicationTable() { // <-- declara y exporta el componente por defecto
  // Declaramos "value" como string para reflejar exactamente lo que el usuario teclea en el input.
  // "setValue" es la función que actualiza "value".
  const [value, setValue] = useState<string>(""); // <-- estado controlado del input (texto crudo)

  // Declaramos "number" como número o null; representa el valor confirmado (cuando el usuario hace clic en "Generar").
  // "setNumber" es la función que fija ese valor.
  const [number, setNumber] = useState<number | null>(null); // <-- estado confirmado para calcular

  // Creamos "table" como un arreglo de 10 elementos si "number" no es null.
  // Cada elemento contiene el multiplicador "i" (1..10) y el "result" (i * number).
  const table = number != null // <-- condición: sólo hay tabla si el número ha sido confirmado
    ? Array.from({ length: 10 }, (_, i) => ({ // <-- genera 10 elementos con índices 0..9
        i: i + 1, // <-- multiplicador 1..10
        result: (i + 1) * number, // <-- cálculo de la fila: (i+1) multiplicado por "number"
      })) // <-- cierra el mapeo de cada fila
    : []; // <-- si number es null, no hay tabla (arreglo vacío)

  // Retornamos el JSX (estructura visual del componente).
  return ( // <-- inicio del return del JSX
    <div className="space-y-6 text-slate-800 dark:text-slate-100"> {/* <-- contenedor principal con un espaciado vertical entre elementos */}
      <h1 aria-label="titulo-multiplicacion" className="text-3xl font-bold"> {/* <-- título con aria-label para pruebas */}
        Calculadora de Tablas de Multiplicar {/* <-- texto visible del título */}
      </h1> {/* <-- cierra el título */}

      <div className="flex gap-2 items-center"> {/* <-- contenedor horizontal para input y botón */}
        <input
          aria-label="input-numero" // <-- etiqueta accesible para localizar este input en tests
          type="number" // <-- tipo numérico (el navegador mostrará controles numéricos)
          value={value} // <-- valor controlado por estado "value"
          onChange={(e) => setValue(e.target.value)} // <-- actualiza "value" con lo que el usuario teclea
          className="
            w-48 border rounded-lg px-3 py-2
            bg-white text-slate-900 placeholder-slate-400 border-slate-300
            focus:outline-none focus:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500
            dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-400 dark:border-slate-600
            transition
          " // <-- estilo visual (opcional)
          placeholder="Ingresa un número" // <-- texto indicativo
        /> {/* <-- cierra el input */}

        <button
          aria-label="btn-generar" // <-- etiqueta accesible para el botón (tests lo usan)
          onClick={() => setNumber(Number(value))} // <-- al hacer clic: convierte "value" a número y lo guarda en "number"
          className="
            inline-flex items-center
            px-4 py-2 rounded-lg font-semibold
            text-white bg-indigo-600 hover:bg-indigo-700
            focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
            ring-1 ring-inset ring-indigo-600/20
            dark:ring-offset-2 dark:ring-offset-slate-900
            transition
          " // <-- estilo del botón
        >
          Generar {/* <-- texto del botón */}
        </button> {/* <-- cierra el botón */}
      </div> {/* <-- cierra contenedor de input+botón */}

      {number != null && ( // <-- renderizado condicional: sólo muestra la lista si "number" fue confirmado
        <ul aria-label="lista-tabla" className="space-y-1 text-left"> {/* <-- lista con aria-label para pruebas */}
          {table.map((row) => ( // <-- iteramos sobre cada fila calculada en "table"
            <li key={row.i}> {/* <-- cada elemento de lista requiere una clave única, usamos "i" */}
              {number} x {row.i} = {row.result} {/* <-- muestra "N x i = resultado" */}
            </li> // <-- cierra item de lista
          ))} {/* <-- cierra mapeo de tabla */}
        </ul> // <-- cierra la lista UL
      )} {/* <-- cierra el bloque condicional */}
    </div> // <-- cierra el contenedor principal
  ); // <-- cierra el return del JSX
} // <-- cierra el componente
