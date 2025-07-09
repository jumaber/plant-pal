import "./App.css";
import { HomePage } from "./pages/HomePage";
import { AddPlantPage } from "./pages/AddPlantPage";
import { PlantDetailPage } from "./pages/PlantDetailPage";
import { Routes, Route } from "react-router-dom";
import { PageNotFound } from "./pages/PageNotFound";
import { LandingPage } from "./pages/LandingPage";
import { SignUpPage } from "./pages/SignupPage";
import { LoginPage } from "./pages/LoginPage";
import { RequireAuth } from "./components/RequireAuth";


function App() {
      return (
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Protected routes */}
          <Route
            path="/myplants"
            element={
              <RequireAuth>
                <HomePage />
              </RequireAuth>
            }
          />
          <Route
            path="/add"
            element={
              <RequireAuth>
                <AddPlantPage />
              </RequireAuth>
            }
          />
          <Route
            path="/plant/:id"
            element={
              <RequireAuth>
                <PlantDetailPage />
              </RequireAuth>
            }
          />
          <Route
            path="/edit/:id"
            element={
              <RequireAuth>
                <AddPlantPage />
              </RequireAuth>
            }
          />

          {/* Fallback */}
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      );
    }
    

export default App;
