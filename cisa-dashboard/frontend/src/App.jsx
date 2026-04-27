import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Vulnerabilities from "./pages/Vulnerabilities";

const App = () => (
  <div className="min-h-screen bg-primary-950 text-slate-100">
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/vulnerabilities" element={<Vulnerabilities />} />
    </Routes>
  </div>
);

export default App;
