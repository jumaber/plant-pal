import { NavLink } from "react-router-dom";
import { Button } from "../components/Button";

export function SignupPage() {
  return (
    <main className="flex flex-col items-center justify-center w-screen h-screen bg-[var(--color-background)] px-4">
      <div className="w-full max-w-md bg-white p-8 radius-square shadow-card">
        <h1 className="text-h2 font-bold text-[var(--color-darkgreen)] mb-6 text-center">
          Create your Plantish Account
        </h1>
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            // TODO: handle signup logic
          }}
        >
          <div>
            <label
              htmlFor="name"
              className="block text-h5 text-[var(--color-darkgreen)] mb-1"
            >
              Full Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-sm text-placeholder border border-gray-300"
            />
          </div>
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
              placeholder="you@plantmail.com"
              className="w-full p-3 rounded-sm text-placeholder border border-gray-300"
            />
          </div>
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
              placeholder="••••••••"
              className="w-full p-3 rounded-sm text-placeholder border border-gray-300"
            />
          </div>
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-h5 text-[var(--color-darkgreen)] mb-1"
            >
              Confirm Password
            </label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="••••••••"
              className="w-full p-3 rounded-sm text-placeholder border border-gray-300"
            />
          </div>
          <Button
            type="submit"
            text="Sign Up"
            bgColor="bg-[var(--color-highlightgreen)]"
            textColor="text-[var-(--color-darkgreen)]"
            width="w-full"
            paddingx="px-4"
          />
        </form>
        <p className="mt-6 text-center text-[14px] text-grey">
          Already have an account?{" "}
          <NavLink
            to="/login"
            className="font-bold text-[var(--color-darkgreen)]"
          >
            Log in
          </NavLink>
        </p>
      </div>
    </main>
  );
}
