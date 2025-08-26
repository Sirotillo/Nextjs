"use client";
import { useState } from "react";

export default function Home() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-gray-900 px-6">
      <div className="bg-white rounded-2xl shadow-md p-8 text-center w-80">
        <h2 className="text-2xl font-semibold mb-4">Counter</h2>
        <p className="text-4xl font-bold mb-6">{count}</p>

        <div className="flex justify-center gap-3">
          <button
            onClick={() => setCount(count - 1)}
            className="bg-gray-300 hover:bg-gray-400 transition px-4 py-2 rounded-lg font-medium"
          >
            Decrease
          </button>
          <button
            onClick={() => setCount(0)}
            className="bg-red-500 text-white hover:bg-red-600 transition px-4 py-2 rounded-lg font-medium"
          >
            Reset
          </button>
          <button
            onClick={() => setCount(count + 1)}
            className="bg-blue-600 text-white hover:bg-blue-700 transition px-4 py-2 rounded-lg font-medium"
          >
            Increase
          </button>
        </div>
      </div>
    </div>
  );
}
