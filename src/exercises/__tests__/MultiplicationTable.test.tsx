// -------------------------------------------------------------
// Archivo de pruebas: MultiplicationTable.test.tsx
// Objetivo: Probar el componente "MultiplicationTable"
// - Render de título e input/botón
// - Generación de tabla del 1 al 10
// - Actualización al cambiar el número
// -------------------------------------------------------------

// Importamos la función "render" y las utilidades de consulta "screen"
// desde React Testing Library para montar el componente en un DOM simulado.
import { render, screen } from "@testing-library/react"; // Import de RTL

// Importamos "userEvent" para simular acciones del usuario como escribir y hacer clic.
import userEvent from "@testing-library/user-event"; // Interacciones de usuario

// Importamos el componente que vamos a probar.
import MultiplicationTable from "../MultiplicationTable"; // SUT (System Under Test)

// Abrimos el bloque "describe" para agrupar las pruebas de "MultiplicationTable".
describe("MultiplicationTable", () => { // abre el bloque describe que engloba todos los tests de este componente

  // Definimos una prueba individual con "test" para verificar el renderizado básico.
  test("renderiza título, input y botón", () => { //  abre el bloque del test de renderizado básico
    // Renderizamos el componente en el DOM de pruebas.
    render(<MultiplicationTable />); // monta el componente en el entorno JSDOM

    // Buscamos el título por su aria-label para confirmar su presencia.
    const titulo = screen.getByLabelText("titulo-multiplicacion"); //  obtiene el nodo del título usando aria-label
    expect(titulo).toBeInTheDocument(); // aserción: el título debe existir en el documento

    // Buscamos el input de número por su aria-label.
    const input = screen.getByLabelText("input-numero"); // referencia al input de número
    expect(input).toBeInTheDocument(); // aserción: el input debe existir

    // Buscamos el botón de generar por su aria-label.
    const boton = screen.getByLabelText("btn-generar"); //  referencia al botón "Generar"
    expect(boton).toBeInTheDocument(); // aserción: el botón debe existir
  }); // cierra el bloque del test de renderizado básico

  // Definimos otra prueba para verificar que se genera la tabla correcta para un número dado.
  test("genera la tabla del 1 al 10 para un número ingresado", async () => { // abre el bloque del test de generación
    // Creamos una instancia de "user" para simular acciones realistas.
    const user = userEvent.setup(); // instancia de usuario para simular tipeo/clics

    // Renderizamos el componente.
    render(<MultiplicationTable />); // monta el componente

    // Obtenemos el input y lo limpiamos por si trae valor previo.
    const input = screen.getByLabelText("input-numero"); //  referencia al input
    await user.clear(input); //  limpia el contenido del input
    await user.type(input, "5"); // escribe el número 5 como texto (se convertirá a número más adelante)

    // Obtenemos el botón y hacemos clic para generar la tabla.
    const boton = screen.getByLabelText("btn-generar"); // <-- referencia al botón
    await user.click(boton); //  ejecuta el click que provoca el setNumber y el render de la lista

    // Ahora la tabla debe estar en la pantalla; la buscamos por su aria-label.
    const lista = screen.getByLabelText("lista-tabla"); // referencia al contenedor UL que muestra la tabla
    expect(lista).toBeInTheDocument(); //  aserción: la lista debe existir

    // Verificamos un elemento inicial representativo de la tabla: 5 x 1 = 5
    expect(screen.getByText("5 x 1 = 5")).toBeInTheDocument(); // aserción: línea correcta para i=1
    // Verificamos el último: 5 x 10 = 50
    expect(screen.getByText("5 x 10 = 50")).toBeInTheDocument(); // aserción: línea correcta para i=10
  }); // cierra el bloque del test de generación

  // Definimos una prueba para verificar que, al cambiar el número y generar de nuevo, la tabla se actualiza.
  test("actualiza la tabla al cambiar el número y volver a generar", async () => { //  abre el bloque del test de actualización
    // Instancia de user para simular acciones.
    const user = userEvent.setup(); //  instancia de usuario

    // Renderizamos el componente.
    render(<MultiplicationTable />); // monta el componente

    // Referenciamos el input y el botón.
    const input = screen.getByLabelText("input-numero"); // input numérico
    const boton = screen.getByLabelText("btn-generar"); // botón "Generar"

    // Primer caso: generar para el número 3.
    await user.type(input, "3"); // escribe "3"
    await user.click(boton); //  clic para generar
    expect(screen.getByText("3 x 10 = 30")).toBeInTheDocument(); //  aserción: tabla para 3 visible (último renglón)

    // Segundo caso: cambiar a 7 y volver a generar.
    await user.clear(input); //  limpia el input
    await user.type(input, "7"); // escribe "7"
    await user.click(boton); // clic para regenerar

    // Debe existir el nuevo resultado final para 7 (7 x 10 = 70).
    expect(screen.getByText("7 x 10 = 70")).toBeInTheDocument(); // aserción: tabla para 7 visible
    // Y ya no debe existir el resultado anterior (3 x 10 = 30).
    expect(screen.queryByText("3 x 10 = 30")).not.toBeInTheDocument(); // aserción: la tabla antigua desapareció
  }); 

}); 
