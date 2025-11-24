import React from "react";
import { useNavigate } from "react-router-dom";

export default function SuggestMeal() {
  const navigate = useNavigate();

  return (
    <div
      className="relative w-screen h-screen flex items-center justify-center"
      style={{
        backgroundImage: "url('/images/5.png')",
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      {/* Container to match image resolution */}
      <div className="absolute" style={{ width: 360, height: 720 }}>

        {/* ---- Breakfast ---- */}
        <button
          onClick={() => navigate("/breakfast")}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "300px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "260px",
            height: "65px",
          }}
        ></button>

        {/* ---- Lunch ---- */}
        <button
          onClick={() => navigate("/lunch")}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "380px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "260px",
            height: "65px",
          }}
        ></button>

        {/* ---- Dinner ---- */}
        <button
          onClick={() => navigate("/dinner")}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "460px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "260px",
            height: "65px",
          }}
        ></button>

        {/* ---- Snack ---- */}
        <button
          onClick={() => navigate("/snack")}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "540px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "260px",
            height: "65px",
          }}
        ></button>

      </div>
    </div>
  );
}
