import "../Css/LoginSignUp.css";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { ShopContext } from "../Context/ShopContext";
import { useNavigate } from "react-router-dom";

const Register = ({ switchToLogin, mode }) => {
  const { user, setUser } = useContext(ShopContext);
  const navigate = useNavigate();
  const [accept, setAccept] = useState(false);

  const schema = yup.object().shape({
    name: yup
      .string()
      .required("Name is Required")
      .matches(
        /^[A-Z]([a-z]+|\.)?(?:[ .][A-Z][a-z]+)*$/,
        "First letter capital, min 3 letters",
      ),

    email: yup
      .string()
      .email("Enter valid Email")
      .required("Email is Required"),

    password:
      mode === "register"
        ? yup
            .string()
            .required("Password is Required")
            .min(6, "Minimum 6 characters required")
        : yup.string().notRequired(),

    mobile: yup
      .string()
      .required("Mobile number is required")
      .matches(/^[6-9]\d{9}$/, "Enter valid 10 digit mobile number"),

    gender: yup.string().required("Gender is required"),

    age: yup
      .number()
      .typeError("Age must be a number")
      .required("Age is Required")
      .min(12, "Minimum age must be 12"),

    address: yup.string().required("Address is required"),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: yupResolver(schema) });

  useEffect(() => {
    if (mode === "update" && user) {
      reset({
        name: user.name,
        email: user.email,
        mobile: user.mobile,
        gender: user.gender,
        age: user.age,
        address: user.address,
      });
    }
  }, [mode, user, reset]);

  const handleRegister = async (data) => {
    console.log(data);

    if (mode === "register" && !accept) {
      alert("Please Accept Our Terms & Conditions");
      return;
    }

    try {
      data.mobile = Number(data.mobile);

      if (mode === "register") {
        await axios.post("http://localhost:8080/api/auth/register", data, {
          headers: { "Content-Type": "application/json" },
        });
        alert("Registration Success");
        switchToLogin();
      } else {
        let response = await axios.put(
          "http://localhost:8080/api/user/update",
          data,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          },
        );
        setUser(response.data);
        alert("Updated Successfully");
        navigate("/profile");
      }
    } catch (error) {
      if (mode === "register") {
        alert("Registration Failed");
      } else {
        alert("Update Failed");
      }
    }
  };

  return (
    <div className={mode === "register" ? "loginsignup" : "update-mode"}>
      <div className="loginsignup-container">
        {mode === "register" ? <h1>Sign Up</h1> : <h1>Update Profile</h1>}

        <div className="loginsignup-fields">
          <input type="text" {...register("name")} placeholder="Your Name" />
          {errors.name && <p className="error">{errors.name.message}</p>}

          <input
            type="email"
            {...register("email")}
            placeholder="Email Address"
          />
          {errors.email && <p className="error">{errors.email.message}</p>}

          {mode === "register" && (
            <>
              <input
                type="password"
                {...register("password")}
                placeholder="Password"
              />
              {errors.password && (
                <p className="error">{errors.password.message}</p>
              )}
            </>
          )}

          <input
            type="text"
            {...register("mobile")}
            placeholder="Mobile Number"
          />
          {errors.mobile && <p className="error">{errors.mobile.message}</p>}

          <div className="gender-group">
            <label>Gender:</label>
            <label>
              <input type="radio" value="male" {...register("gender")} /> Male
            </label>
            <label>
              <input type="radio" value="female" {...register("gender")} />{" "}
              Female
            </label>
          </div>
          {errors.gender && <p className="error">{errors.gender.message}</p>}

          <input type="number" {...register("age")} placeholder="Age" />
          {errors.age && <p className="error">{errors.age.message}</p>}

          <textarea {...register("address")} placeholder="Address"></textarea>
          {errors.address && <p className="error">{errors.address.message}</p>}
        </div>

        <button onClick={handleSubmit(handleRegister)}>Continue</button>

        {mode === "register" && (
          <>
            <p className="loginsignup-login">
              Already have an account?
              <span onClick={switchToLogin}> Login here</span>
            </p>

            <div className="loginsignup-agree">
              <input type="checkbox" onChange={() => setAccept(!accept)} />
              <p>
                By continuing,i agree your to the terms of use & privacy polices
              </p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Register;
