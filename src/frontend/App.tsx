import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "../shared/contexts/AuthContext";
import { ThemeProvider } from "../shared/contexts/ThemeContext";
import { LocaleProvider } from "../shared/contexts/LocaleContext";
import { AuthGuard } from "../features/auth/AuthGuard";
import { AppLayout } from "../shared/components/AppLayout";
import { LoginPage } from "../features/auth/LoginPage";
import { CockpitPage } from "../features/cockpit/CockpitPage";
import { RiskDetailPage } from "../features/risk-detail/RiskDetailPage";
import { ProjetosPage } from "../features/cadastros/ProjetosPage";
import { UnidadesPage } from "../features/cadastros/UnidadesPage";
import { GerentesPage } from "../features/cadastros/GerentesPage";
import { SituacoesPage } from "../features/cadastros/SituacoesPage";
import { AnalisesPage } from "../features/cadastros/AnalisesPage";
import { EstrategiasPage } from "../features/cadastros/EstrategiasPage";
import { EscoposPage } from "../features/cadastros/EscoposPage";
import { FontesPage } from "../features/cadastros/FontesPage";
import { CategoriasPage } from "../features/cadastros/CategoriasPage";
import { AreasPage } from "../features/cadastros/AreasPage";
import { DivisoesPage } from "../features/cadastros/DivisoesPage";
import { RiscosPadraoListPage } from "../features/cadastros/RiscosPadraoListPage";
import { RiscosPadraoDetailPage } from "../features/cadastros/RiscosPadraoDetailPage";

function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />} />
      <Route path="/" element={<AuthGuard><AppLayout><CockpitPage /></AppLayout></AuthGuard>} />
      <Route path="/risco/:id" element={<AuthGuard><AppLayout><RiskDetailPage /></AppLayout></AuthGuard>} />
      <Route path="/cadastros/projetos" element={<AuthGuard><AppLayout><ProjetosPage /></AppLayout></AuthGuard>} />
      <Route path="/cadastros/unidades" element={<AuthGuard><AppLayout><UnidadesPage /></AppLayout></AuthGuard>} />
      <Route path="/cadastros/areas" element={<AuthGuard><AppLayout><AreasPage /></AppLayout></AuthGuard>} />
      <Route path="/cadastros/divisoes" element={<AuthGuard><AppLayout><DivisoesPage /></AppLayout></AuthGuard>} />
      <Route path="/cadastros/gerentes" element={<AuthGuard><AppLayout><GerentesPage /></AppLayout></AuthGuard>} />
      <Route path="/cadastros/situacoes" element={<AuthGuard><AppLayout><SituacoesPage /></AppLayout></AuthGuard>} />
      <Route path="/cadastros/analises" element={<AuthGuard><AppLayout><AnalisesPage /></AppLayout></AuthGuard>} />
      <Route path="/cadastros/estrategias" element={<AuthGuard><AppLayout><EstrategiasPage /></AppLayout></AuthGuard>} />
      <Route path="/cadastros/escopos" element={<AuthGuard><AppLayout><EscoposPage /></AppLayout></AuthGuard>} />
      <Route path="/cadastros/fontes" element={<AuthGuard><AppLayout><FontesPage /></AppLayout></AuthGuard>} />
      <Route path="/cadastros/riscos-padrao" element={<AuthGuard><AppLayout><RiscosPadraoListPage /></AppLayout></AuthGuard>} />
      <Route path="/cadastros/riscos-padrao/:id" element={<AuthGuard><AppLayout><RiscosPadraoDetailPage /></AppLayout></AuthGuard>} />
      <Route path="/cadastros/categorias" element={<AuthGuard><AppLayout><CategoriasPage /></AppLayout></AuthGuard>} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <LocaleProvider>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </LocaleProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}