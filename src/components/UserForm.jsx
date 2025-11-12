import React, { useState, useEffect } from "react";

function UserForm({ initialData, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });

  useEffect(() => {
    if (initialData) setFormData(initialData);
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>{initialData ? "Edit User" : "Create User"}</h3>
      <input
        type="text"
        name="name"
        placeholder="Name"
        className="input"
        value={formData.name}
        onChange={handleChange}
        required
      />
      <input
        type="email"
        name="email"
        placeholder="Email"
        className="input"
        value={formData.email}
        onChange={handleChange}
        required
      />
      <input
        type="text"
        name="phone"
        placeholder="Phone"
        className="input"
        value={formData.phone}
        onChange={handleChange}
      />
      <div className="btn-group">
        <button type="submit" className="btn save">Save</button>
        <button type="button" onClick={onCancel} className="btn cancel">Cancel</button>
      </div>
    </form>
  );
}

export default UserForm;
