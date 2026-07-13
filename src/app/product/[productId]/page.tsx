import AddToCartButton from "@/app/components/AddToCartButton";

export const dynamic = "force-dynamic";

export default async function ProductDetail(props: any) {
  const params = await props.params;
  const productId = params.productId;

  const response = await fetch(
    `https://fakestoreapi.com/products/${productId}`,
    {
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error("Failed to fetch product details");
  }

  const product = await response.json();

  return (
    <>
      <div className="container" style={{ margin: "120px" }}>
        <div className="row g-4">

          {/* PRODUCT IMAGE SECTION */}
          <div className="col-md-5">
            <div className="border p-3 rounded shadow-sm">
              <img
                src={product.image}
                className="img-fluid"
                alt={product.title}
              />
            </div>
          </div>

          {/* PRODUCT DETAILS SECTION */}
          <div className="col-md-7">
            <span>{product.category}</span>
            <br />

            <h3>{product.title}</h3>

            <p className="text-muted">
              {product.description}
            </p>

            <h4 className="text-success">
              ₹{product.price}
            </h4>

            <p>
              ⭐⭐⭐⭐☆ ({product?.rating?.rate} ratings)
            </p>

            <p>
              Count : {product?.rating?.count}
            </p>

            <AddToCartButton product={product} />

          </div>

        </div>
      </div>
    </>
  );
}