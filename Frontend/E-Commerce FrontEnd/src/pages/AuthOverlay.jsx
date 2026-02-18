import { useState } from "react";
import Login from "./login";
import Register from "./register";
import "../Css/AuthOverlay.css";

const AuthOverlay = ({ setIsAuthenticated }) => {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="auth-overlay">
      <div className="auth-box">
        {showLogin ? (
          <Login
            switchToRegister={() => setShowLogin(false)}
            setIsAuthenticated={setIsAuthenticated}
          />
        ) : (
          <Register
            switchToLogin={() => setShowLogin(true)}
            setIsAuthenticated={setIsAuthenticated}
            mode="register"
          />
        )}
      </div>
    </div>
  );
};

export default AuthOverlay;
