import { BrowserRouter, Routes, Route } from "react-router-dom";
import Plans from "./pages/Plans";
import Register from "./pages/Register";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/user" element={<UserDashboard />} />

        <Route path="/plans" element={<Plans />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;