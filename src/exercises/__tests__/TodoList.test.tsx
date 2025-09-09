// ------------------------------------------------------------------------
// Archivo de pruebas: TodoList.test.tsx
// Objetivo: Probar el componente "TodoList"
// - Render básico con input, botón y estado "No hay tareas"
// - Agregar tareas y mostrar la lista
// - Eliminar una tarea específica
// - Manejo de lista con varios ítems
// ------------------------------------------------------------------------

// Importamos render/screen/within para montar y consultar nodos (incluyendo scoping con "within").
import { render, screen, within } from "@testing-library/react"; // RTL

// Importamos userEvent para simular tipeo y clics.
import userEvent from "@testing-library/user-event"; // Interacciones

// Importamos el componente SUT.
import TodoList from "../TodoList"; // Componente a probar

// -------------------------------------------------------------
// Polyfill defensivo para crypto.randomUUID:
// JSDOM/Node modernos suelen tenerlo, pero garantizamos su existencia
// para que la creación de IDs en el componente no falle durante los tests.
// -------------------------------------------------------------
if (!(global as any).crypto) { // <-- si no existe "crypto" global
  (global as any).crypto = {} as any; // <-- creamos un objeto vacío para crypto
} // <-- cierra if de existencia de crypto

if (!(global as any).crypto.randomUUID) { // <-- si no existe randomUUID
  (global as any).crypto.randomUUID = () => // <-- definimos una función que retorna un UUID falso
    "uuid-" + Math.random().toString(16).slice(2); // <-- implementación simple para test
} // <-- cierra if de existencia de randomUUID

