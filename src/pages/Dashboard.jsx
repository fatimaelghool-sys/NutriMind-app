import React from "react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div
      className="relative w-screen h-screen flex items-center justify-center"
      style={{
        backgroundImage: "url('/images/4.png')",
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute" style={{ width: 360, height: 720 }}>

        {/* --- Calories --- */}
        <button
          onClick={() => navigate("/calories-library")}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "190px",
            left: "55px",
            width: "130px",
            height: "120px",
          }}
        ></button>

        {/* --- Meals --- */}
        <button
          onClick={() => navigate("/meals")}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "190px",
            left: "205px",
            width: "130px",
            height: "120px",
          }}
        ></button>

        {/* --- Suggest Meal --- */}
        <button
          onClick={() => navigate("/meal-library")}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "395px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "280px",
            height: "60px",
          }}
        ></button>

        {/* --- Analyze Nutrition --- */}
        <button
          onClick={() => navigate("/meal-analyze")}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "465px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "280px",
            height: "60px",
          }}
        ></button>

        {/* --- Meal History --- */}
        <button
          onClick={() => navigate("/meal-history")}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "535px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "280px",
            height: "60px",
          }}
        ></button>

      </div>
    </div>
  );
}
