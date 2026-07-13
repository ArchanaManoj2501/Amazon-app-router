import { ServiceBase } from "./ServiceBase";

export class CategoryService extends ServiceBase {
  // To fetch all categories
  static getCategories = async () => {
    //var productResponse = await fetch(`${this.API_URL}/products`);
    var categoryResponse = await fetch(this.getUrl("/products/categories"), {
      method: "GET",
      cache: "no-store", // CRITICAL for SSR on Vercel
      headers: {
        Accept: "application/json",
        "User-Agent": "Next.js Server", // VERY IMPORTANT
      },
    });
    if (!categoryResponse.ok) {
      throw new Error(`Categories API error: ${categoryResponse.status}`);
    }
    var categories = await categoryResponse.json();
    return categories;
  };
}
