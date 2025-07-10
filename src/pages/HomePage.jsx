import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../firebaseConfig"; // adjust path
import { PlantList } from "../components/PlantList";
import { NavBar } from "../components/Navbar";
import { FilterBar } from "../components/FilterBar";
import { BlankSlate } from "../components/BlankSlate";

const API = import.meta.env.VITE_API_URL;

export function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryFilter = new URLSearchParams(location.search).get("filter");

  const [plants, setPlants] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState(queryFilter || "all");

  // Keep selectedFilter in sync with the URL
  useEffect(() => {
    setSelectedFilter(queryFilter || "all");
  }, [queryFilter]);

  // Single effect: wait for auth, then load plants
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        // not signed in → kick back to /login
        navigate("/login", { replace: true });
        return;
      }

      try {
        // get Firebase ID token
        const idToken = await user.getIdToken(false);
        // fetch only this user’s plants
        const res = await fetch(`${API}/plants`, {
          cache: "no-store",
          headers: { Authorization: `Bearer ${idToken}` },
        });
        if (res.status === 401) {
          navigate("/login", { replace: true });
          return;
        }
        const data = await res.json();
        setPlants(data);
      } catch (err) {
        console.error("Failed to fetch plants:", err);
      }
    });

    return unsubscribe;
  }, [navigate]);

  // Compute counts and filtered list
  const plantCounts = plants.reduce(
    (acc, plant) => {
      const room = plant.room || "Unknown";
      acc[room] = (acc[room] || 0) + 1;

      const today = new Date();
      const last = new Date(plant.lastWatered);
      const daysSince = Math.floor((today - last) / 86400000);
      const daysLeft = Math.max(plant.wateringFrequencyDays - daysSince, 0);

      if (daysLeft === 0) acc.thirsty = (acc.thirsty || 0) + 1;
      acc.all += 1;
      return acc;
    },
    { all: 0, thirsty: 0 }
  );

  const filteredPlants = plants.filter((plant) => {
    if (selectedFilter === "all") return true;
    if (selectedFilter === "thirsty") {
      const daysSince = Math.floor(
        (new Date() - new Date(plant.lastWatered)) / 86400000
      );
      return Math.max(plant.wateringFrequencyDays - daysSince, 0) === 0;
    }
    return plant.room === selectedFilter;
  });

  const handleFilterChange = (newFilter) => {
    setSelectedFilter(newFilter);
    navigate(`/?filter=${newFilter}`);
  };

  return (
    <div className="flex flex-col min-h-screen w-full overflow-x-auto gap-8 bg-[var(--color-background)] px-4 py-24 lg:py-30 md:px-8 lg:px-20">
      <NavBar />
      {plants.length === 0 ? (
        <BlankSlate />
      ) : (
        <>
          <div className="text-h1">My Plants</div>
          <FilterBar
            selectedFilter={selectedFilter}
            onFilterChange={handleFilterChange}
            plantCounts={plantCounts}
          />
          <PlantList plants={filteredPlants} fetchPlants={() => {}} />
        </>
      )}
    </div>
  );
}