// Abrimos el bloque describe para agrupar todas las pruebas de TodoList.
describe("TodoList", () => { // <-- abre describe de TodoList

  // Prueba de renderizado y estado vacío
  test("renderiza input y botón, y muestra 'No hay tareas' al inicio", () => { // <-- abre test de render/estado vacío
    // Renderizamos el componente.
    render(<TodoList />); // <-- render en JSDOM

    // Verificamos el título por aria-label.
    expect(screen.getByLabelText("titulo-todos")).toBeInTheDocument(); // <-- aserción: título

    // Verificamos la presencia del input de tarea.
    expect(screen.getByLabelText("input-tarea")).toBeInTheDocument(); // <-- aserción: input

    // Verificamos la presencia del botón "Agregar".
    expect(screen.getByLabelText("btn-agregar")).toBeInTheDocument(); // <-- aserción: botón

    // Verificamos que se muestre el estado "No hay tareas".
    expect(screen.getByLabelText("lista-vacia")).toBeInTheDocument(); // <-- aserción: estado vacío visible
  }); // <-- cierra test de render/estado vacío

  // Prueba: agregar una tarea
  test('agrega una tarea al hacer clic en "Agregar"', async () => { // <-- abre test de agregar
    // Instanciamos user para simular tipeo y clic.
    const user = userEvent.setup(); // <-- userEvent

    // Renderizamos el componente.
    render(<TodoList />); // <-- render

    // Referenciamos el input y el botón "Agregar".
    const input = screen.getByLabelText("input-tarea"); // <-- input de texto de la tarea
    const addBtn = screen.getByLabelText("btn-agregar"); // <-- botón Agregar

    // Escribimos el texto de la tarea.
    await user.type(input, "Estudiar pruebas"); // <-- tipeo de la tarea

    // Hacemos clic en "Agregar" para añadirla a la lista.
    await user.click(addBtn); // <-- agrega la tarea

    // Ya no debería verse el estado "No hay tareas".
    expect(screen.queryByLabelText("lista-vacia")).not.toBeInTheDocument(); // <-- aserción: desaparece estado vacío

    // La lista UL debe estar presente.
    const lista = screen.getByLabelText("lista-tareas"); // <-- referencia a la lista UL
    expect(lista).toBeInTheDocument(); // <-- aserción: la lista existe

    // Dentro de la lista, debe aparecer el texto "Estudiar pruebas".
    expect(within(lista).getByText("Estudiar pruebas")).toBeInTheDocument(); // <-- aserción: ítem agregado visible
  }); // <-- cierra test de agregar

  // Prueba: eliminar una tarea específica
  test("eliminar una tarea la quita de la lista", async () => { // <-- abre test de eliminar
    // Instanciamos user para simular acciones.
    const user = userEvent.setup(); // <-- userEvent

    // Renderizamos el componente.
    render(<TodoList />); // <-- render

    // Referencias a input y botón agregar.
    const input = screen.getByLabelText("input-tarea"); // <-- input
    const addBtn = screen.getByLabelText("btn-agregar"); // <-- botón agregar

    // Agregamos dos tareas: "Tarea 1" y "Tarea 2".
    await user.type(input, "Tarea 1"); // <-- escribe "Tarea 1"
    await user.click(addBtn); // <-- agrega "Tarea 1"

    await user.type(input, "Tarea 2"); // <-- escribe "Tarea 2"
    await user.click(addBtn); // <-- agrega "Tarea 2"

    // Obtenemos la lista UL donde están las tareas.
    const lista = screen.getByLabelText("lista-tareas"); // <-- lista UL

    // Confirmamos que ambos textos estén presentes.
    expect(within(lista).getByText("Tarea 1")).toBeInTheDocument(); // <-- aserción: Tarea 1 visible
    expect(within(lista).getByText("Tarea 2")).toBeInTheDocument(); // <-- aserción: Tarea 2 visible

    // Buscamos el LI que contiene "Tarea 1" para eliminar precisamente esa.
    const item1 = within(lista).getByText("Tarea 1").closest("li"); // <-- localiza el <li> que contiene "Tarea 1"
    expect(item1).not.toBeNull(); // <-- aserción defensiva: debe existir

    // Dentro de ese LI, obtenemos el botón "Eliminar".
    const btnEliminar1 = within(item1 as HTMLElement).getByRole("button", { name: /Eliminar/i }); // <-- botón eliminar del ítem 1

    // Hacemos clic para eliminar "Tarea 1".
    await user.click(btnEliminar1); // <-- elimina el ítem 1

    // Verificamos que "Tarea 1" ya no esté en la lista.
    expect(within(lista).queryByText("Tarea 1")).not.toBeInTheDocument(); // <-- aserción: fue removida

    // "Tarea 2" debe seguir presente.
    expect(within(lista).getByText("Tarea 2")).toBeInTheDocument(); // <-- aserción: Tarea 2 permanece
  }); // <-- cierra test de eliminar

  // Prueba: lista con varias tareas
  test("muestra correctamente la lista con varias tareas", async () => { // <-- abre test de varias tareas
    // Instanciamos user.
    const user = userEvent.setup(); // <-- userEvent

    // Renderizamos el componente.
    render(<TodoList />); // <-- render

    // Referencias a input y botón.
    const input = screen.getByLabelText("input-tarea"); // <-- input
    const addBtn = screen.getByLabelText("btn-agregar"); // <-- botón

    // Agregamos "A", "B", "C" en ese orden.
    await user.type(input, "A"); // <-- escribe "A"
    await user.click(addBtn); // <-- agrega A

    await user.type(input, "B"); // <-- escribe "B"
    await user.click(addBtn); // <-- agrega B

    await user.type(input, "C"); // <-- escribe "C"
    await user.click(addBtn); // <-- agrega C

    // Obtenemos la lista.
    const lista = screen.getByLabelText("lista-tareas"); // <-- lista UL

    // Verificamos que aparezcan las 3 tareas.
    expect(within(lista).getByText("A")).toBeInTheDocument(); // <-- aserción: A visible
    expect(within(lista).getByText("B")).toBeInTheDocument(); // <-- aserción: B visible
    expect(within(lista).getByText("C")).toBeInTheDocument(); // <-- aserción: C visible
  }); // <-- cierra test de varias tareas

}); // <-- cierra describe de TodoList
