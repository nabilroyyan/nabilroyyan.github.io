import { HashRouter, Route, Routes } from "react-router-dom";
import PortfolioPage from "./pages/PortfolioPage";
import Dashboard from "./admin/Dashboard";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/admin/*" element={<Dashboard />} />
        <Route path="*" element={<PortfolioPage />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
