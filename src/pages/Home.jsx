import products from "../data";

function Home({ setCart, cart }) {

  const addToCart = (item) => {
    setCart([...cart, item]);
    alert(item.name + " added to cart 🛒");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  color: "#fff",
  fontSize: "36px",
  fontWeight: "bold",
  background: "rgba(0, 0, 0, 0.6)",
  padding: "15px 25px",
  borderRadius: "15px",
  width: "fit-content",
  margin: "30px auto",
  boxShadow: "0 5px 15px rgba(0,0,0,0.5)",
  letterSpacing: "1px",
  textShadow: "2px 2px 10px black"
}}>
  🐟 Fresh Fish Store
</h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
        gap: "20px"
      }}>
        {products.map((item) => (
          <div key={item.id} style={{
            background: "white",
            padding: "10px",
            borderRadius: "10px",
            textAlign: "center"
          }}>
            <img 
            src={item.image} 
            alt={item.name} 
            width="100%" 
            height="150" 
            />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;