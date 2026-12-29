import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Company from "./pages/Company";
import Teen from "./pages/Teen";
import "./index.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Company />} />
        <Route path="/teen" element={<Teen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
