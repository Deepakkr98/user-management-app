import React from "react";

function UserCard({ user, onEdit, onDelete }) {
  return (
    <div className="card">
      <h3>{user.name}</h3>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <div className="btn-group">
        <button onClick={() => onEdit(user)} className="btn edit">Edit</button>
        <button onClick={() => onDelete(user.id)} className="btn delete">Delete</button>
      </div>
    </div>
  );
}

export default UserCard;
