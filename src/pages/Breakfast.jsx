import React from "react";

export default function Breakfast() {
  const meals = [
    { name: "شوفان بالحليب والموز", kcal: 320, protein: 12, carbs: 55, fat: 6, notes: "ألياف · بوتاسيوم · كالسيوم" },
    { name: "بيض مسلوق + خبز بني", kcal: 280, protein: 18, carbs: 22, fat: 11, notes: "مصدر جيد للبروتين" },
    { name: "زبادي يوناني + عسل + مكسرات", kcal: 350, protein: 20, carbs: 30, fat: 14, notes: "بروتين عالي · دهون صحية" },
    { name: "فول بزيت الزيتون + خيار", kcal: 290, protein: 14, carbs: 35, fat: 9, notes: "مصدر ألياف وبروتين نباتي" },
    { name: "توست + زبدة فول سوداني", kcal: 310, protein: 12, carbs: 32, fat: 16, notes: "دهون صحية" },
    { name: "بان كيك صحي", kcal: 260, protein: 10, carbs: 40, fat: 5, notes: "خيار طاقة سريع" },
    { name: "سموثي فراولة + شوفان", kcal: 240, protein: 11, carbs: 36, fat: 3, notes: "خيار سهل وسريع" },
    { name: "جبنة قريش + طماطم", kcal: 200, protein: 17, carbs: 7, fat: 10, notes: "بروتين قليل الدهون" },
    { name: "بيض أومليت بخضار", kcal: 260, protein: 16, carbs: 10, fat: 16, notes: "خضار · فيتامينات" },
    { name: "كورن فليكس بالحليب", kcal: 280, protein: 9, carbs: 48, fat: 6, notes: "سريع التحضير" },
    { name: "توست + جبنة مثلثات", kcal: 230, protein: 9, carbs: 25, fat: 10, notes: "" },
    { name: "فاكهة مشكلة (تفاح + موز + عنب)", kcal: 210, protein: 2, carbs: 50, fat: 0, notes: "فيتامينات · ألياف" },
    { name: "عيش بلدي + بيضة", kcal: 290, protein: 15, carbs: 33, fat: 11, notes: "" },
    { name: "كريب شوفان", kcal: 300, protein: 13, carbs: 42, fat: 10, notes: "" },
    { name: "عصير برتقال + شوفان", kcal: 260, protein: 6, carbs: 55, fat: 2, notes: "" },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <h1 className="text-3xl font-bold text-center mb-6">🍳 Breakfast</h1>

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
