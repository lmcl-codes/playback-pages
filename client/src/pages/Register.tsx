import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.trim().length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setIsLoading(true);

    try {
      await register(email.trim().toLowerCase(), password);
      navigate("/", { replace: true });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to create your account. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page register-page">
      {/* LEFT BRAND PANEL */}
      <section className="auth-brand-panel">
        <div className="auth-brand-content">

          <h1>PLAYBACK PAGES</h1>

          <p className="auth-tagline">
            Your soundtrack, one page at a time.
          </p>

          <div className="auth-feature-card">

            <h2>Make room for the memories behind the music.</h2>

            <p>
              Start a personal collection of the songs, stories,
              and moments that make your soundtrack yours.
            </p>

            <div className="auth-decoration">
              <span>♪</span>
              <span>♫</span>
              <span>♬</span>
            </div>
          </div>

          <div className="auth-features">
            <div>
              <span className="auth-feature-number">01</span>
              <p>
                <strong>Save meaningful songs. </strong>
                Turn your favorite tracks into journal entries.
              </p>
            </div>

            <div>
              <span className="auth-feature-number">02</span>
              <p>
                <strong>Keep everything organized. </strong>
                Create collections for every mood and memory.
              </p>
            </div>

            <div>
              <span className="auth-feature-number">03</span>
              <p>
                <strong>Make it your own. </strong>
                Build a journal that tells your musical story.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RIGHT REGISTRATION PANEL */}
      <section className="auth-form-panel">
        <div className="auth-container">

          <h2>Start your story.</h2>

          <p className="auth-form-description">
            Create your account and start documenting your soundtrack.
          </p>

          <form onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
              required
            />

            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Create a password"
              minLength={8}
              required
            />

            <label htmlFor="confirmPassword">Confirm password</label>
            <input
              id="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(event) =>
                setConfirmPassword(event.target.value)
              }
              placeholder="Confirm your password"
              minLength={8}
              required
            />

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" disabled={isLoading}>
              {isLoading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <p className="auth-register-link">
            Already have an account?{" "}
            <Link to="/login">Log in</Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Register;