import "../Css/LoginSignUp.css";
import { useForm } from "react-hook-form";
const Login = ({ switchToRegister, setIsAuthenticated }) => {
  const API_URL = "http://localhost:8080/api/auth";

  let {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleLogin = async (data) => {
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Login failed");
      }
      let result = await response.json();
      let role = result.role.substring(5);

      localStorage.setItem("token", result.token);
      localStorage.setItem("role", role);
      setIsAuthenticated(true);

      alert("Login Successfully");
      window.location.reload();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>Sign In</h1>
        <div className="loginsignup-fields">
          <input
            type="email"
            {...register("email", { required: "Email is Required" })}
            placeholder="Email Address"
          />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}
          <input
            type="password"
            {...register("password", { required: "PassWord is Required" })}
            placeholder="PassWord"
          />
          {errors.password && (
            <p style={{ color: "red" }}>{errors.password.message}</p>
          )}
        </div>
        <button onClick={handleSubmit(handleLogin)}>LOG IN</button>
        <p className="loginsignup-login">
          Don’t have an account?
          <span onClick={switchToRegister}> Register here</span>
        </p>
      </div>
    </div>
  );
};

export default Login;
