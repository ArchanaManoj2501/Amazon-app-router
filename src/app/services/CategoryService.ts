import { ServiceBase } from "./ServiceBase";

export class CategoryService extends ServiceBase {
  // To fetch all categories
  static getCategories = async () => {
    //var productResponse = await fetch(`${this.API_URL}/products`);
    var categoryResponse = await fetch(this.getUrl("/products/categories"));
    var categories = await categoryResponse.json();
    return categories;
  };
}