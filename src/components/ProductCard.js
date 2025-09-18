import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white shadow-lg rounded-2xl p-4 flex flex-col items-center">
      <img src={product.image} alt={product.name} className="w-40 h-40 object-cover" />
      <h2 className="mt-2 text-lg font-bold">{product.name}</h2>
      <p className="text-gray-700">₹{product.price}</p>
      <div className="flex gap-2 mt-2">
        <Link
          to={`/product/${product.id}`}
          className="bg-blue-500 text-white px-3 py-1 rounded-xl"
        >
          View
        </Link>
        <button
          onClick={() => addToCart(product)}
          className="bg-green-500 text-white px-3 py-1 rounded-xl"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
