// Importamos useEffect para efectos de ciclo de vida y useState para el contador.
import { useEffect, useState } from "react"; // <-- hooks de React

/**
 * Componente: ClickCounter
 * - Muestra un botón con un contador de clics.
 * - Persiste el valor en localStorage bajo la clave "clickCount".
 */

// Definimos una constante para la clave de almacenamiento.
const STORAGE_KEY = "clickCount"; 

export default function ClickCounter() { 
  // "count" almacena el valor actual del contador.
  // "setCount" actualiza ese valor.
  const [count, setCount] = useState<number>(0); 

  // Efecto de carga inicial: se ejecuta una sola vez al montar el componente.
  useEffect(() => { 
    const raw = window.localStorage.getItem(STORAGE_KEY); 
    if (raw != null) { // verifica si existe algún valor guardado
      const n = Number(raw); // convierte el string a número
      if (Number.isFinite(n)) setCount(n); // si es un número válido, inicializa el contador con ese valor
    } 
  }, []); 

  // Efecto de guardado: cada vez que "count" cambia, persistimos el nuevo valor.
  useEffect(() => { // <-- inicia el efecto de persistencia
    window.localStorage.setItem(STORAGE_KEY, String(count)); // <-- guarda el contador como string
  }, [count]); // <-- dependencia: se ejecuta cuando cambia "count"

  // Retorno del JSX
  return ( // <-- inicio return JSX
    <div className="space-y-6 text-slate-800 dark:text-slate-100"> {/* <-- contenedor con espaciado */}
      <h1 aria-label="titulo-counter" className="text-3xl font-bold"> {/* <-- título accesible para pruebas */}
        Contador de Clics con Almacenamiento {/* <-- texto del título */}
      </h1> {/* <-- cierra h1 */}
      <button
        aria-label="btn-contador" // <-- aria-label usado por los tests para localizar el botón
        onClick={() => setCount((c) => c + 1)} // <-- incrementa el contador de forma segura (usa el valor previo)
        className="
          inline-flex items-center gap-2
          px-4 py-2 rounded-lg font-semibold
          text-white bg-indigo-600 hover:bg-indigo-700
          focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
          ring-1 ring-inset ring-indigo-600/20
          dark:ring-offset-2 dark:ring-offset-slate-900
          transition
        " // <-- estilos
      >
        Clics: <span aria-label="valor-contador">{count}</span> {/* <-- muestra el valor actual y expone un aria-label para tests */}
      </button> {/* <-- cierra botón */}
    </div> // <-- cierra contenedor principal
  ); // <-- cierra return JSX
} // <-- cierra componente
