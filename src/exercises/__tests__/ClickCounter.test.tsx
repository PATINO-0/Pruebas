// --------------------------------------------------------------------
// Archivo de pruebas: ClickCounter.test.tsx
// Objetivo: Probar el componente "ClickCounter"
// - Inicia en 0 cuando no hay valor en localStorage
// - Incrementa al hacer clic y guarda en localStorage
// - Usa el valor guardado al "recargar" (nuevo render) en vez de 0
// --------------------------------------------------------------------

// Importamos utilidades de RTL para render y screen.
import { render, screen } from "@testing-library/react"; // Render y queries

// Importamos userEvent para simular clics del usuario.
import userEvent from "@testing-library/user-event"; // Simulación de usuario

// Importamos el componente a probar.
import ClickCounter from "../ClickCounter"; // SUT

// Abrimos el bloque describe para agrupar los tests del contador.
describe("ClickCounter", () => { //  abre describe del contador

  // Antes de cada prueba, limpiamos los mocks para evitar estado compartido indeseado.
  beforeEach(() => { // abre beforeEach (se ejecuta antes de cada test)
    jest.clearAllMocks(); // reinicia los mocks (incluyendo localStorage mockeado en SetupTest.ts)
  }); // cierra beforeEach

  // Prueba: sin valor en localStorage, el contador inicia en 0.
  test("inicia en 0 si localStorage no tiene un valor guardado", () => { // abre test de inicio en 0
    // En SetupTest.ts, getItem devuelve null por defecto, simulando "sin valor".
    // Renderizamos el componente.
    render(<ClickCounter />); // render del componente

    // Buscamos el span que muestra el número actual por su aria-label "valor-contador".
    const valor = screen.getByLabelText("valor-contador"); //  referencia al valor del contador

    // Confirmamos que sea "0" al inicio.
    expect(valor).toHaveTextContent("0"); //  aserción: inicia en 0
  }); //  cierra test de inicio en 0

  // Prueba: al hacer clic, incrementa y guarda en localStorage.
  test("incrementa al hacer clic y guarda el var en localStorage", async () => { //  abre test de incremento y guardado
    // Instanciamos user para simular clics.
    const user = userEvent.setup(); // <userEvent

    // Renderizamos el componente.
    render(<ClickCounter />); // render

    // Obtenemos el botón que incrementa el contador por su aria-label "btn-contador".
    const boton = screen.getByLabelText("btn-contador"); //  referencia al botón

    // Primer clic: el contador debe pasar de 0 a 1.
    await user.click(boton); // clic 1
    expect(screen.getByLabelText("valor-contador")).toHaveTextContent("1"); //  aserción: ahora es 1
    // Verificamos que localStorage.setItem se llamó con ("clickCount", "1").
    expect(window.localStorage.setItem).toHaveBeenCalledWith("clickCount", "1"); //  guardado correcto

    // Segundo clic: ahora debe ser 2.
    await user.click(boton); 
    expect(screen.getByLabelText("valor-contador")).toHaveTextContent("2"); //  aserción: ahora es 2
    // Verificamos que se guardó "2".
    expect(window.localStorage.setItem).toHaveBeenCalledWith("clickCount", "2"); //  guardado correcto (2)
  }); // cierra test de incremento y guardado

  // Prueba: simular una recarga (nuevo render) leyendo el valor de localStorage.
  test("al simular recarga, carga el valor de localStorage en lugar de 0", () => { // <-- abre test de recarga
    // Configuramos el mock de getItem para que retorne "7" en la primera llamada,
    // simulando que el usuario ya tenía 7 clics guardados previamente.
    (window.localStorage.getItem as jest.Mock).mockReturnValueOnce( "7"); // <-- mock: getItem => "7"

    // Renderizamos el componente (como si abriera la página).
    render(<ClickCounter />); // <-- render

    // Verificamos que el valor inicial mostrado sea "7" (no "0").
    expect(screen.getByLabelText("valor-contador")).toHaveTextContent("7"); // <-- aserción: hidrata desde storage
  }); // <-- cierra test de recarga

}); // <-- cierra describe del contador
