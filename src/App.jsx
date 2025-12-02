import { BrowserRouter, Route, Routes } from "react-router-dom"
import Home from "./pages/home/Home"
import Buy from "./pages/buy/Buy";
import Sell from "./pages/sell/Sell";
import Agent from "./pages/agents/Agents";
import Top10Ad from "./pages/top10ad/Top10Ad";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/buy" element={<Buy />} />
        <Route path="/sell" element={<Sell />} />
        <Route path="/agent" element={<Agent />} />
        <Route path="/ad/:numberAd" element={<Top10Ad/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App
