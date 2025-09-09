// Importamos useState para el valor del password y useMemo para derivar reglas de forma eficiente.
import { useMemo, useState } from "react"; // <-- hooks de React

/**
 * Componente: PasswordValidator
 * Muestra requisitos y los marca a medida que el usuario escribe.
 */
export default function PasswordValidator() { // <-- declara y exporta el componente
  // "pwd" guarda la contraseña que el usuario escribe.
  // "setPwd" actualiza ese valor.
  const [pwd, setPwd] = useState(""); // <-- estado del input de contraseña

  // "rules" es un objeto derivado que indica si cada requisito se cumple.
  // useMemo: recalcula sólo si "pwd" cambia (optimiza y documenta intención).
  const rules = useMemo(() => { // <-- inicia el cálculo memoizado de reglas
    const lengthOK = pwd.length >= 8; // <-- regla 1: longitud mínima de 8
    const hasNumber = /\d/.test(pwd); // <-- regla 2: al menos un dígito
    const hasUpper = /[A-ZÁÉÍÓÚÑ]/.test(pwd); // <-- regla 3: al menos una mayúscula (incluye Ñ y vocales acentuadas)
    return { lengthOK, hasNumber, hasUpper }; // <-- devuelve objeto con las tres banderas
  }, [pwd]); // <-- dependencias: recalcula si cambia "pwd"

  // "allOk" significa que todas las reglas están satisfechas.
  const allOk = rules.lengthOK && rules.hasNumber && rules.hasUpper; // <-- evalúa el AND lógico de las tres reglas

  // Retorno del JSX
  return ( // <-- inicio return JSX
    <div className="space-y-6 text-slate-800 dark:text-slate-100"> {/* <-- contenedor con espaciado */}
      <h1 aria-label="titulo-password" className="text-3xl font-bold"> {/* <-- título con aria-label para tests */}
        Validador de Contraseñas {/* <-- texto del título */}
      </h1> {/* <-- cierra h1 */}

      <input
        aria-label="input-password" // <-- aria-label del input (usado en tests)
        type="password" // <-- tipo password (oculta caracteres)
        value={pwd} // <-- valor controlado
        onChange={(e) => setPwd(e.target.value)} // <-- actualiza "pwd" al teclear
        className="
          border rounded-lg px-3 py-2 max-w-sm
          bg-white text-slate-900 placeholder-slate-400 border-slate-300
          focus:outline-none focus:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500
          dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-400 dark:border-slate-600
          transition
        " // <-- estilos mejorados para accesibilidad y dark mode
        placeholder="Escribe tu contraseña" // <-- placeholder
      /> {/* <-- cierra input */}

      <ul aria-label="lista-requisitos" className="text-left space-y-1"> {/* <-- lista de requisitos con aria-label */}
        <li aria-label="req-length"> {/* <-- item de requisito longitud con aria-label propio */}
          {rules.lengthOK ? "✅" : "⬜"} Al menos 8 caracteres {/* <-- check visual según cumplimiento */}
        </li> {/* <-- cierra li longitud */}
        <li aria-label="req-number"> {/* <-- item de requisito número */}
          {rules.hasNumber ? "✅" : "⬜"} Contiene un número {/* <-- check visual según regla */}
        </li> {/* <-- cierra li número */}
        <li aria-label="req-upper"> {/* <-- item de requisito mayúscula */}
          {rules.hasUpper ? "✅" : "⬜"} Contiene una letra mayúscula {/* <-- check visual */}
        </li> {/* <-- cierra li mayúscula */}
      </ul> {/* <-- cierra UL requisitos */}

      {allOk && ( // <-- render condicional del mensaje final
        <p aria-label="mensaje-valida" className="text-emerald-600 dark:text-emerald-400 font-semibold"> {/* <-- mensaje accesible */}
          Contraseña válida {/* <-- texto que aparece sólo si allOk=true */}
        </p> // <-- cierra párrafo
      )} {/* <-- cierra condicional */}
    </div> // <-- cierra contenedor principal
  ); // <-- cierra return JSX
} // <-- cierra componente
