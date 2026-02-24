import React, { useActionState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();
  const { signUpNewUser } = useAuth();

  const [error, submitAction, isPending] = useActionState(
    async (previousState, formData) => {
      const name = formData.get("name")
      const email = formData.get("email");
      const password = formData.get("password");
      const accountType = formData.get("account-type")

      const {
        success,
        data,
        error: signUpError,
      } = await signUpNewUser(name,email, password, accountType);

      if (signUpError) {
        return new Error(signUpError);
      }

      if (success && data?.session) {
        navigate("/signin");
        return null;
      }

      return null;
    },
    null
  );
  return (
    <>
      <h1 className="landing-header">Paper Like a Boss</h1>
      <div className="sign-form-container">
        <form action={submitAction} aria-label="Sign in form">
          <div id="form-description" className="sr-only">
            Use this form to create a new account. Enter your email and
            password.
          </div>
          <h2 className="form-title">Sign up today!</h2>
          <p>
            Already have an account?{" "}
            <Link to="/" className="form-link">
              Sign in
            </Link>
          </p>
          <label htmlFor="name">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            placeholder=""
            required
            aria-required="true"
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? "signin-error" : undefined}
            disabled={isPending}
            className="form-input"
          />
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder=""
            required
            aria-required="true"
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? "signin-error" : undefined}
            disabled={isPending}
            className="form-input"
          />
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder=""
            required
            aria-required="true"
            aria-invalid={error ? "true" : "false"}
            aria-describedby={error ? "signin-error" : undefined}
            disabled={isPending}
            className="form-input"
          />
          <fieldset
            className="form-fieldset"
            aria-required="true"
            aria-label="Select your role"
          >
            <legend>Select your role</legend>
            <div className="radio-group">
              <label>
                <input
                  type="radio"
                  name="account-type"
                  value="admin"
                  required
                />
                Admin
              </label>
              <label>
                <input type="radio" name="account-type" value="rep" required />
                Sales Rep
              </label>
            </div>
          </fieldset>
          <button
            type="submit"
            aria-busy={isPending}
            disabled={isPending}
            className="form-button"
          >
            {isPending ? "Signing up" : "Sign Up"}
          </button>
          {error && (
            <div
              id="signin-error"
              role="alert"
              className="sign-form-error-message"
            >
              {error.message}
            </div>
          )}
        </form>
      </div>
    </>
  );
};

export default SignUp;
