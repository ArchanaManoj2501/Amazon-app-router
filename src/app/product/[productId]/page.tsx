import AddToCartButton from "@/app/components/AddToCartButton";
import { ProductService } from "@/app/services/ProductService";

export const dynamic = "force-dynamic";

export default async function ProductDetail(props: any) {
  const params = await props.params;
  const productId = params.productId;

  let product: any = null;

  try {
    product = await ProductService.getProductById(productId);
    console.log("Product loaded:", product);
  } catch (error) {
    console.log("PRODUCT ERROR:", error);
  }

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div className="container" style={{ margin: "120px" }}>
      <div className="row g-4">
        {/* PRODUCT IMAGE */}
        <div className="col-md-5">
          <div className="border p-3 rounded shadow-sm">
            <img
              src={product.images[0]}
              className="img-fluid"
              alt={product.title}
            />
          </div>
        </div>

        {/* PRODUCT DETAILS */}
        <div className="col-md-7">
          <span>{product.category}</span>

          <h3>{product.title}</h3>

          <p className="text-muted">{product.description}</p>

          <h4 className="text-success">₹{product.price}</h4>

          <p>⭐ {product.rating}</p>

          <p>Stock : {product.stock}</p>

          <AddToCartButton product={product} />
        </div>
      </div>
    </div>
  );
}
