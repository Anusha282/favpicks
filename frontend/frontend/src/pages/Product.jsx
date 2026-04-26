import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../api/axios';
import { useStore } from '../context/Store.jsx';

function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useStore();

  useEffect(() => {
    axios.get(`/products/${id}`)
      .then(res => setProduct(res.data))
      .catch(err => console.log(err));
  }, [id]);

  if (!product) return <h2>Loading...</h2>;
  return (
    <div>
      <h1>{product.name}</h1>
      <img src={product.image} width="200" />
      <p>{product.description}</p>
      <h3>₹{product.price}</h3>
      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
}

export default Product;