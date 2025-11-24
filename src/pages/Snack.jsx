import React from "react";

export default function Snack() {
  const meals = [
    { name: "موزة", kcal: 105, protein: 1.3, carbs: 27, fat: 0.3, notes: "" },
    { name: "تفاحة", kcal: 90, protein: 0.5, carbs: 22, fat: 0.3, notes: "" },
    { name: "علبة زبادي صغير", kcal: 110, protein: 6, carbs: 12, fat: 3, notes: "" },
    { name: "حفنة لوز (10 حبات)", kcal: 160, protein: 6, carbs: 6, fat: 14, notes: "دهون صحية" },
    { name: "بوب كورن بدون زيت", kcal: 120, protein: 3, carbs: 24, fat: 1.2, notes: "" },
    { name: "عصير برتقال طبيعي", kcal: 120, protein: 1.7, carbs: 26, fat: 0.5, notes: "" },
    { name: "كورن فليكس لايت", kcal: 130, protein: 3, carbs: 28, fat: 1, notes: "" },
    { name: "جبنة قريش ملعقتين", kcal: 80, protein: 9, carbs: 1.5, fat: 4, notes: "" },
    { name: "قطعتين شوكولاتة دارك", kcal: 120, protein: 1.2, carbs: 12, fat: 8, notes: "" },
    { name: "شاي + عسل", kcal: 60, protein: 0, carbs: 15, fat: 0, notes: "" },
    { name: "بسكوت دايجستيف", kcal: 110, protein: 1.5, carbs: 18, fat: 4.5, notes: "" },
    { name: "تونة ملعقتين", kcal: 70, protein: 15, carbs: 0, fat: 1, notes: "" },
    { name: "تمرتين", kcal: 50, protein: 0.6, carbs: 13, fat: 0.1, notes: "" },
    { name: "خيار + جزر", kcal: 40, protein: 1, carbs: 9, fat: 0.2, notes: "" },
    { name: "عصير تفاح", kcal: 130, protein: 0.4, carbs: 34, fat: 0.2, notes: "" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <h1 className="text-3xl font-bold text-center mb-6">🍫 Snack</h1>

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
