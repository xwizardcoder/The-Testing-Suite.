export default function Card({ title }) {
  return (
    <div className="p-4 bg-indigo-50 rounded-lg shadow">
      <h3 className="text-indigo-700 font-semibold">{title}</h3>
    </div>
  );
}