import React, { useState } from "react";

export default function Calories() {
  const [search, setSearch] = useState("");

  const data = {
    Fruits: [
      { name: "Apple", calories: 52 },
      { name: "Banana", calories: 89 },
      { name: "Orange", calories: 47 },
      { name: "Grapes", calories: 67 },
    ],
    Vegetables: [
      { name: "Broccoli", calories: 34 },
      { name: "Carrot", calories: 41 },
      { name: "Tomato", calories: 19 },
      { name: "Cucumber", calories: 16 },
    ],
    Snacks: [
      { name: "Granola Bar", calories: 120 },
      { name: "Popcorn", calories: 60 },
      { name: "Dark Chocolate", calories: 170 },
    ],
    Meals: [
      { name: "Chicken Salad", calories: 230 },
      { name: "Grilled Chicken", calories: 280 },
      { name: "Pasta Meal", calories: 320 },
    ],
  };

  return (
    <div className="min-h-screen w-full bg-white flex flex-col items-center p-5 overflow-y-auto">

      {/* عنوان الصفحة */}
      <h1 className="text-3xl font-bold text-gray-800 mt-4 mb-4">
        Calories Library
      </h1>

      {/* مربع البحث */}
      <input
        type="text"
        placeholder="Search food..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-[90%] h-10 px-4 rounded-xl border border-gray-300 shadow-sm focus:outline-none"
      />

      {/* المحتوى */}
      <div className="w-full mt-6 flex flex-col gap-6 pb-10">
        {Object.keys(data).map((category) => {
          const filteredItems = data[category].filter((item) =>
            item.name.toLowerCase().includes(search.toLowerCase())
          );

          return (
            <div key={category} className="px-4">
              <h2 className="text-xl font-semibold text-gray-700 mb-2">
                {category}
              </h2>

              <div className="bg-gray-100 p-4 rounded-xl shadow-sm">
                {filteredItems.length > 0 ? (
                  filteredItems.map((item, index) => (
                    <div
                      key={index}
                      className="flex justify-between py-2 border-b border-gray-300 last:border-none"
                    >
                      <span className="text-gray-800">{item.name}</span>
                      <span className="text-gray-600">{item.calories} kcal</span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No items found.</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
