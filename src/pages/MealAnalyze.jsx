import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function NutritionAnalysis() {
  const [meal, setMeal] = useState("");
  const [result, setResult] = useState(null);
  const navigate = useNavigate();
  const analysisData = {
    "سلطة مكرونة بالفراخ": {
      calories: 330,
      protein: "25g",
      carbs: "10g",
      fat: "8g",
      summary: "وجبة خفيفة وغنية بالبروتين ومناسبة للدايت."
    },
    "مكرونة وايت صوص بالمشروم": {
      calories: 450,
      protein: "14g",
      carbs: "60g",
      fat: "9g",
      summary: "وجبة مليانة كربوهيدرات، مناسبة قبل التمرين."
    },
    "شوفان بالموز والتوت البري": {
      calories: 180,
      protein: "5g",
      carbs: "27g",
      fat: "3g",
      summary: "فطار صحي ومثالي للطاقة."
    },
    "فراخ مشوية وعيش بلدى وسلطه": {
      calories: 480,
      protein: "32g",
      carbs: "10g",
      fat: "12g",
      summary: "وجبة مثالية لبناء العضلات قليلة الدهون."
    }
  };

  const handleAnalyze = () => {
    const key = meal.toLowerCase().trim();
    if (analysisData[key]) {
      setResult(analysisData[key]);
    } else {
      setResult({
        calories: "—",
        protein: "—",
        carbs: "—",
        fat: "—",
        summary: "الوجبة غير موجودة حاليا.."
      });
    }
  };

  return (
    <div
      className="relative w-screen h-screen flex flex-col items-center p-4"
      style={{
        backgroundImage: "url('/images/6.png')",
        backgroundSize: "contain",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center"
      }}
    >
      <div className="absolute" style={{ width: 360, height: 720 }}>

        {/* زر الرجوع */}
        <button
          onClick={() => navigate("/dashboard")}
          className="absolute text-3xl font-bold"
          style={{
            top: "10px",
            left: "50px",
            background: "transparent"
          }}
        >
          ←
        </button>

        {/* مربع إدخال الوجبة */}
        <textarea
          value={meal}
          onChange={(e) => setMeal(e.target.value)}
          placeholder="اكتب اسم الوجبة هنا..."
          className="absolute rounded-2xl p-4 text-lg backdrop-blur-md"
          style={{
            top: "212px",
            left: "49%",
            transform: "translateX(-49%)",
            width: "214px",
            height: "117px",
            background: "rgba(255,255,255,0.0)",
            border: "1px solid rgba(255,255,255,0.0)",
            resize: "none" // ✨ هنا تمنع السحب بالماوس
          }}
        />

        {/* زر التحليل */}
        <button
          onClick={handleAnalyze}
          className="absolute font-semibold rounded-xl backdrop-blur-md"
          style={{
            top: "530px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "150px",
            height: "45px",
            background: "rgba(255,255,255,0.2)",
            border: "1px solid rgba(255,255,255,0.0)"
          }}
        >
        
        </button>

        {/*  النتائج المصغرة والشفافة  */}
        {result && (
          <div
            onClick={() => {
             setResult(null);
             setMeal("");
             }}

            className="absolute p-2 rounded-xl backdrop-blur-md text-gray-900"
            style={{
              top: "340px",
              left: "44%",
              transform: "translateX(-50%)",
              width: "200px",
              background: "rgba(255,255,255,0)",
              border: "1px solid rgba(255,255,255,0.0)",
              lineHeight: "1.1"
            }}
          >
            <h2 className="text-sm font-bold mb-1" style={{ lineHeight: "1.1" }}>
            
            </h2>

            <p className="text-xs" style={{ lineHeight: "1" }}>
              🔥 Calories: {result.calories}
            </p>

            <p className="text-xs" style={{ lineHeight: "1.6" }}>
              🍗 Protein: {result.protein}
            </p>

            <p className="text-xs" style={{ lineHeight: "1.3" }}>
              🍞 Carbs: {result.carbs}
            </p>

            <p className="text-xs" style={{ lineHeight: "1.1" }}>
              🥑 Fat: {result.fat}
            </p>

            <p
              className="text-xs"
              style={{ lineHeight: "1.0" }}
            >
              {result.summary}
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
