import { useStore } from '../context/Store.jsx';

function Cart() {
  const { cart } = useStore();

  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div>
      <h1>Cart</h1>
      {cart.map((item, i) => (
        <div key={i}>
          <h3>{item.name}</h3>
          <p>₹{item.price} x {item.qty}</p>
        </div>
      ))}
      <h2>Total: ₹{total}</h2>
    </div>
  );
}

export default Cart;
