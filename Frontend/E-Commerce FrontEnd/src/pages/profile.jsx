import { useContext } from "react";
import "../Css/Profile.css";
import { ShopContext } from "../Context/ShopContext";
import { useNavigate } from "react-router-dom";

const Profile = ({ setIsAuthenticated }) => {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();
  const { user, loading } = useContext(ShopContext);

  const logout = () => {
    localStorage.removeItem("token");
    setIsAuthenticated(false);
  };

  if (loading) {
    return (
      <div className="profile-state">
        <div className="loader"></div>
        <p>Fetching user...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="profile-state">
        <p>No user logged in</p>
      </div>
    );
  }

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <h2 className="profile-title">My Profile</h2>

        <div className="profile-info">
          <ProfileRow label="Name" value={user.name} />
          <ProfileRow label="Email" value={user.email} />
          <ProfileRow label="Mobile" value={user.mobile} />
          <ProfileRow label="Gender" value={user.gender} />
          <ProfileRow label="Age" value={user.age} />
          <ProfileRow label="Address" value={user.address} />
        </div>

        <div className="profile-actions">
          <button
            className="btn primary"
            onClick={() => navigate("/profile/update")}
          >
            Edit Profile
          </button>
          <button className="btn danger" onClick={logout}>
            Logout
          </button>
          {role == "USER" && (
            <button
              className="btn outline"
              onClick={() => navigate("/myOrders")}
            >
              My Orders
            </button>
          )}
        </div>

        {role === "ADMIN" && (
          <div className="admin-section">
            <h4>Admin Actions</h4>

            <div className="profile-actions">
              <button
                className="btn outline"
                onClick={() =>
                  navigate("/newProduct", { state: { mode: "ADD" } })
                }
              >
                Add Product
              </button>
              <button
                className="btn outline"
                onClick={() => navigate("/users")}
              >
                Users
              </button>
              <button
                className="btn outline"
                onClick={() => navigate("/adminOrders")}
              >
                Orders
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const ProfileRow = ({ label, value }) => (
  <div className="profile-row">
    <span>{label}</span>
    <p>{value}</p>
  </div>
);

export default Profile;
