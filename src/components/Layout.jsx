import Header from "./Header";
import Main from "./Main";
import Footer from "./Footer";

function Layout({ user, cart, addToCart }) {
  return (
    <>
      <Header user={user} />
      <Main addToCart={addToCart} />
      <Footer cart={cart} />
    </>
  );
}

export default Layout;
