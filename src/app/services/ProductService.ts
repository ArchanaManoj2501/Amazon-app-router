import { ServiceBase } from "./ServiceBase";

export class ProductService extends ServiceBase {
  // To fetch all products
  static getProducts = async () => {
    //var productResponse = await fetch(`${this.API_URL}/products`);
    var productResponse = await fetch(this.getUrl("/products"));
    var products = await productResponse.json();
    return products;
  };
  //   To fetch product details by id
  static getProductById = async (id: number) => {
    var productResponse = await fetch(this.getUrl("/products/" + id));
    var product = await productResponse.json();
    return product;
  };
}
