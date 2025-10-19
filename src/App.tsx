import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomeLayout from "./layouts/HomeLayout";
import Home from "./pages/Home";
import NuevaVenta from "./pages/NuevaVenta";

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeLayout />}>
            <Route index element={<Home />} />
            <Route path="/nueva-venta" element={<NuevaVenta />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
