import EnergyChart from '../components/EnergyChart';
import SummaryCards from '../components/SummaryCards';
import IssueForm from '../components/IssueForm';
import Link from 'next/link';

export default function Home() {
  return (
      <div className="min-h-screen bg-gradient-to-br from-[#e4fffb] to-[#c3f1e3] p-8">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8 space-y-8 px-10">
        <div className="flex flex-col">
          <h1 className="text-3xl font-bold text-gray-900 mb-4 sm:mb-0">
           ⚡ Solar Energy Dashboard: Production, Savings & Impact 🌱
          </h1>
           
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <Link
            href="/energy"
            className="bg-gray-200 hover:bg-blue-200 p-6 rounded-xl
             shadow-md hover:shadow-xl transition-all duration-200
              ease-in-out transform hover:scale-105"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-800">Energy Chart</h2>
              <span className="text-blue-500 text-2xl">📊</span>
            </div>
            <p className="text-gray-700 mt-2">
             Real-time energy production
            </p>
          </Link>

          <Link
            href="/summary"
            className="bg-green-100 hover:bg-green-200 p-6 rounded-xl
             shadow-md hover:shadow-xl transition-all duration-200
              ease-in-out transform hover:scale-105"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-green-800">
                 Summary
              </h2>
              <span className="text-green-500 text-2xl">📝</span>
            </div>
            <p className="text-gray-700 mt-2">
             Money saved by using solar vs. grid electricity.
            </p>
          </Link>

          {/* <Link
            href="/issue"
            className="bg-purple-100 hover:bg-purple-200 p-6 rounded-xl
             shadow-md hover:shadow-xl transition-all duration-200
              ease-in-out transform hover:scale-105"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-purple-800">
                Issue Form
              </h2>
              <span className="text-purple-500 text-2xl">📑</span>
            </div>
            <p className="text-gray-700 mt-2">
              Fill up the issue you are facing.
            </p>
          </Link> */}

          <Link
            href="/analysis"
            className="bg-yellow-100 hover:bg-yellow-200 p-6 rounded-xl
             shadow-md hover:shadow-xl transition-all duration-200 ease-in-out
              transform hover:scale-105"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-yellow-800">Solar Energy Potential Analysis</h2>
              <span className="text-yellow-500 text-2xl">☀️</span>
            </div>
            <p className="text-gray-700 mt-2">
             Modeled solar irradiance data from NREL.
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}