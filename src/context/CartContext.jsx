import axios from "axios";
import React, { createContext, useContext } from "react";
import { Auth } from "./AuthContext";
import toast from "react-hot-toast";

export let Cart = createContext();
const CartContext = ({ children }) => {
  let { user } = useContext(Auth);
  let addToCart = async (course) => {
    let payload = { ...course, userId: user.id };

    let alreadyAdded = await axios.get(
      `http://localhost:3000/cart?id=${course.id}&userId=${user.id}`
    );
    if (alreadyAdded.data.length > 0) {
      toast.error("Already Added to the cart");
    } else {
      let res = await axios.post(`http://localhost:3000/cart`, payload);
      console.log(res);
      toast.success("Added to cart successfully");
    }
  };

  return <Cart.Provider value={{ addToCart }}>{children}</Cart.Provider>;
};

export default CartContext;
