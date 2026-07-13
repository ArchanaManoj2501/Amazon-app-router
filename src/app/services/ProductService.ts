import { ServiceBase } from "./ServiceBase";

export class ProductService extends ServiceBase {
  // To fetch all products
  static getProducts = async () => {
    const productResponse = await fetch(this.getUrl("/products"), {
      method: "GET",
      cache: "no-store", // CRITICAL for SSR on Vercel
      headers: {
        Accept: "application/json",
        "User-Agent": "Next.js Server", // VERY IMPORTANT
      },
    });

    if (!productResponse.ok) {
      throw new Error(`Products API error: ${productResponse.status}`);
    }

    const products = await productResponse.json();

    return products;
  };
  // To fetch product details by id
  static getProductById = async (id: number) => {
    var productResponse = await fetch(this.getUrl("/products/" + id), {
      method: "GET",
      cache: "no-store", // CRITICAL for SSR on Vercel
      headers: {
        Accept: "application/json",
        "User-Agent": "Next.js Server", // VERY IMPORTANT
      },
    });
    if (!productResponse.ok) {
      throw new Error(`Categories API error: ${productResponse.status}`);
    }
    var product = await productResponse.json();
    return product;
  };
}
