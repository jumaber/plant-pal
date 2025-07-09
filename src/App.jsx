import './App.css'
import { HomePage } from './pages/HomePage'
import { AddPlantPage } from './pages/AddPlantPage'
import { PlantDetailPage } from './pages/PlantDetailPage'
import { Routes, Route } from 'react-router-dom'
import { PageNotFound } from './pages/PageNotFound'
import { LandingPage } from "./pages/LandingPage";
import { SignupPage } from "./pages/SignupPage";
import { LoginPage } from "./pages/LoginPage"

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/dashboard" element={<HomePage />} />
        <Route path="/add" element={<AddPlantPage />} />
        <Route path="/plant/:id" element={<PlantDetailPage />} />
        <Route path="/edit/:id" element={<AddPlantPage />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App
