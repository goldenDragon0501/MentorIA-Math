import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Overview } from "./pages/Overview";
import { ComingSoon } from "./pages/ComingSoon";
import { Practice } from "./pages/Practice";
import { Tutor } from "./pages/Tutor";
import { Path } from "./pages/Path";
import { Progress } from "./pages/Progress";
import { Achievements } from "./pages/Achievements";
import { Settings } from "./pages/Settings";
import { Login, Onboarding } from "./pages/Welcome";
import { Landing } from "./pages/Landing";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<Landing />} />
        <Route path="login" element={<Login />} />
        <Route path="bienvenida" element={<Onboarding />} />
        <Route element={<Layout />}>
          <Route path="panel" element={<Overview />} />
          <Route path="ruta" element={<Path />} />
          <Route path="tutor" element={<Tutor />} />
          <Route path="practicar" element={<Practice />} />
          <Route path="progreso" element={<Progress />} />
          <Route path="logros" element={<Achievements />} />
          <Route path="ajustes" element={<Settings />} />
          <Route path="*" element={<ComingSoon title="Página no encontrada" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
