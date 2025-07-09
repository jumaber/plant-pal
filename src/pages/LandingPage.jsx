import { NavLink } from "react-router-dom";
import { Button } from "../components/Button";
import { NavBar } from "../components/Navbar";

export function LandingPage() {
  return (
    <>
      <main className="flex flex-col items-center w-screen h-screen justify-between bg-[var(--color-background)]">
        {/* Hero Section */}
        <section className="flex flex-col-reverse items-center lg:items-start lg:flex-row py-10 px-4 md:px-8 lg:py-30 lg:px-20">
          <div className="flex flex-col items-center lg:items-start lg:w-1/2 text-center lg:text-left">
            <h1 className="text-[80px] font-bold text-[var(--color-darkgreen)] ">
              Plantish
            </h1>
            <p className="text-h3 text-grey mb-6">
              Stop Killing Plants. Seriously.
            </p>
            <p className="text-sub max-w-[450px] text-[var(--color-darkgreen)] mb-10">
              Simply get watering reminders of your beloved greens — Plantish portions out water
              like a pro, never too much, never too little.
            </p>
            <Button to="/signup" text="Get Started — It’s Free" />
          </div>

          <div className="w-full lg:w-1/2 mt-10 lg:mt-0">
            <img
              src="https://res.cloudinary.com/jumaber/image/upload/v1749133561/Clay_wlrqvb.png"
              alt="Plantish"
              className="w-full max-w-xl mx-auto"
            />
          </div>
        </section>

        {/* Footer */}
        <footer className="flex flex-row items-center justify-center align-middle gap-4 py-6 text-[14px]  text-grey w-full bg-[var(--color-lightgreen)]">
          © 2025 Plantish. All rights reserved.{" "}
          <p className="ml-2text-[var(--color-grey)] max-w-[600px]">
            Are you already Plantish?{" "}
            <NavLink className="font-bold text-[14px]" to="/login">Log in</NavLink>
          </p>
        </footer>
      </main>
    </>
  );
}
