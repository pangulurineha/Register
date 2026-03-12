import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ParticlesBackground from "./components/ParticlesBackground";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Students from "./pages/Students";
import Success from "./pages/Success";

function App() {
  return (
  <>
<ParticlesBackground />

<BrowserRouter>
<Navbar />

<Routes>
<Route path="/" element={<Home />} />
<Route path="/register" element={<Register />} />
<Route path="/students" element={<Students />} />
<Route path="/success" element={<Success />} />
</Routes>

</BrowserRouter>

</>
  );
}

export default App;