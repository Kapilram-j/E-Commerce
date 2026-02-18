import axios from "axios";
import React, { useEffect, useState } from "react";
import "../Css/Users.css";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [filter, setFilter] = useState("");
  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  const API_URL = "http://localhost:8080/api/admin/users";

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(API_URL, {
          headers: { Authorization: `Bearer ${token}` },
        });

        setUsers(response.data);
        setFilteredUsers(response.data);
      } catch (error) {
        console.error("Error fetching users", error);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    if (filter.trim() === "") {
      setFilteredUsers(users);
    } else {
      const result = users.filter(
        (user) =>
          user.name.toLowerCase().includes(filter.toLowerCase()) ||
          user.email.toLowerCase().includes(filter.toLowerCase()),
      );
      setFilteredUsers(result);
    }
  }, [filter, users]);
  const disable = async (id, status) => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.patch(
        `http://localhost:8080/api/admin/user/${id}/${status ? "disable" : "activate"}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setUsers((prev) =>
        prev.map((user) =>
          user.id == id ? { ...user, isActive: !status } : user,
        ),
      );

      setFilteredUsers((prev) =>
        prev.map((user) =>
          user.id === id ? { ...user, isActive: !status } : user,
        ),
      );

      alert(`User ${status ? "Disabled" : "Activated"} Successfully`);
    } catch (error) {
      console.error(error);
      alert("Failed to disable user");
    }
  };

  return (
    <div className="user-lists">
      <h2>Users</h2>

      <div className="user-list-header">
        <p>Name</p>
        <p>Email</p>
        <p>Mobile</p>
        <p>Status</p>

        <input
          type="text"
          placeholder="Search user..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      {filteredUsers && filteredUsers.length === 0 && (
        <p className="no-users">No users found</p>
      )}

      {filteredUsers.map((user) => (
        <div key={user.id} className="user-row">
          <span>{user.name}</span>
          <span>{user.email}</span>
          <span>{user.mobile}</span>
          <span>{user.isActive ? "Active" : "Disabled"}</span>

          <div className="actions">
            <button
              className="view-btn"
              onClick={() => {
                navigate(`/viewProfile/${user.id}`);
              }}
            >
              View
            </button>
            <button
              className="disable-btn"
              onClick={() => {
                disable(user.id, user.isActive);
              }}
            >
              {user.isActive ? "Disable" : "Active"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Users;
