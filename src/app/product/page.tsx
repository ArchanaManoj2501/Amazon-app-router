import React from "react";
import { ProductService } from "../services/ProductService";
import { CategoryService } from "../services/CategoryService";
import ProductCard from "./product-card/ProductCard";

export const dynamic = "force-dynamic";

export default async function ProductList() {
  let products = [];
  let newCategories = [];

  try {
    products = await ProductService.getProducts();
    console.log("Products loaded:", products);
  } catch (error) {
    console.log("PRODUCT ERROR:", error);
  }

  // try {
  //   newCategories = await CategoryService.getCategories();
  //   console.log("Categories loaded:", newCategories);
  // } catch (error) {
  //   console.log("CATEGORY ERROR:", error);
  // }

  return (
    <>
      <div className="container-fluid m-3">
        <div className="row">
          {/* LEFT SIDEBAR */}
          <div className="col-md-2 col-lg-2 pl-2">
            {/* <h6 className="fw-bold">Categories</h6> */}
            {/* {newCategories.map((category: string) => (
              <div key={category} className="form-check">
                <input className="form-check-input" type="checkbox" />
                {category}
              </div>
            ))} */}
            {/* <hr /> */}
            <h6 className="fw-bold">Popular Shopping Ideas</h6>
            <p className="mb-1">All Discounts</p>
            <p className="mb-1">Buy More, Save More</p>
            <p className="mb-1">Coupons</p>
            <p className="mb-1">Today's Deals</p>
            <hr />
            <h6>Customer Review</h6>
            ⭐⭐⭐⭐ & up <br />
            ⭐⭐⭐ & up
          </div>

          {/* PRODUCT LIST */}
          <div className="col-md-10 col-lg-10">
            <div className="row g-2 pt-2">
              {products.map((p: any) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
