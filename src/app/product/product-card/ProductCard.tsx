"use client";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { addToCart } from "../../cart/CartSlice";
import Image from "next/image";

export default function ProductCard(props: any) {
  var p = props.product;
  const dispatch = useDispatch();

  function onClickAddToCart() {
    dispatch(addToCart(p));
    alert("Product added to Cart!!");
  }

  return (
    <>
      <div className="col-6 col-md-4 col-lg-3">
        <div className="card h-100 border-0 shadow-sm">
          <p
            data-bs-toggle="tooltip"
            style={{ fontSize: "x-small" }}
            title="You're seeing this ad based on the product relevance to your search query."
          >
            Sponsored <i className="bi bi-info-circle"></i>
          </p>
          <Link href={"/product/" + p.id} className="text-decoration-none">
            <Image
              src={p.image}
              width={200}
              height={200}
              className="card-img-top p-3"
              alt={p.title}
            />
            <p className="p-text ps-3"> {p.title}</p>
          </Link>
          <div className="card-body">
            <p>300+ bought in past month</p>
            <p className="fw-bold">INR {p.price}</p>
            <span style={{ fontSize: "smaller", color: "blue" }}>
              +{p.id} other colors/patterns
            </span>
            <br />
            <span style={{ fontSize: "smaller" }}>
              Count : {p.rating.count}
            </span>
            <br />
            <span style={{ fontSize: "smaller" }}>
              Ratings : {p.rating.rate}
            </span>
            <br />
            <button className="btn btn-warning me-2" onClick={onClickAddToCart}>
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
