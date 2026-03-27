"use client";

export default function Button({ text }) {
  return (
    <button className="px-5 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition">
      {text}
    </button>
  );
}