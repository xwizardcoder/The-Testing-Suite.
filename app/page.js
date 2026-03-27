import Button from "../components/Button";
import Card from "../components/Card";
import Input from "../components/Input";
import Counter from "../components/Counter";
import User from "../components/User";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-4xl">

        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-800 tracking-tight">
            Component Showcase
          </h1>
          <p className="text-gray-500 mt-2">
            Built with Next.js, Tailwind & Tested with Jest
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">

          <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <h2 className="text-lg font-semibold text-gray-700 mb-3">Button</h2>
            <Button text="Click Me" />
          </div>

          <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <h2 className="text-lg font-semibold text-gray-700 mb-3">Card</h2>
            <Card title="Modern Tailwind Card" />
          </div>

          <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <h2 className="text-lg font-semibold text-gray-700 mb-3">Input</h2>
            <Input />
          </div>

          <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-md hover:shadow-xl transition">
            <h2 className="text-lg font-semibold text-gray-700 mb-3">Counter</h2>
            <Counter />
          </div>

          <div className="bg-white/80 backdrop-blur p-6 rounded-2xl shadow-md hover:shadow-xl transition sm:col-span-2">
            <h2 className="text-lg font-semibold text-gray-700 mb-3">
              User API
            </h2>
            <User />
          </div>

        </div>
      </div>
    </main>
  );
}