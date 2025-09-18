"use client"; // Client component to fetch API

import { useEffect, useState } from "react";

const Summary = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/solar-snapshots")
      .then((res) => res.json())
      .then((fetchedData) => {
        setData(fetchedData);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, []);

  if (loading) return <p className="text-green-800 p-5 h-screen w-screen text-4xl ">Loading...</p>;

  // Calculate totals
  const totalEnergy = data.reduce((sum, item) => sum + item.energyProduced, 0);
  const totalSavings = data.reduce((sum, item) => sum + item.financialSavings, 0);
  const totalCO2 = data.reduce((sum, item) => sum + item.co2Reduction, 0);

  return (
    <div className="p-8 bg-green-50 min-h-screen">
      <h1 className="text-3xl font-bold text-green-900 mb-6">Solar Energy Summary</h1>

      {/* Totals Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-green-100 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-green-800">Total Energy</h2>
          <p className="text-3xl font-bold text-green-900">{totalEnergy} kWh</p>
        </div>
        <div className="bg-green-100 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-green-800">Financial Savings</h2>
          <p className="text-3xl font-bold text-green-900">${totalSavings}</p>
        </div>
        <div className="bg-green-100 p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold text-green-800">CO₂ Reduction</h2>
          <p className="text-3xl font-bold text-green-900">{totalCO2} kg</p>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="overflow-x-auto bg-white rounded-lg shadow-md">
        <table className="min-w-full divide-y divide-green-200">
          <thead className="bg-green-200">
            <tr>
              <th className="px-6 py-3 text-left text-green-900 font-semibold">Time</th>
              <th className="px-6 py-3 text-left text-green-900 font-semibold">Energy Produced (kWh)</th>
              <th className="px-6 py-3 text-left text-green-900 font-semibold">Financial Savings ($)</th>
              <th className="px-6 py-3 text-left text-green-900 font-semibold">CO₂ Reduction (kg)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-green-100">
            {data.map((item) => (
              <tr key={item.id} className="hover:bg-green-50">
                <td className="px-6 py-4">{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</td>
                <td className="px-6 py-4">{item.energyProduced}</td>
                <td className="px-6 py-4">{item.financialSavings}</td>
                <td className="px-6 py-4">{item.co2Reduction}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Summary;

