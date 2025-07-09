// src/pages/LoginPage.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "../components/Button";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebaseConfig";
import { useState } from "react";

export function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/myplants");
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <main className="flex flex-col items-center justify-center w-screen h-screen bg-[var(--color-background)] px-4">
      <div className="w-full max-w-md bg-white p-8 radius-square shadow-card">
        <h1 className="text-h2 font-bold text-[var(--color-darkgreen)] mb-6 text-center">
          Log in to Plantish
        </h1>
        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">{error}</p>
        )}
        <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-h5 text-[var(--color-darkgreen)] mb-1"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@plantmail.com"
              required
              className="w-full p-3 rounded-sm text-placeholder border border-gray-300"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-h5 text-[var(--color-darkgreen)] mb-1"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full p-3 rounded-sm text-placeholder border border-gray-300"
            />
          </div>

          {/* Submit */}
          <Button
            type="submit"
            text={loading ? "Logging In..." : "Log In"}
            disabled={loading}
            bgColor="bg-[var(--color-highlightgreen)]"
            textColor="text-[var-(--color-darkgreen)]"
            width="w-full"
            paddingx="px-4"
          />
        </form>

        <p className="mt-6 text-center text-[14px] text-grey">
          Don’t have an account?{" "}
          <NavLink
            to="/signup"
            className="font-bold text-[var(--color-darkgreen)]"
          >
            Sign up
          </NavLink>
        </p>
      </div>
    </main>
  );
}
