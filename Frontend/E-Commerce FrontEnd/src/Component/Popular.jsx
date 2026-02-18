import { useContext } from "react";
import { ShopContext } from "../Context/ShopContext.jsx";
import Item from "./Item.jsx";
import "../Css/Popular.css";
const Popular = ({ title, products }) => {
  let { all_product } = useContext(ShopContext);
  let data_product = all_product.filter(
    (items) => items.category == "women" && items.popular,
  );

  const displayProducts = products || data_product;

  return (
    <div className="popular">
      <h1>{title || "POPULAR IN WOMEN"}</h1>
      <hr />
      <div className="popular-items">
        {displayProducts.map((items, i) => {
          return (
            <Item
              key={i}
              id={items.id}
              name={items.name}
              image={items.image}
              new_price={items.newPrice}
              old_price={items.oldPrice}
              category={items.category}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Popular;
