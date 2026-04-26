import { Link } from 'react-router-dom';
import { useStore } from '../context/Store.jsx';

function Navbar() {
  const { cart } = useStore();

  return (
    <nav>
      <Link to="/">Home</Link> |
      <Link to="/cart">Cart ({cart.length})</Link>
    </nav>
  );
}

export default Navbar;