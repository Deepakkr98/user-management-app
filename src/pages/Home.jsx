import React, { useState, useEffect } from "react";
import { getUsers, createUser, updateUser, deleteUser } from "../api";
import UserCard from "../components/UserCard";
import UserForm from "../components/UserForm";
import Spinner from "../components/Spinner";

function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    setLoading(true);
    getUsers()
      .then(setUsers)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleCreate = async (data) => {
    setLoading(true);
    try {
      const newUser = await createUser(data);
      setUsers([newUser, ...users]);
      setCreating(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (data) => {
    setLoading(true);
    try {
      const updated = await updateUser(editingUser.id, data);
      setUsers(users.map((u) => (u.id === editingUser.id ? updated : u)));
      setEditingUser(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    setLoading(true);
    try {
      await deleteUser(id);
      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>User Management</h1>

      <button className="btn create" onClick={() => setCreating(!creating)}>
        {creating ? "Close Form" : "Add User"}
      </button>

      {error && <div className="error">{error}</div>}

      {creating && (
        <UserForm
          onSubmit={handleCreate}
          onCancel={() => setCreating(false)}
        />
      )}

      {editingUser && (
        <UserForm
          initialData={editingUser}
          onSubmit={handleUpdate}
          onCancel={() => setEditingUser(null)}
        />
      )}

      {loading ? (
        <Spinner />
      ) : (
        <div className="grid">
          {users.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onEdit={setEditingUser}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
