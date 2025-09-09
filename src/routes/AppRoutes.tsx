import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";

// Views existentes
import HomePage from "../views/HomePage";
import ThreeDemoView from "../views/ThreeDemoView";
import LayoutsView from "../views/LayoutsView";
import SpeechDemoView from "../views/SpeechDemoView";
import GeometryExplorer from "../views/GeometryExplorer";
import SettingsView from "../views/SettingsView";

// Ejercicios nuevos
import MultiplicationTable from "../exercises/MultiplicationTable";
import UnitConverter from "../exercises/UnitConverter";
import PasswordValidator from "../exercises/PasswordValidator";
import ClickCounter from "../exercises/ClickCounter";
import TodoList from "../exercises/TodoList";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />

        {/* Vistas existentes */}
        <Route path="three" element={<ThreeDemoView />} />
        <Route path="layouts" element={<LayoutsView />} />
        <Route path="tts" element={<SpeechDemoView />} />
        <Route path="three_2" element={<GeometryExplorer />} />
        <Route path="settings" element={<SettingsView />} />

        {/* Ejercicios */}
        <Route path="multiplicar" element={<MultiplicationTable />} />
        <Route path="conversor" element={<UnitConverter />} />
        <Route path="password" element={<PasswordValidator />} />
        <Route path="contador" element={<ClickCounter />} />
        <Route path="tareas" element={<TodoList />} />
      </Route>
    </Routes>
  );
}
