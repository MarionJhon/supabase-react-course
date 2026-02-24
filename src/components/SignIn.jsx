import React, { useActionState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";

const SignIn = () => {
  const navigate = useNavigate();
  const { signInUser } = useAuth();
  const [error, submitAction, isPending] = useActionState(
    async (previousState, formData) => {
      const email = formData.get("email");
      const password = formData.get("password");

      const {
        success,
        data,
        error: signInError,
      } = await signInUser(email, password);

      if (signInError) {
        return new Error(signInError);
      }

      if (success && data?.session) {
        navigate("/dashboard");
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
            Use this form to sign in to your account. Enter your email and
            password.
          </div>
          <h2 className="form-title">Sign In</h2>
          <p>
            Don't have an account yet? <Link to="/signup" className="form-link">Sign up</Link>
          </p>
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
          <button
            type="submit"
            aria-busy={isPending}
            disabled={isPending}
            className="form-button"
          >
            {isPending ? "Signing in" : "Sign In"}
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

export default SignIn;
