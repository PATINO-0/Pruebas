// ------------------------------------------------------------------
// Archivo de pruebas: UnitConverter.test.tsx
// Objetivo: Probar el componente "UnitConverter"
// - Render del formulario
// - Conversión °C → °F para valores positivos, negativos y cero
// ------------------------------------------------------------------

// Importamos utilidades de render y screen para montar y consultar el DOM.
import { render, screen } from "@testing-library/react"; // Import de RTL

// Importamos userEvent para simular interacción del usuario (teclear/clic).
import userEvent from "@testing-library/user-event"; // Interacciones

// Importamos el componente que es el SUT.
import UnitConverter from "../UnitConverter"; // Componente a probar

// Abrimos un bloque "describe" para agrupar las pruebas de UnitConverter.
describe("UnitConverter", () => { // <-- abre describe para agrupar tests del conversor

  // Prueba de renderizado básico del formulario.
  test("renderiza formulario con inputs y botón", () => { // <-- abre test de render
    // Montamos el componente.
    render(<UnitConverter />); // <-- render en JSDOM

    // Buscamos el título por aria-label.
    expect(screen.getByLabelText("titulo-conversor")).toBeInTheDocument(); // <-- aserción: título visible

    // Buscamos input de celsius (editable).
    expect(screen.getByLabelText("input-celsius")).toBeInTheDocument(); // <-- aserción: input Celsius visible

    // Buscamos input de fahrenheit (readOnly).
    expect(screen.getByLabelText("input-fahrenheit")).toBeInTheDocument(); // <-- aserción: input Fahrenheit visible

    // Botón de convertir.
    expect(screen.getByLabelText("btn-convertir")).toBeInTheDocument(); // <-- aserción: botón Convertir visible
  }); // <-- cierra test de render

  // Prueba de conversión: valor positivo.
  test("convierte celsius positivos a fahrenheit", async () => { // <-- abre test de conversión positiva
    // Instancia de usuario para simular tecleo y click.
    const user = userEvent.setup(); // <-- userEvent

    // Montamos el componente.
    render(<UnitConverter />); // <-- render

    // Obtenemos el input de celsius.
    const cInput = screen.getByLabelText("input-celsius"); // <-- input Celsius

    // Tecleamos "25" (25°C).
    await user.type(cInput, "25"); // <-- tipo 25 en el input

    // Hacemos clic en el botón "Convertir" para disparar la fórmula F = C * 1.8 + 32.
    await user.click(screen.getByLabelText("btn-convertir")); // <-- clic Convertir

    // Verificamos el valor de salida: 25*1.8+32=77.
    expect(screen.getByLabelText("input-fahrenheit")).toHaveValue("77"); // <-- aserción: Fahrenheit correcto
  }); // <-- cierra test de conversión positiva

  // Prueba de conversión: valor negativo.
  test("convierte celsius negativos a fahrenheit", async () => { // <-- abre test de conversión negativa
    // Instanciamos user.
    const user = userEvent.setup(); // <-- userEvent

    // Renderizamos el componente.
    render(<UnitConverter />); // <-- render

    // Obtenemos el input Celsius y escribimos "-10".
    const cInput = screen.getByLabelText("input-celsius"); // <-- input Celsius
    await user.type(cInput, "-10"); // <-- escribe -10 (bajo cero)

    // Clic en convertir para aplicar la fórmula.
    await user.click(screen.getByLabelText("btn-convertir")); // <-- clic Convertir

    // Verificamos resultado: -10*1.8+32 = 14.
    expect(screen.getByLabelText("input-fahrenheit")).toHaveValue("14"); // <-- aserción: Fahrenheit -10C => 14F
  }); // <-- cierra test de conversión negativa

  // Prueba de conversión: el cero.
  test("convierte 0°C a 32°F", async () => { // <-- abre test para cero grados
    // Instanciamos user.
    const user = userEvent.setup(); // <-- user

    // Renderizamos componente.
    render(<UnitConverter />); // <-- render

    // Tipeamos "0" en Celsius.
    const cInput = screen.getByLabelText("input-celsius"); // <-- input Celsius
    await user.type(cInput, "0"); // <-- escribe 0

    // Clic en convertir.
    await user.click(screen.getByLabelText("btn-convertir")); // <-- clic Convertir

    // Verificamos salida: 0*1.8+32 = 32.
    expect(screen.getByLabelText("input-fahrenheit")).toHaveValue("32"); // <-- aserción: 0C => 32F
  }); // <-- cierra test para cero grados

}); // <-- cierra describe del conversor
