import React, { useContext, useEffect } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import "../Css/NewProduct.css";
import { useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import { useLocation, useNavigate } from "react-router-dom";

const schema = yup.object({
  name: yup.string().required("Product Name is required"),
  category: yup.string().required("Category is required"),
  size: yup.string().required("Size is required"),
  description: yup
    .string()
    .required("Description is required")
    .min(10, "Minimum 10 characters"),
  newPrice: yup
    .number()
    .typeError("New Price must be a number")
    .required("New Price is required")
    .positive(),
  oldPrice: yup
    .number()
    .typeError("Old Price must be a number")
    .required("Old Price is required")
    .positive(),
  rating: yup
    .number()
    .typeError("Rating must be a number")
    .min(0)
    .max(5)
    .required("Rating is required"),
  reviews: yup
    .number()
    .typeError("Reviews must be a number")
    .min(0)
    .required("Reviews is required"),
  isPopular: yup.boolean(),
  isNewCollection: yup.boolean(),
});

const NewProduct = () => {
  let location = useLocation();
  let mode = location.state.mode;
  let product = location.state.product;

  const [imageBase64, setImageBase64] = useState(product?.image || "");
  let { setAllProduct } = useContext(ShopContext);
  const navigate = useNavigate();
  const toBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const base64 = await toBase64(file);
      setImageBase64(base64);
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      isPopular: false,
      isNewCollection: false,
    },
  });

  const onSubmit = async (data) => {
    try {
      const token = localStorage.getItem("token");

      const payload = {
        ...data,
        image: imageBase64,
        ratings: {
          rating: data.rating,
          reviews: data.reviews,
        },
      };

      if (mode === "ADD") {
        const response = await axios.post(
          "http://localhost:8080/api/admin/products/new",
          payload,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        setAllProduct((prev) => [...prev, response.data]);

        alert("Product added successfully");
        navigate("/");
        reset();
      } else {
        const response = await axios.put(
          `http://localhost:8080/api/admin/product/${product.id}`,
          payload,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );

        setAllProduct((prev) =>
          prev.map((p) => (p.id === product.id ? response.data : p)),
        );

        alert("Product Updated successfully");
        navigate(`/${product.category}`);
        reset();
      }
    } catch (error) {
      console.error(error);
      alert(error.response?.data || "Operation failed");
    }
  };

  useEffect(
    () => {
      if (mode == "EDIT" && product) {
        reset({
          image: product.image,
          name: product.name,
          category: product.category,
          size: product.size,
          description: product.description,
          newPrice: product.newPrice,
          oldPrice: product.oldPrice,
          rating: product.ratings.rating,
          reviews: product.ratings.reviews,
          isPopular: Boolean(product.popular),
          isNewCollection: Boolean(product.newCollection),
        });
      } else {
        reset({});
      }
    },
    location.state,
    reset,
  );

  return (
    <form className="new-product" onSubmit={handleSubmit(onSubmit)}>
      <input type="file" accept="image/*" onChange={handleImageChange} />

      {imageBase64 && (
        <img
          src={imageBase64}
          alt="preview"
          style={{ width: "120px", marginTop: "10px" }}
        />
      )}

      <input placeholder="Product Name" {...register("name")} />
      {errors.name && <p className="error">{errors.name.message}</p>}

      <select {...register("category")}>
        <option value="">Select Category</option>
        <option value="men">Men</option>
        <option value="women">Women</option>
        <option value="kid">Kid</option>
      </select>
      {errors.category && <p className="error">{errors.category.message}</p>}

      <select {...register("size")}>
        <option value="S">S</option>
        <option value="M">M</option>
        <option value="L">L</option>
        <option value="XL">XL</option>
        <option value="XXL">XXL</option>
      </select>
      {errors.size && <p className="error">{errors.size.message}</p>}

      <input placeholder="Description" {...register("description")} />
      {errors.description && (
        <p className="error">{errors.description.message}</p>
      )}

      <input type="number" placeholder="New Price" {...register("newPrice")} />
      {errors.newPrice && <p className="error">{errors.newPrice.message}</p>}

      <input type="number" placeholder="Old Price" {...register("oldPrice")} />
      {errors.oldPrice && <p className="error">{errors.oldPrice.message}</p>}

      <input
        type="number"
        placeholder="Rating"
        step="0.1"
        min="0"
        max="5"
        {...register("rating")}
      />
      {errors.rating && <p className="error">{errors.rating.message}</p>}

      <input type="number" placeholder="Reviews" {...register("reviews")} />
      {errors.reviews && <p className="error">{errors.reviews.message}</p>}

      <div className="checkbox-row">
        <label>
          <input type="checkbox" {...register("isPopular")} /> Popular
        </label>

        <label>
          <input type="checkbox" {...register("isNewCollection")} /> New
          Collection
        </label>
      </div>

      <button type="submit">
        {mode == "ADD" ? "Add Product" : "Update Product"}
      </button>
    </form>
  );
};

export default NewProduct;
