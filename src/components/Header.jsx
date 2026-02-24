import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const [error, setError] = useState();
  const { signOut, session, users } = useAuth();
  const navigate = useNavigate();

  const handleSignOUt = async (e) => {
    e.preventDefault();

    const { success, error } = await signOut();

    if (success) {
      navigate("/signin");
    } else {
      setError(error.message);
    }
  };

  const currentUser = users.find((u) => u.id === session?.user?.id);

  const accountType = {
    rep: "Sales Rep",
    admin: "Admin",
  };

  const displayAcountType = currentUser?.account_type
    ? accountType[currentUser.account_type]
    : "";
  console.log(displayAcountType);
  return (
    <>
      <header role="banner" aria-label="Dashboard header">
        <div
          className="header-email"
          role="navigation"
          aria-label="User account navigation"
        >
          <div className="avatar-section">
            <h2 className="avatar">
              <span className="sr-only">Logged in as: {currentUser?.name}</span>
              {currentUser?.name[0].toUpperCase()}
            </h2>
            <h2 className="account-type">({displayAcountType})</h2>
          </div>
          {error && (
            <div role="role" className="error-message" id="signout-error">
              {error}
            </div>
          )}
          <button aria-label="Sign out of your account" onClick={handleSignOUt}>
            Sign Out
          </button>
        </div>
        <h1>
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            style={{ marginRight: "8px" }}
          >
            <path
              d="M12 2v8M12 14v8M4.93 4.93l5.66 5.66M13.41 13.41l5.66 5.66M2 12h8M14 12h8M4.93 19.07l5.66-5.66M13.41 10.59l5.66-5.66"
              stroke="#29d952"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          Sales Team Dashboard
        </h1>
      </header>
    </>
  );
};

export default Header;
