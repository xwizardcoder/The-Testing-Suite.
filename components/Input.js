"use client";

import { useState } from "react";

export default function Input() {
  const [value, setValue] = useState("");

  return (
    <input
      className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
      placeholder="Enter name"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}