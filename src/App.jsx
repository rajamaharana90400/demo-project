import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./auth/pages/login";
import Register from "./auth/pages/register";
import Home from "./auth/pages/Home";
import ErrorPage from "./error/ErrorPage";
import { AuthProvider } from "./auth/services/auth.context.jsx";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/Home" element={<Navigate to="/home" replace />} />
          <Route path="/login" element={<Login />} />
          <Route path="/Login" element={<Navigate to="/login" replace />} />
          <Route path="/register" element={<Register />} />
          <Route path="/Register" element={<Navigate to="/register" replace />} />
          <Route path="*" element={<ErrorPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
