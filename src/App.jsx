import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AllRecipes from "./pages/AllRecipes";
import RecipeWithId from "./pages/RecipeWithId";
import Header from "./components/Header";
import Footer from "./components/Footer"; // 👈 Import Footer

// Dummy placeholder components
const Shop = () => <h1 className="text-center mt-10">Shop Page</h1>;
const Manual = () => <h1 className="text-center mt-10">Manual Page</h1>;
const Order = () => <h1 className="text-center mt-10">Order Page</h1>;

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="all-recipes" element={<AllRecipes />} />
        <Route path="recipe/:id" element={<RecipeWithId />} />
        <Route path="shop" element={<Shop />} />
        <Route path="manual" element={<Manual />} />
        <Route path="order" element={<Order />} />
      </Routes>
      <Footer /> {/* 👈 Footer will now show on every page */}
    </BrowserRouter>
  );
}

export default App;