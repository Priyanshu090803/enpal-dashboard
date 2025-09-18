 
'use client';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function EnergyChart() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Simulating your API call since we can't make actual HTTP requests
    // In your actual component, replace this with your axios call
    const fetchData = async () => {
      try {
        setLoading(true);
        // Your actual API call would be:
        const res = await axios.get('/api/solar-snapshots');
        setData(res.data);
        
        // Simulated data based on your actual API response
        // const simulatedData = [
        //   {
        //     id: 1,
        //     ghi: 3.95,
        //     dni: 3.77,
        //     dhi: 0,
        //     energyProduced: 5,
        //     co2Reduction: 2.5,
        //     financialSavings: 2,
        //     timestamp: "2025-09-17T08:00:00.000Z",
        //     createdAt: "2025-09-17T14:12:30.449Z"
        //   },
        //   {
        //     id: 2,
        //     ghi: 3.95,
        //     dni: 3.77,
        //     dhi: 0,
        //     energyProduced: 10,
        //     co2Reduction: 5,
        //     financialSavings: 5,
        //     timestamp: "2025-09-17T10:00:00.000Z",
        //     createdAt: "2025-09-17T14:12:30.862Z"
        //   },
        //   {
        //     id: 3,
        //     ghi: 3.95,
        //     dni: 3.77,
        //     dhi: 0,
        //     energyProduced: 15,
        //     co2Reduction: 7.5,
        //     financialSavings: 7.5,
        //     timestamp: "2025-09-17T12:00:00.000Z",
        //     createdAt: "2025-09-17T14:12:30.862Z"
        //   },
        //   {
        //     id: 4,
        //     ghi: 3.95,
        //     dni: 3.77,
        //     dhi: 0,
        //     energyProduced: 20,
        //     co2Reduction: 10,
        //     financialSavings: 10,
        //     timestamp: "2025-09-17T14:00:00.000Z",
        //     createdAt: "2025-09-17T14:12:30.862Z"
        //   },
        //   {
        //     id: 5,
        //     ghi: 3.95,
        //     dni: 3.77,
        //     dhi: 0,
        //     energyProduced: 25,
        //     co2Reduction: 12.5,
        //     financialSavings: 12.5,
        //     timestamp: "2025-09-17T16:00:00.000Z",
        //     createdAt: "2025-09-17T14:12:30.862Z"
        //   }
        // ];
        
        // setData(simulatedData);

        setError(null);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load solar data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Format data for charts
  const chartData = data.map(item => ({
    time: new Date(item.timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    }),
    energyProduced: item.energyProduced,
    ghi: item.ghi,
    dni: item.dni,
    dhi: item.dhi,
    co2Reduction: item.co2Reduction,
    financialSavings: item.financialSavings
  }));

  // Calculate totals for summary cards
  const totals = data.reduce((acc, item) => ({
    totalEnergy: acc.totalEnergy + item.energyProduced,
    totalCO2: acc.totalCO2 + item.co2Reduction,
    totalSavings: acc.totalSavings + item.financialSavings
  }), { totalEnergy: 0, totalCO2: 0, totalSavings: 0 });

  if (loading) {
    return (
      <div className="p-6 shadow rounded-lg bg-white h-screen w-full">
        <div className="flex items-center justify-center h-64">
          <div className="text-green-600 text-4xl font-bold">Loading solar data...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 shadow rounded-lg bg-white">
        <div className="flex items-center justify-center h-64">
          <div className="text-red-600">{error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-6 bg-green-50 min-h-screen">
      {/* Header */}
        {console.log(data)}

      <div className="text-center">
        <h1 className="text-3xl font-bold text-green-800 mb-2">Solar Energy Dashboard</h1>
        <p className="text-green-600">Real-time monitoring of your solar energy system</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <h3 className="text-lg font-semibold text-gray-700">Total Energy Produced</h3>
          <p className="text-2xl font-bold text-green-600">{totals.totalEnergy} kWh</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-400">
          <h3 className="text-lg font-semibold text-gray-700">CO₂ Reduction</h3>
          <p className="text-2xl font-bold text-green-600">{totals.totalCO2} kg</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-300">
          <h3 className="text-lg font-semibold text-gray-700">Financial Savings</h3>
          <p className="text-2xl font-bold text-green-600">${totals.totalSavings}</p>
        </div>
      </div>

      {/* Energy Production Line Chart */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4 text-green-800">Energy Production Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0f2e0" />
            <XAxis 
              dataKey="time" 
              stroke="#16a34a"
              fontSize={12}
            />
            <YAxis 
              stroke="#16a34a"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#f0fdf4',
                border: '1px solid #16a34a',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="energyProduced" 
              stroke="#16a34a" 
              strokeWidth={3}
              dot={{ fill: '#16a34a', r: 5 }}
              name="Energy Produced (kWh)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Solar Irradiance Bar Chart */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4 text-green-800">Solar Irradiance Components</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0f2e0" />
            <XAxis 
              dataKey="time" 
              stroke="#16a34a"
              fontSize={12}
            />
            <YAxis 
              stroke="#16a34a"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#f0fdf4',
                border: '1px solid #16a34a',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Bar dataKey="ghi" fill="#22c55e" name="GHI (Global Horizontal Irradiance)" />
            <Bar dataKey="dni" fill="#16a34a" name="DNI (Direct Normal Irradiance)" />
            <Bar dataKey="dhi" fill="#84cc16" name="DHI (Diffuse Horizontal Irradiance)" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Environmental Impact Chart */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4 text-green-800">Environmental & Financial Impact</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0f2e0" />
            <XAxis 
              dataKey="time" 
              stroke="#16a34a"
              fontSize={12}
            />
            <YAxis 
              stroke="#16a34a"
              fontSize={12}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#f0fdf4',
                border: '1px solid #16a34a',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="co2Reduction" 
              stroke="#059669" 
              strokeWidth={2}
              dot={{ fill: '#059669', r: 4 }}
              name="CO₂ Reduction (kg)"
            />
            <Line 
              type="monotone" 
              dataKey="financialSavings" 
              stroke="#16a34a" 
              strokeWidth={2}
              dot={{ fill: '#16a34a', r: 4 }}
              name="Financial Savings ($)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}