"use client";

import { useDispatch } from "react-redux";
import { addToCart } from "../cart/CartSlice";

export default function AddToCartButton({ product }: { product: any }) {
  const dispatch = useDispatch();

  function handleAddToCart() {
    dispatch(
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
      })
    );

    alert("Product added to Cart!!");
  }

  return (
    <button
      className="btn btn-warning me-2"
      onClick={handleAddToCart}
    >
      Add to Cart
    </button>
  );
}