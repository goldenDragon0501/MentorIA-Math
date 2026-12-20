import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Overview } from "./pages/Overview";
import { ComingSoon } from "./pages/ComingSoon";
import { Practice } from "./pages/Practice";
import { Tutor } from "./pages/Tutor";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="ruta" element={<ComingSoon title="Mi ruta" />} />
          <Route path="tutor" element={<Tutor />} />
          <Route path="practicar" element={<Practice />} />
          <Route path="progreso" element={<ComingSoon title="Mi progreso" />} />
          <Route path="logros" element={<ComingSoon title="Logros" />} />
          <Route path="ajustes" element={<ComingSoon title="Ajustes" />} />
          <Route path="*" element={<ComingSoon title="Página no encontrada" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
