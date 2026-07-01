import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import BibliotecaGolpes from "./pages/BibliotecaGolpes";
import GolpeDetail from "./pages/GolpeDetail";
import GolpeWhatsApp from "./pages/golpes/GolpeWhatsApp";
import GolpeFalsoComprovante from "./pages/golpes/GolpeFalsoComprovante";
import GolpePixErrado from "./pages/golpes/GolpePixErrado";
import FalsaCentralBancaria from "./pages/golpes/FalsaCentralBancaria";
import CatalogoCursos from "./pages/CatalogoCursos";
import CursoDetail from "./pages/CursoDetail";
import CursoPlayer from "./pages/CursoPlayer";
import Dashboard from "./pages/Dashboard";
import DiagnosticoRisco from "./pages/DiagnosticoRisco";
import AreaEmpresas from "./pages/AreaEmpresas";
import Simulador from "./pages/Simulador";
import CentralResposta from "./pages/CentralResposta";
import LoginCadastro from "./pages/LoginCadastro";
import Apresentacao from "./pages/Apresentacao";
import RootLayout from "./components/layout/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "golpes", Component: BibliotecaGolpes },
      { path: "golpes/:id", Component: GolpeDetail },
      { path: "golpes/whatsapp-clonagem", Component: GolpeWhatsApp },
      { path: "golpes/falso-comprovante", Component: GolpeFalsoComprovante },
      { path: "golpes/pix-errado", Component: GolpePixErrado },
      { path: "golpes/falsa-central", Component: FalsaCentralBancaria },
      { path: "cursos", Component: CatalogoCursos },
      { path: "cursos/:id", Component: CursoDetail },
      { path: "cursos/:id/player", Component: CursoPlayer },
      { path: "dashboard", Component: Dashboard },
      { path: "diagnostico", Component: DiagnosticoRisco },
      { path: "empresas", Component: AreaEmpresas },
      { path: "simulador", Component: Simulador },
      { path: "central", Component: CentralResposta },
      { path: "login", Component: LoginCadastro },
      { path: "apresentacao", Component: Apresentacao },
    ],
  },
]);