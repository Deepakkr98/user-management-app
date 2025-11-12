import React, { useEffect, useState } from "react";
import { getUsers } from "./api";
import Spinner from "./Spinner";
import "./UserList.css";
import UserCard from "./UserCard";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsers().then((data) => {
      setUsers(data);
      setLoading(false);
    });
  }, []);

  return (
    <div className="user-list">
      <h1>All Users</h1>
      {loading ? (
        <Spinner />
      ) : (
        <div className="card-container">
          {users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </div>
  );
};

export default UserList;
