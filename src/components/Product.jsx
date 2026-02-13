function Product({ addToCart }) {
  const product = { id: 1, name: "Camiseta" };

  return (
    <>
      <h3>{product.name}</h3>
      <button onClick={() => addToCart(product)}>
        Adicionar ao carrinho
      </button>
    </>
  );
}

export default Product;
