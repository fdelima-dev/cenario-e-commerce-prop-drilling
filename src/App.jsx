import { useState } from "react";
import Layout from "./components/Layout";

function App() {
  const [user] = useState({ name: "Ana" });
  const [cart, setCart] = useState([]);

  function addToCart(product) {
    setCart([...cart, product]);
  }

  return (
    <Layout
      user={user}
      cart={cart}
      addToCart={addToCart}
    />
  );
}

export default App;