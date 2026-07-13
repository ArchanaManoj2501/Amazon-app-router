"use client";
import { useDispatch, useSelector } from "react-redux";
import {
  addToCart,
  clearCart,
  decrementQuantity,
  removeFromCart,
} from "./CartSlice";
import { useRouter } from "next/navigation";

function Cart() {
  // Getting the cart data
  const cartItems = useSelector((state: any) => state.cart.cartItems);
  const dispatch = useDispatch();

  const router = useRouter();

  function BackToHome() {
    router.push("/");
  }

  return (
    <div className="container mt-4">
      {cartItems.length > 0 ? (
        <>
          <h3 className="mb-4">
            Shopping Cart <i className="bi bi-shop-window"></i>
          </h3>
          {/* Checking if any item there in cart */}

          <div className="d-flex justify-content-between mb-3">
            {/* Displaying total items in cart */}
            <span className="fw-bold align-self-center">
              Total {cartItems.length} items
            </span>
            {/* Clear Cart Button */}
            <button
              className="btn btn-danger"
              onClick={() => dispatch(clearCart())}
            >
              Clear Cart
            </button>
          </div>

          {/* Listing Cart Items */}
          {cartItems.map((item: any) => (
            <div
              key={item.id}
              className="d-flex border rounded p-3 mb-3 shadow-sm align-items-center gap-4"
            >
              {/* Product Image */}
              <div style={{ width: "120px" }}>
                <img
                  src={item.images?.[0]}
                  alt={item.title}
                  style={{ width: "100%", objectFit: "contain" }}
                />
              </div>

              {/* Product Details */}
              <div className="flex-grow-1">
                <h5 className="mb-1">{item.title}</h5>
                <h6 className="mb-1">₹ {item.price}</h6>

                <p className="mb-1 text-success" style={{ fontSize: "14px" }}>
                  In Stock
                </p>

                <p className="mb-1" style={{ fontSize: "13px" }}>
                  Eligible for FREE delivery
                </p>

                <div className="d-flex align-items-center mt-2">
                  {item.quantity > 1 ? (
                    <button
                      className="btn btn-sm btn-light border"
                      onClick={() => dispatch(decrementQuantity(item.id))}
                    >
                      {"-"}
                    </button>
                  ) : (
                    <button
                      className="btn btn-sm btn-light border"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  )}
                  <span className="mx-2">{item.quantity}</span>
                  <button
                    className="btn btn-sm btn-light border"
                    onClick={() => dispatch(addToCart(item))}
                  >
                    +
                  </button>
                  {item.quantity > 1 && (
                    <button
                      className="btn btn-sm btn-outline-danger border ms-2"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </>
      ) : (
        <div
          className="d-flex justify-content-center align-items-center"
          style={{ height: "70vh" }}
        >
          <div
            className="card shadow border-0 p-4 text-center"
            style={{ width: "450px", minHeight: "400px", borderRadius: "12px" }}
          >
            <div className="card-body">
              <i
                className="bi bi-cart-x text-secondary mb-3"
                style={{ fontSize: "60px" }}
              ></i>

              <h4 className="fw-bold mb-2">Your cart is empty</h4>

              <p className="text-muted mb-4">
                Looks like you haven’t added anything yet.
              </p>

              <button className="btn btn-warning px-4" onClick={BackToHome}>
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Cart;
