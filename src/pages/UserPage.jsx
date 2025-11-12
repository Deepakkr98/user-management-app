import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getUser } from "../api";
import Spinner from "../components/Spinner";

function UserPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUser(id)
      .then(setUser)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner />;

  return (
    <div className="card">
      <h2>{user.name}</h2>
      <p><b>Email:</b> {user.email}</p>
      <p><b>Phone:</b> {user.phone}</p>
      <p><b>Website:</b> {user.website}</p>
      <p><b>Company:</b> {user.company?.name}</p>
      <Link to="/" className="btn back">← Back</Link>
    </div>
  );
}

export default UserPage;
