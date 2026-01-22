import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainLayout from "../src/layouts/MainLayout";
import Home from "../src/pages/Home";
import About from "../src/pages/About"; // ← About page import pannitu

const App = () => {
  return (
    <Router>
      <Routes>
        {/* MainLayout wrap */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />       {/* Home page */}
          <Route path="/about" element={<About />} /> {/* About page */}
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
