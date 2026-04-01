export default function Card() {
  return (
    <div className="max-w-sm mx-auto bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 overflow-hidden border">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4 text-white">
        <h1 className="text-xl font-bold">Welcome </h1>
        <p className="text-sm opacity-90">Frontend Journey</p>
      </div>

      {/* Body */}
      <div className="p-5 space-y-3">
        <p className="text-gray-700">
          This is me: <span className="font-semibold text-indigo-600">Happy</span>
        </p>

        <p className="text-gray-600 text-sm leading-relaxed">
          This exercise helped me remember the React installation process and requirements.
        </p>

        <p className="text-gray-600 text-sm italic">
          Let's stay consistent and willing to work hard 
        </p>

        {/* Tag */}
        <span className="inline-block bg-indigo-100 text-indigo-600 text-xs px-3 py-1 rounded-full">
          Tailwind Full Setup
        </span>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-5 py-3 text-right">
        <p className="text-xs text-gray-400">31 / 03 / 2026</p>
      </div>
    </div>
  );
}