import React, { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Navigate } from "react-router-dom";

const RootRedirect = () => {
  const { session } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (session === null) {
      const timer = setTimeout(() => {
        setLoading(false);
      }, 3000);

      return () => clearTimeout(timer);
    } else {
      setLoading(false);
    }
  }, [session]);

  if (loading) return <div>Loading...</div>;


  return session ? <Navigate to="/dashboard" /> : <Navigate to="/signin" />;
};

export default RootRedirect;
