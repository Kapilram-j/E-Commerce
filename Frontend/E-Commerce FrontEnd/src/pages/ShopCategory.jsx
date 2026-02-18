import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import dropdown_icon from "../Assets/dropdown_icon.png";
import Item from "../Component/Item";
import "../Css/ShopCategory.css";
import search_icon from "../Assets/search_icon.png";
const ShopCategory = (props) => {
  const [filteredProducts, setFilteredProducts] = useState([]);
  let { all_product } = useContext(ShopContext);
  let [filter, setFilter] = useState("");
  useEffect(() => {
    if (filter.trim() === "") {
      setFilteredProducts(all_product);
    } else {
      const result = all_product.filter(
        (product) =>
          product.name.toLowerCase().includes(filter.toLowerCase()) ||
          product.category.toLowerCase().includes(filter.toLowerCase()),
      );
      setFilteredProducts(result);
    }
  }, [filter, all_product]);

  return (
    <div className="shopcategory">
      <img className="shopcategory-banner" src={props.banner} alt="banner" />
      <div className="filter-product">
        <div className="input-div">
          <input
            type="text"
            placeholder="Search for Products"
            onChange={(e) => {
              setFilter(e.target.value);
            }}
          />
          <img src={search_icon} alt="search_icon" className="search-icon" />
        </div>
      </div>
      {filteredProducts.length === 0 ? (
        <h3>No Products Found...</h3>
      ) : (
        <div className="shopcategory-products">
          {filteredProducts.map((items, i) => {
            if (items.category == props.category) {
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
            }
          })}
        </div>
      )}
    </div>
  );
};

export default ShopCategory;
