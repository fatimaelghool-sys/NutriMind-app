import React from "react";

export default function Lunch() {
  const meals = [
    { name: "فراخ مشوية + رز أبيض", kcal: 520, protein: 35, carbs: 60, fat: 12, notes: "" },
    { name: "مكرونة بصوص أحمر + تونة", kcal: 480, protein: 28, carbs: 58, fat: 9, notes: "" },
    { name: "كفتة مشوية + سلطة", kcal: 450, protein: 26, carbs: 20, fat: 30, notes: "" },
    { name: "سمك مشوي + أرز بسمتي", kcal: 500, protein: 32, carbs: 55, fat: 10, notes: "" },
    { name: "عدس بالشربة + عيش", kcal: 380, protein: 17, carbs: 55, fat: 6, notes: "غني بالألياف" },
    { name: "كشري صغير", kcal: 420, protein: 14, carbs: 78, fat: 6, notes: "مصدر كاربو جيد" },
    { name: "بطاطس فرن + صدور فراخ", kcal: 510, protein: 33, carbs: 60, fat: 12, notes: "" },
    { name: "مكرونة بشاميل (قطعة صغيرة)", kcal: 450, protein: 15, carbs: 45, fat: 20, notes: "" },
    { name: "فول نابت + خبز", kcal: 380, protein: 16, carbs: 55, fat: 7, notes: "" },
    { name: "فراخ بانيه + أرز", kcal: 520, protein: 25, carbs: 60, fat: 18, notes: "" },
    { name: "جمبري مشوي + خضار", kcal: 400, protein: 30, carbs: 20, fat: 14, notes: "" },
    { name: "برجر لحم منزلي", kcal: 480, protein: 29, carbs: 33, fat: 22, notes: "" },
    { name: "كبسة دجاج", kcal: 520, protein: 32, carbs: 65, fat: 12, notes: "" },
    { name: "فول مدمس + سلطة", kcal: 350, protein: 15, carbs: 45, fat: 8, notes: "" },
    { name: "فتة شاورما دجاج", kcal: 550, protein: 29, carbs: 58, fat: 16, notes: "" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <h1 className="text-3xl font-bold text-center mb-6">🍱 Lunch</h1>

      <div className="grid gap-4">
        {meals.map((m, i) => (
          <div key={i} className="bg-white rounded-2xl shadow p-4 flex items-start gap-4">
            <div className="flex-1">
              <h2 className="text-lg font-semibold">{m.name}</h2>
              <p className="text-sm text-gray-600">{m.notes}</p>
              <div className="mt-2 flex gap-3 text-sm">
                <span className="text-gray-800 font-medium">{m.kcal} kcal</span>
                <span className="text-gray-600">· {m.protein}g Protein</span>
                <span className="text-gray-600">· {m.carbs}g Carbs</span>
                <span className="text-gray-600">· {m.fat}g Fat</span>
              </div>
            </div>
            <button className="text-indigo-600 font-semibold self-center">Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}
