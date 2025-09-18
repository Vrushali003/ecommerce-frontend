import React, { useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { products } from "../utils/product";
import { CartContext } from "../context/CartContext";
import Modal from "../components/Modal"; // <-- your modal component
const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
   const [isModalOpen, setIsModalOpen] = useState(false); // modal state

  // ✅ For now using dummy data (you can replace with API or context later)
  // const products = [
  //   {
  //     id: "1",
  //     name: "Classic T-Shirt",
  //     price: 599,
  //     description: "Soft cotton T-shirt, perfect for everyday wear.",
  //     image: "https://share.google/tfdZYiu4ZJ0Hud6CL",
  //   },
  //   {
  //     id: "2",
  //     name: "Running Shoes",
  //     price: 1999,
  //     description: "Lightweight running shoes for comfort and speed.",
  //     image: "https://share.google/E7I70Et4Q9NI4NFrd",
  //   },
  //   {
  //     id: "3",
  //     name: "Stylish Backpack",
  //     price: 1499,
  //     description: "Durable backpack with multiple compartments.",
  //     image: "https://share.google/DBqI3PW6PBbFYfghP",
  //   },
  // ];
const product = products.find((item) => item.id === id);

  if (!product) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <p className="text-xl text-gray-500">Product not found.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center items-start py-10">
      <div className="max-w-4xl w-full bg-white rounded-2xl shadow-lg p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Product Image */}
        <div className="flex justify-center items-center">
          <img
            src={product.image}
            alt={product.name}
            className="rounded-xl shadow-md w-full object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
            <p className="text-xl text-blue-600 font-semibold mt-2">
              ₹ {product.price}
            </p>
            <p className="text-gray-600 mt-4">{product.description}</p>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl shadow-md transition"  onClick={() => addToCart(product)}>
              Add to Cart
            </button>
            <button  onClick={() => setIsModalOpen(true)} className="border border-gray-400 hover:border-gray-600 text-gray-700 px-6 py-3 rounded-xl transition">
              Buy Now
            </button>
          </div>
        </div>

      </div>
       {/* Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h2 className="text-xl font-bold text-gray-800">Confirm Purchase</h2>
        <p className="mt-2 text-gray-600">
          Do you want to buy <span className="font-semibold">{product.name}</span> for ₹{product.price}?
        </p>
        <div className="flex gap-4 mt-4">
          <button
            onClick={() => {
              setIsModalOpen(false);
              alert("Proceeding to checkout..."); // Replace with actual checkout flow
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
          >
            Yes
          </button>
          <button
            onClick={() => setIsModalOpen(false)}
            className="border border-gray-400 hover:border-gray-600 px-4 py-2 rounded-lg"
          >
            Cancel
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default ProductDetails;
