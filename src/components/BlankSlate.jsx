// src/components/BlankSlate.jsx
import { Button } from "./Button";
import plantIcon from "../assets/plant.svg";


export function BlankSlate() {
  return (
    <div className="flex flex-col w-full bg-[var(--color-background)] pt-10">
      <div className="flex-grow flex flex-col items-center justify-center px-4">
        <p className="text-h3 text-grey mb-6">
        <img
                src={plantIcon}
                alt="Plant icon"
                className="w-60 h-auto mb-4"
              />
          You haven't added any plants yet.
        </p>
        <Button to="/add" text="Add Your First Plant" />
      </div>
    </div>
  );
}
