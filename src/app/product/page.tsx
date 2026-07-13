import React from "react";
import ProductCard from "./product-card/ProductCard";

export const dynamic = "force-dynamic";

export default async function ProductList() {
  const productsResponse = await fetch(
    "https://fakestoreapi.com/products",
    {
      cache: "no-store",
    }
  );

  const products = await productsResponse.json();

  const categoryResponse = await fetch(
    "https://fakestoreapi.com/products/categories",
    {
      cache: "no-store",
    }
  );

  const newCategories = await categoryResponse.json();

  return (
    <>
      <div className="container-fluid m-3">
        <div className="row">

          {/* LEFT SIDEBAR */}
          <div className="col-md-2 col-lg-2 pl-2">
            <h6 className="fw-bold">Categories</h6>

            {newCategories.map((category: string) => (
              <div key={category} className="form-check">
                <input 
                  className="form-check-input" 
                  type="checkbox" 
                />
                {category}
              </div>
            ))}

            <hr />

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
                <ProductCard 
                  key={p.id} 
                  product={p} 
                />
              ))}

            </div>
          </div>

        </div>
      </div>
    </>
  );
}