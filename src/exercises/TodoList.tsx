// Importamos useState para manejar el texto del input y la lista de tareas.
import { useState } from "react"; // <-- hook de estado

/**
 * Tipo de dato que representa una tarea: id único y texto.
 */
type Todo = { id: string; text: string }; // <-- define el shape de cada tarea

/**
 * Componente: TodoList
 * - Permite agregar tareas a una lista.
 * - Cada tarea se puede eliminar individualmente.
 */
export default function TodoList() { // <-- declara y exporta el componente
  // "text": contenido actual del input para nueva tarea.
  // "setText": actualiza lo que el usuario escribe.
  const [text, setText] = useState(""); // <-- estado del input

  // "todos": arreglo de todas las tareas agregadas.
  // "setTodos": actualiza la lista de tareas.
  const [todos, setTodos] = useState<Todo[]>([]); // <-- estado de la lista

  // Función para agregar una nueva tarea a la lista.
  const add = () => { // <-- inicia función add
    const trimmed = text.trim(); // <-- elimina espacios al inicio/fin para evitar tareas vacías
    if (!trimmed) return; // <-- si quedó vacío, no agregamos nada
    // Actualizamos la lista inmutablemente: copiamos el arreglo anterior y agregamos un nuevo objeto.
    setTodos((prev) => [ // <-- setTodos con función que recibe el estado previo
      ...prev, // <-- copiamos elementos anteriores
      { id: crypto.randomUUID(), text: trimmed }, // <-- nueva tarea con id único y texto limpio
    ]); // <-- cierra arreglo del nuevo estado
    setText(""); // <-- limpiamos el input para UX clara
  }; // <-- cierra función add

  // Función para eliminar una tarea por id.
  const remove = (id: string) => { // <-- inicia función remove
    // Filtramos el arreglo: mantenemos todas menos la que coincida con el id.
    setTodos((prev) => prev.filter((t) => t.id !== id)); // <-- actualización inmutable
  }; // <-- cierra función remove

  // Retornamos el JSX con input, botón y la lista/estado vacío.
  return ( // <-- return JSX
    <div className="space-y-6 text-slate-800 dark:text-slate-100"> {/* <-- contenedor con espaciado */}
      <h1 aria-label="titulo-todos" className="text-3xl font-bold"> {/* <-- título con aria-label para pruebas */}
        Lista de Tareas {/* <-- texto del título */}
      </h1> {/* <-- cierra h1 */}

      <div className="flex gap-2 max-w-md"> {/* <-- fila con input + botón agregar */}
        <input
          aria-label="input-tarea" // <-- aria-label para los tests
          value={text} // <-- valor controlado por estado "text"
          onChange={(e) => setText(e.target.value)} // <-- actualiza estado al teclear
          className="
            border rounded-lg px-3 py-2 flex-1
            bg-white text-slate-900 placeholder-slate-400 border-slate-300
            focus:outline-none focus:border-indigo-500 focus-visible:ring-2 focus-visible:ring-indigo-500
            dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-400 dark:border-slate-600
            transition
          " // <-- estilos con soporte dark/light
          placeholder="Nueva tarea..." // <-- placeholder
        /> {/* <-- cierra input */}
        <button
          aria-label="btn-agregar" // <-- aria-label usado en pruebas para el clic de agregar
          onClick={add} // <-- ejecuta la función add al hacer clic
          className="
            px-4 py-2 rounded-lg font-semibold
            text-white bg-indigo-600 hover:bg-indigo-700
            focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
            ring-1 ring-inset ring-indigo-600/20
            dark:ring-offset-2 dark:ring-offset-slate-900
            transition
          " // <-- estilos del botón accesible
        >
          Agregar {/* <-- texto del botón */}
        </button> {/* <-- cierra botón */}
      </div> {/* <-- cierra contenedor input+botón */}

      <div> {/* <-- contenedor de la sección de lista/estado vacío */}
        {todos.length === 0 ? ( // <-- condición: si no hay tareas, mostramos mensaje
          <p aria-label="lista-vacia" className="text-slate-500 dark:text-slate-400"> {/* <-- parrafo accesible si no hay tareas */}
            No hay tareas {/* <-- texto de estado vacío */}
          </p> // <-- cierra párrafo
        ) : ( // <-- si sí hay tareas, mostramos la lista
          <ul aria-label="lista-tareas" className="space-y-2 text-left"> {/* <-- lista UL con aria-label para pruebas */}
            {todos.map((t) => ( // <-- iteramos sobre cada tarea
              <li key={t.id} className="flex items-center gap-2"> {/* <-- item de lista con clave única */}
                <span>{t.text}</span> {/* <-- muestra el texto de la tarea */}
                <button
                  aria-label={`btn-eliminar-${t.id}`} // <-- aria-label único (aunque en tests usamos scoping por <li>)
                  onClick={() => remove(t.id)} // <-- al hacer clic, elimina esta tarea
                  className="
                    px-2 py-1 rounded border text-sm
                    bg-red-600 text-white hover:bg-red-700
                    focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500
                    dark:border-red-700
                    transition
                  " // <-- estilos del botón eliminar con contraste
                >
                  Eliminar {/* <-- texto del botón */}
                </button> {/* <-- cierra botón eliminar */}
              </li> // <-- cierra item de lista
            ))} {/* <-- cierra mapeo de tareas */}
          </ul> // <-- cierra UL
        )} {/* <-- cierra condicional */}
      </div> {/* <-- cierra contenedor de lista */}
    </div> // <-- cierra contenedor principal
  ); // <-- cierra return JSX
} // <-- cierra componente
