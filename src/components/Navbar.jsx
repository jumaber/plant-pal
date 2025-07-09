// src/components/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { Button } from "./Button";
import { signOut } from "firebase/auth";
import { auth } from "../../firebaseConfig";

export function NavBar() {
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-4 py-2 bg-white shadow-navbarshadow z-50 md:px-8 lg:px-16">
      <Link to="/dashboard">
        <h1 className="text-darkgreen font-bold text-lg">Plantish</h1>
      </Link>
      <div className="flex flex-row items-center gap-4">
        <Button to="/add" text="Add Plant" />
        <button
          onClick={handleLogout}
          className="text-tag"
        >
          Log Out
        </button>
      </div>
    </nav>
  );
}
