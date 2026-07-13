"use client";

import { useSelector } from "react-redux";

export default function CartCount() {
  const count = useSelector((state: any) => state.cart.cartItems.length);

  return <span className="badge bg-danger">{count}</span>;
}
