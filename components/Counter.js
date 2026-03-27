"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex items-center gap-4">
      <p data-testid="count" className="text-xl font-bold">
        {count}
      </p>
      <button
        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
        onClick={() => setCount(count + 1)}
      >
        Increment
      </button>
    </div>
  );
}