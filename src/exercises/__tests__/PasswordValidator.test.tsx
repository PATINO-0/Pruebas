// ---------------------------------------------------------------------
// Archivo de pruebas: PasswordValidator.test.tsx
// Objetivo: Probar el componente "PasswordValidator"
// - Render de input y lista de requisitos
// - Estados parciales (ninguna regla cumplida)
// - Estado completo (todas las reglas cumplidas) con mensaje final
// ---------------------------------------------------------------------

// Importamos render/screen para montar y consultar el DOM.
import { render, screen } from "@testing-library/react"; // Herramientas RTL

// Importamos userEvent para simular la escritura en el input password.
import userEvent from "@testing-library/user-event"; // Interacciones de usuario

// Importamos el componente a probar.
import PasswordValidator from "../PasswordValidator"; // SUT

// Abrimos bloque describe para agrupar pruebas del validador.
describe("PasswordValidator", () => { // <-- abre describe del validador

  // Prueba de renderizado inicial
  test("renderiza input y lista de requisitos", () => { // <-- abre test de render
    // Montamos el componente en el DOM de pruebas.
    render(<PasswordValidator />); // <-- render en JSDOM

    // Verificamos presencia del título.
    expect(screen.getByLabelText("titulo-password")).toBeInTheDocument(); // <-- aserción: título existe

    // Verificamos presencia del input password.
    expect(screen.getByLabelText("input-password")).toBeInTheDocument(); // <-- aserción: input existe

    // Verificamos presencia de la lista de requisitos.
    expect(screen.getByLabelText("lista-requisitos")).toBeInTheDocument(); // <-- aserción: lista existe

    // El mensaje de "Contraseña válida" no debería estar al inicio.
    expect(screen.queryByLabelText("mensaje-valida")).not.toBeInTheDocument(); // <-- aserción: no hay mensaje aún
  }); // <-- cierra test de render

  // Prueba para un caso que NO cumple reglas
  test('al escribir "hola" no se cumple ninguna regla', async () => { // <-- abre test "hola"
    // Instanciamos user para simular escritura.
    const user = userEvent.setup(); // <-- userEvent

    // Renderizamos el componente.
    render(<PasswordValidator />); // <-- render

    // Obtenemos el input de password.
    const input = screen.getByLabelText("input-password"); // <-- referencia al input

    // Escribimos "hola" (4 letras, sin números ni mayúsculas).
    await user.type(input, "hola"); // <-- tipo "hola", no cumple longitud>=8, ni número, ni mayúscula

    // Verificamos requisito de longitud: debería estar "⬜" (no cumple).
    expect(screen.getByLabelText("req-length")).toHaveTextContent("⬜"); // <-- aserción: longitud NO cumple

    // Verificamos requisito de número: "⬜" (no cumple).
    expect(screen.getByLabelText("req-number")).toHaveTextContent("⬜"); // <-- aserción: número NO cumple

    // Verificamos requisito de mayúscula: "⬜" (no cumple).
    expect(screen.getByLabelText("req-upper")).toHaveTextContent("⬜"); // <-- aserción: mayúscula NO cumple
  }); // <-- cierra test "hola"

  // Prueba para un caso que SÍ cumple todas las reglas
  test('al escribir "Hola1234" se cumplen todas las reglas y aparece el mensaje', async () => { // <-- abre test "Hola1234"
    // Instanciamos user.
    const user = userEvent.setup(); // <-- userEvent

    // Renderizamos el componente.
    render(<PasswordValidator />); // <-- render

    // Obtenemos el input.
    const input = screen.getByLabelText("input-password"); // <-- referencia al input

    // Limpiamos cualquier contenido previo y escribimos "Hola1234":
    // - Longitud: 8 → OK
    // - Números: "1234" → OK
    // - Mayúscula: "H" → OK
    await user.clear(input); // <-- limpia
    await user.type(input, "Hola1234"); // <-- escribe una contraseña válida

    // Verificamos que los tres requisitos estén con "✅".
    expect(screen.getByLabelText("req-length")).toHaveTextContent("✅"); // <-- longitud OK
    expect(screen.getByLabelText("req-number")).toHaveTextContent("✅"); // <-- número OK
    expect(screen.getByLabelText("req-upper")).toHaveTextContent("✅"); // <-- mayúscula OK

    // Ahora sí debe aparecer el mensaje "Contraseña válida".
    expect(screen.getByLabelText("mensaje-valida")).toBeInTheDocument(); // <-- aserción: mensaje visible
  }); // <-- cierra test "Hola1234"

}); // <-- cierra describe del validador
