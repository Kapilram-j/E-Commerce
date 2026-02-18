import "../Css/NewCollections.css";
import Item from "./Item";
import { useContext } from "react";
import { ShopContext } from "../Context/ShopContext";
const NewCollections = () => {
  let { all_product } = useContext(ShopContext);

  return (
    <div className="new-collections">
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="collections">
        {all_product
          .filter((items) => items.newCollection)
          .map((items, i) => (
            <Item
              key={items.id}
              id={items.id}
              name={items.name}
              image={items.image}
              new_price={items.newPrice}
              old_price={items.oldPrice}
              category={items.category}
            />
          ))}
      </div>
    </div>
  );
};

export default NewCollections;
