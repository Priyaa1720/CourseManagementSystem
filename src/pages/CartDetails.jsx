import React, { useContext, useEffect, useState } from "react";
import { Auth } from "../context/AuthContext";
import axios from "axios";
import CartCard from "./CartCard";

const CartDetails = () => {
  const { user } = useContext(Auth);
  const [cart, setCart] = useState([]);

  const getCartData = async () => {
    let res = await axios.get(
      `http://localhost:3000/cart?userId=${user?.id}`
    );
    setCart(res.data);
  };

  useEffect(() => {
    if (user?.id) getCartData();
  }, [user?.id]);

  const totalPrice = cart.reduce((sum, item) => sum + Number(item.price), 0);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT SECTION – CART ITEMS */}
        <div className="lg:col-span-2">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Shopping Cart
          </h2>

          {cart.length === 0 ? (
            <div className="bg-white rounded-lg p-6 text-center text-gray-500">
              Your cart is empty
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {cart.map((el) => (
                <CartCard key={el.id} {...el} />
              ))}
            </div>
          )}
        </div>

        {/* RIGHT SECTION – ORDER SUMMARY */}
        <div className="bg-white rounded-xl shadow-md p-6 h-fit sticky top-20">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Order Summary
          </h3>

          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>Items</span>
            <span>{cart.length}</span>
          </div>

          <div className="flex justify-between text-sm text-gray-600 mb-4">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between text-lg font-bold text-gray-800">
            <span>Total</span>
            <span className="text-green-600">
              ${totalPrice.toFixed(2)}
            </span>
          </div>

          <button
            className="mt-6 w-full rounded-lg bg-indigo-600 py-3 text-white font-semibold hover:bg-indigo-700 transition disabled:opacity-50"
            disabled={cart.length === 0}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartDetails;
