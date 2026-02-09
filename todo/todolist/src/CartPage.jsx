import React from "react";

function CartPage({ cart, setCart }) {
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Cart</h1>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {cart.map((item) => (
              <li
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  marginBottom: "15px",
                  border: "1px solid #ccc",
                  borderRadius: "10px",
                  padding: "10px",
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: "80px", height: "80px", objectFit: "contain", marginRight: "15px" }}
                />
                <div style={{ flexGrow: 1 }}>
                  <p style={{ margin: 0 }}>{item.title}</p>
                  <p style={{ margin: 0, fontWeight: "bold" }}>
                    ${item.price} × {item.quantity}
                  </p>
                </div>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </li>
            ))}
          </ul>
          <p>
            <strong>Total: ${totalPrice.toFixed(2)}</strong>
          </p>
        </div>
      )}
    </div>
  );
}

export default CartPage;
