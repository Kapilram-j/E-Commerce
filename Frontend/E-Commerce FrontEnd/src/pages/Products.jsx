import { useContext, useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ShopContext } from "../Context/ShopContext";
import cart_icon from "../Assets/cart_icon.png";
import "../Css/products.css";
import Popular from "../Component/Popular";
import { addItem } from "../store/cartSlice";
import { useDispatch } from "react-redux";
import edit_icon from "../Assets/icons8-hand-with-pen-writing-94.png";
import delete_icon from "../Assets/icons8-waste-94.png";
import axios from "axios";
const Products = () => {
  let { all_product, setAllProduct, user } = useContext(ShopContext);
  const { productId } = useParams();
  const [product, serProduct] = useState(null);
  const role = localStorage.getItem("role");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const sizes = ["S", "M", "L", "XL", "XXL"];
  const [selectedSize, setSelectedSize] = useState(null);
  useEffect(() => {
    if (!productId || !token) return;
    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/${role == "USER" ? "user" : "admin"}/product/${productId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        serProduct(res.data);
        setSelectedSize(res.data.size || null); // safe default
      } catch (error) {
        console.error(error);
      }
    };
    fetchProduct();
  }, [productId, token, role]);
  const Star = ({ type }) => {
    let color = "gold";
    if (type === "full") {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill={color}
          viewBox="0 0 16 16"
        >
          <path d="M3.612 15.443c-.386.198-.824-.149-.746-.592l.83-4.73L.173 6.765c-.329-.314-.158-.888.283-.95l4.898-.696L7.538.792c.197-.39.73-.39.927 0l2.184 4.327 4.898.696c.441.062.612.636.282.95l-3.522 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256z" />
        </svg>
      );
    }
    if (type === "half") {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill={color}
          className="bi bi-star-half"
          viewBox="0 0 16 16"
        >
          <path d="M5.354 5.119 7.538.792A.52.52 0 0 1 8 .5c.183 0 .366.097.465.292l2.184 4.327 4.898.696A.54.54 0 0 1 16 6.32a.55.55 0 0 1-.17.445l-3.523 3.356.83 4.73c.078.443-.36.79-.746.592L8 13.187l-4.389 2.256a.5.5 0 0 1-.146.05c-.342.06-.668-.254-.6-.642l.83-4.73L.173 6.765a.55.55 0 0 1-.172-.403.6.6 0 0 1 .085-.302.51.51 0 0 1 .37-.245zM8 12.027a.5.5 0 0 1 .232.056l3.686 1.894-.694-3.957a.56.56 0 0 1 .162-.505l2.907-2.77-4.052-.576a.53.53 0 0 1-.393-.288L8.001 2.223 8 2.226z" />
        </svg>
      );
    }

    if (type === "empty") {
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill={color}
          className="bi bi-star"
          viewBox="0 0 16 16"
        >
          <path d="M2.866 14.85c-.078.444.36.791.746.593l4.39-2.256 4.389 2.256c.386.198.824-.149.746-.592l-.83-4.73 3.522-3.356c.33-.314.16-.888-.282-.95l-4.898-.696L8.465.792a.513.513 0 0 0-.927 0L5.354 5.12l-4.898.696c-.441.062-.612.636-.283.95l3.523 3.356-.83 4.73zm4.905-2.767-3.686 1.894.694-3.957a.56.56 0 0 0-.163-.505L1.71 6.745l4.052-.576a.53.53 0 0 0 .393-.288L8 2.223l1.847 3.658a.53.53 0 0 0 .393.288l4.052.575-2.906 2.77a.56.56 0 0 0-.163.506l.694 3.957-3.686-1.894a.5.5 0 0 0-.461 0z" />
        </svg>
      );
    }

    return null;
  };

  const deleteProduct = async (id) => {
    const ConformDelete = window.confirm(
      "Are you sure you want to delete this product?",
    );

    if (!ConformDelete) return;

    try {
      let response = await axios.delete(
        `http://localhost:8080/api/admin/product/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      setAllProduct((prev) => prev.filter((item) => item.id !== id));
      alert(response.data);
      navigate("/");
    } catch (error) {
      alert(error.message);
    }
  };

  const editProduct = (id) => {
    navigate("/newProduct", {
      state: {
        mode: "EDIT",
        product: product,
      },
    });
  };

  const Rating = () => {
    const full = Math.floor(Number(product.ratings.rating));
    const half = Number(product.ratings.rating) % 1 >= 0.5;
    const empty = 5 - Math.ceil(Number(product.ratings.rating));
    return (
      <>
        {[1, 2, 3, 4, 5].map((i) => {
          if (i <= full) {
            return <Star key={i} type="full" />;
          }
          if (i === full + 1 && half) {
            return <Star key={i} type="half" />;
          }
          return <Star key={i} type="empty" />;
        })}
      </>
    );
  };
  let relatedProducts = useMemo(() => {
    if (!product) return [];
    return all_product
      .filter(
        (item) =>
          item && item.category === product.category && item.id != productId,
      )
      .slice(0, 4);
  }, [all_product, product]);

  const dispatch = useDispatch();

  function addToCart(product, selectedSize) {
    if (!user?.id) return;
    dispatch(addItem({ ...product, userId: user.id, size: selectedSize }));
  }
  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div className="products">
      <div className="product-display">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details">
          <p className="product-name">{product.name}</p>
          <p className="product-description">{product.description}</p>

          <div className="item-prices">
            <div className="item-price-new">${product.newPrice}</div>
            <div className="item-price-old">${product.oldPrice}</div>
          </div>
          {role == "USER" && (
            <>
              <div className="rating-row">
                {product.ratings && <Rating />}
                <span className="product-review">
                  ( {product.ratings.reviews} reviews)
                </span>
              </div>
              <div className="size-box">
                <p className="size-title">Select Size</p>

                <div className="size-options">
                  {sizes.map((s) => (
                    <button
                      key={s}
                      className={`size-btn ${selectedSize === s ? "active" : ""}`}
                      onClick={() => setSelectedSize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div className="add-to-cart">
                <button
                  onClick={() => {
                    addToCart(product, selectedSize);
                  }}
                >
                  Add to cart
                  <img src={cart_icon} alt="cart icon" />
                </button>
              </div>
            </>
          )}
          {role == "ADMIN" && (
            <div className="button-div">
              <img
                src={edit_icon}
                alt="edit-icon"
                onClick={() => {
                  editProduct(product.id);
                }}
              />
              <img
                src={delete_icon}
                alt="delete-icon"
                onClick={() => {
                  deleteProduct(product.id);
                }}
              />
            </div>
          )}
        </div>
      </div>
      <Popular title="Related Products" products={relatedProducts} />
    </div>
  );
};

export default Products;
