export default function AnalyticsCard({ title, value, icon }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 flex items-center justify-between hover:shadow-lg transition">

      <div>
        <h3 className="text-gray-500 text-sm uppercase tracking-wide">
          {title}
        </h3>

        <p className="text-2xl font-bold text-gray-800 mt-1">
          {value}
        </p>
      </div>

      <div className="text-3xl">
        {icon}
      </div>

    </div>
  );
}