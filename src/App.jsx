import { Routes, Route, NavLink, Link, useParams, useNavigate } from "react-router";

function Home() {
  return <h1>🏠 Home Page</h1>;
}

function Contact() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>📞 Contact Page</h1>
      <button onClick={() => navigate("/")}>Home पर जाओ</button>
    </div>
  );
}

function Product() {
  return (
    <div>
      <h1>🛍️ Products</h1>
      <ul>
        <li><Link to="/product/1">Product 1</Link></li>
        <li><Link to="/product/2">Product 2</Link></li>
        <li><Link to="/product/3">Product 3</Link></li>
      </ul>
    </div>
  );
}

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  return (
    <div>
      <h1>🛍️ Product नंबर: {id}</h1>
      <button onClick={() => navigate(-1)}>⬅️ वापस जाओ</button>
    </div>
  );
}
function NotFound() {
  return <h1>😕 यह page नहीं मिला</h1>;
}

function menuStyle({ isActive }) {
  return {
    color: isActive ? "red" : "black",
    fontWeight: isActive ? "bold" : "normal",
  };
}

function App() {
  return (
    <div>
      <nav>
        <NavLink to="/" end style={menuStyle}>Home</NavLink> |{" "}
        <NavLink to="/contact" style={menuStyle}>Contact</NavLink> |{" "}
        <NavLink to="/product" style={menuStyle}>Product</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product" element={<Product />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default App;