import React from "react";

export default function Dinner() {
  const meals = [
    { name: "تونة بدون زيت + سلطة", kcal: 220, protein: 23, carbs: 4, fat: 8, notes: "" },
    { name: "جبنة قريش + خيار", kcal: 180, protein: 17, carbs: 6, fat: 7, notes: "" },
    { name: "بيضة مسلوقة + طماطم", kcal: 150, protein: 11, carbs: 3, fat: 9, notes: "" },
    { name: "زبادي لايت + معلقة عسل", kcal: 160, protein: 9, carbs: 25, fat: 2, notes: "" },
    { name: "علبة حمص جاهز + عيش", kcal: 320, protein: 11, carbs: 45, fat: 9, notes: "" },
    { name: "شوفان بالمية + تفاحة", kcal: 210, protein: 6, carbs: 42, fat: 2, notes: "" },
    { name: "شربة خضار", kcal: 140, protein: 4, carbs: 22, fat: 3, notes: "" },
    { name: "علبة فول صغيرة", kcal: 260, protein: 12, carbs: 32, fat: 10, notes: "" },
    { name: "توست بني + جبنة لايت", kcal: 200, protein: 9, carbs: 26, fat: 5, notes: "" },
    { name: "بيضة أومليت صغير", kcal: 180, protein: 10, carbs: 5, fat: 12, notes: "" },
    { name: "سلطة تونة بالليمون", kcal: 210, protein: 22, carbs: 6, fat: 8, notes: "" },
    { name: "ساندويتش جبنة + خس", kcal: 230, protein: 10, carbs: 28, fat: 8, notes: "" },
    { name: "زبادي يوناني + فراولة", kcal: 180, protein: 12, carbs: 18, fat: 5, notes: "" },
    { name: "فاكهة (تفاحة/برتقالة)", kcal: 90, protein: 1, carbs: 22, fat: 0, notes: "" },
    { name: "سمك تونة طبيعي", kcal: 190, protein: 25, carbs: 2, fat: 7, notes: "" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <h1 className="text-3xl font-bold text-center mb-6">🍲 Dinner</h1>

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
