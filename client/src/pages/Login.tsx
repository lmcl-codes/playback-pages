import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      await login(email.trim().toLowerCase(), password);
      navigate("/", { replace: true });
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Unable to log in. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      {/* LEFT BRAND PANEL */}
      <section className="auth-brand-panel">
        <div className="auth-brand-content">

          <h1>PLAYBACK PAGES</h1>

          <p className="auth-tagline">
            Your soundtrack, one page at a time.
          </p>

          <div className="auth-feature-card">

            <h2>Some songs are more than just songs.</h2>

            <p>
              They're people, places, feelings, and moments you
              never want to forget.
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
                <strong>Document your memories. </strong>
                Give every meaningful song its own story.
              </p>
            </div>

            <div>
              <span className="auth-feature-number">02</span>
              <p>
                <strong>Build your collections. </strong>
                Organize the songs that belong together.
              </p>
            </div>

            <div>
              <span className="auth-feature-number">03</span>
              <p>
                <strong>Explore your soundtrack. </strong>
                Look back on the music that shaped your moments.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RIGHT LOGIN PANEL */}
      <section className="auth-form-panel">
        <div className="auth-container">

          <h2>Welcome back.</h2>

          <p className="auth-form-description">
            Ready to revisit the soundtrack of your life?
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
              placeholder="Enter your password"
              required
            />

            {error && <p className="auth-error">{error}</p>}

            <button type="submit" disabled={isLoading}>
              {isLoading ? "Logging in..." : "Log In"}
            </button>
          </form>

          <p className="auth-register-link">
            New to Playback Pages?{" "}
            <Link to="/register">Create an account</Link>
          </p>

        </div>
      </section>
    </div>
  );
};

export default Login;