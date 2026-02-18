import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const ViewProfile = () => {
  let [user, setUser] = useState([]);
  let { id } = useParams();
  let navigate = useNavigate();

  useEffect(() => {
    async function fetchUserProfile() {
      try {
        const token = localStorage.getItem("token");
        let res = await axios.get(
          `http://localhost:8080/api/admin/user/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        setUser(res.data);
      } catch (error) {
        console.log(error);
      }
    }
    fetchUserProfile();
  }, []);
  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <h2 className="profile-title">{user.name} </h2>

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
            onClick={() => navigate(`/viewOrder/${id}`)}
          >
            View Order History
          </button>
        </div>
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

export default ViewProfile;
