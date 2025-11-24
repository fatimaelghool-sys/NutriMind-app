import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProfileSetup() {
  const navigate = useNavigate();

  return (
    <div
      className="relative w-screen h-screen flex items-center justify-center"
      style={{
        backgroundImage: "url('/images/7.png')",
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute" style={{ width: 360, height: 720 }}>

        {/* ---- Name ---- */}
        <input
          type="text"
          className="absolute bg-transparent border-none outline-none text-gray-800 text-sm"
          style={{
            top: "240px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "200px",
            height: "22px",
            WebkitBoxShadow: "0 0 0px 1000px transparent inset",
            WebkitTextFillColor: "black",
          }}
        />

        {/* ---- Height ---- */}
        <input
          type="number"
          className="absolute bg-transparent border-none outline-none text-gray-800 text-sm"
          style={{
            top: "300px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "200px",
            height: "22px",
            WebkitBoxShadow: "0 0 0px 1000px transparent inset",
            WebkitTextFillColor: "black",
          }}
        />

        {/* ---- Weight ---- */}
        <input
          type="number"
          className="absolute bg-transparent border-none outline-none text-gray-800 text-sm"
          style={{
            top: "363px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "200px",
            height: "22px",
            WebkitBoxShadow: "0 0 0px 1000px transparent inset",
            WebkitTextFillColor: "black",
          }}
        />

        {/* ---- Goal: Loss ---- */}
        <input
          type="radio"
          name="goal"
          className="absolute"
          style={{
            top: "443px",   // ↓↓↓ نزلتها تحت كمان
            left: "68px",
            width: "14px",
            height: "14px",
          }}
        />

        {/* ---- Goal: Maintain ---- */}
        <input
          type="radio"
          name="goal"
          className="absolute"
          style={{
            top: "462px",   // ↓ نزلت
            left: "68px",
            width: "14px",
            height: "14px",
          }}
        />

        {/* ---- Goal: Gain ---- */}
        <input
          type="radio"
          name="goal"
          className="absolute"
          style={{
            top: "482px",   // ↓ نزلت أكتر
            left: "68px",
            width: "14px",
            height: "14px",
          }}
        />

        {/* ---- Save Button ---- */}
        <button
          onClick={() => navigate("/Dashboard")}
          className="absolute bg-transparent border-none cursor-pointer"
          style={{
            top: "540px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "200px",
            height: "50px",
          }}
        ></button>

      </div>
    </div>
  );
}
