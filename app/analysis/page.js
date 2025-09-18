'use client'
import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Analysis = () => {
    const [GHI, setGHI] = useState({})
    const [DNI, setDNI] = useState({})
    const [LAT_TILT, setLAT_TILT] = useState({})
     const [loading, setLoading] = useState(true);
    
    const getData = async () => {
        try {
            setLoading(true)
            const response = await axios.get('https://developer.nrel.gov/api/solar/solar_resource/v1.json?api_key=KdRbM4mceK99J0nFadaba44EpV2dui4FMCNzAeCI&lat=40.6892&lon=-74.0445')
            console.log(response.data.outputs.avg_ghi?.annual) 
            setGHI(response.data?.outputs?.avg_ghi || {}) 
            setDNI(response.data?.outputs?.avg_dni || {})
            setLAT_TILT(response.data?.outputs?.avg_lat_tilt || {})
            setLoading(false)
        } catch (error) {
            console.error("Error fetching data:", error)
            setLoading(false)
        }
    }
    
    useEffect(() => {
        getData()
    }, [])
    
    // Function to render monthly data from an object
    const renderMonthlyData = (monthlyData) => {
        if (!monthlyData || typeof monthlyData !== 'object') return null
        
        return Object.entries(monthlyData).map(([month, value]) => (
            <div key={month} className=" my-1 flex gap-1">
                <span className=" font-semibold text-[#916464] capitalize">{month}:</span>
                <span className="  font-light text-sm text-gray-700"><span className=' font-medium text-black text-base '>{value}</span> kWh/m²/day</span>
            </div>
        ))
    }
  if (loading) return <p className="text-green-800 p-5 h-screen w-screen text-4xl ">Loading...</p>;

    return (
      <div className=' h-full w-full px-14 py-10 overflow-hidden bg-gradient-to-b  from-[#e6fff0] to-[#ecfdf8]'>
              <h1 className=' text-5xl font-bold **: text-transparent bg-clip-text bg-gradient-to-r from-[#555657] to-[#eafdf2] '>Solar Resource Data</h1>
        <div className=" h-full w-full grid grid-cols-[1fr_1fr_1fr] my-6 backdrop-blur-md  bg-white/30 shadow-md shadow-[#a4aeb0] rounded-lg">
            <div className=" border px-4 py-6 h-full border-neutral-300 rounded-l-lg">
                <h2 className='text-2xl font-bold text-neutral-700'>Global Horizontal Irradiance (GHI)</h2>
                <p className=" text-lg font-semibold my-2 text-gray-600">Annual: {GHI.annual} kWh/m²/day</p>
                <div className=" space-y-4">
                    <h3 className=" font-semibold text-lg text-green-500">Monthly Averages</h3>
                <div className=' flex flex-wrap  gap-x-6 justify-between px-3 py-2 rounded-lg border-gray-300 border shadow-lg shadow-gray-300 bg-gradient-to-l from-[#f0fdfa] to-[#f6fffb] backdrop-blur-2xl'>
                    {renderMonthlyData(GHI.monthly)}
                    </div>
                     <p className=' mt-6 font-light text-neutral-700'>GHI measures the total solar radiation received from the sun on a horizontal surface on the ground. It includes both <strong className=' font-bold'>direct sunlight</strong> and <strong className=' font-bold'>diffuse sunlight</strong> (scattered by the atmosphere).</p>
                       <div className="usage space-y-4">
                            <h4 className=' font-semibold text-lg'>Why it matters:</h4>
                            <ul className=' text-neutral-600'>
                                <li>Best indicator of overall solar energy potential at a location</li>
                                <li>Used for calculating output of solar panels mounted flat on horizontal surfaces</li>
                                <li>Helps determine the general solar climate of a region</li>
                            </ul>
                        </div>
                </div>
            </div>
            
            <div className="border-y px-4 py-6 h-full border-neutral-300  ">
                <h2 className='text-2xl font-bold text-neutral-700'>Direct Normal Irradiance (DNI)</h2>
               <p className=" text-lg font-semibold my-2 text-gray-600">Annual: {DNI.annual} kWh/m²/day</p>
                <div className=" space-y-4">
                    <h3 className=" font-semibold text-lg text-green-500">Monthly Averages</h3>
                <div className=' flex flex-wrap  gap-x-6 justify-between px-3 py-2 rounded-lg border-gray-300 border shadow-lg shadow-gray-300 bg-gradient-to-l from-[#f0fdfa] to-[#f6fffb] backdrop-blur-2xl'>
                    {renderMonthlyData(DNI.monthly)}
                    </div>
                      <p className=' mt-6 font-light text-neutral-700'>DNI measures the solar radiation received directly from the sun on a surface that is always <strong className=' font-bold'>perpendicular to the {"sun's"} rays</strong> . It excludes diffuse sunlight.</p>
                       <div className="usage space-y-4">
                            <h4 className=' font-semibold text-lg'>Why it matters:</h4>
                            <ul className=' text-neutral-600'>
                                <li>Critical for concentrated solar power (CSP) systems</li>
                                <li>Important for solar systems with sun-tracking capabilities</li>
                                <li>Higher DNI values indicate clearer skies with less atmospheric scattering</li>
                            </ul>
                        </div>
                </div>
            </div>
            
            <div className="border px-4 py-6 h-full border-neutral-300 rounded-r-lg  ">
                <h2 className='text-2xl font-bold text-neutral-700'>Tilt at Latitude</h2>
                <p className=" text-lg font-semibold my-2 text-gray-600">Annual: {LAT_TILT.annual} kWh/m²/day</p>
                <div className=" space-y-4">
                    <h3 className=" font-semibold text-lg text-green-500">Monthly Averages</h3>
                <div className=' flex flex-wrap  gap-x-6 justify-between px-3 py-2 rounded-lg border-gray-300 border shadow-lg shadow-gray-300 bg-gradient-to-l from-[#f0fdfa] to-[#f6fffb] backdrop-blur-2xl'>
                    {renderMonthlyData(LAT_TILT.monthly)}
                    </div>
                      <p className=' mt-6 font-light text-neutral-700'>This measures solar radiation on a surface tilted at an angle equal to the {"location's "}latitude (about 40° for this location). This is generally the<strong className=' font-bold'>optimal fixed angle</strong>for capturing maximum annual solar energy.</p>
                       <div className="usage space-y-4">
                            <h4 className=' font-semibold text-lg'>Why it matters:</h4>
                            <ul className=' text-neutral-600'>
                                  <li>Represents the most efficient fixed angle for rooftop solar panels</li>
                                <li>Provides more accurate production estimates than GHI for fixed solar installations</li>
                                <li>Higher values indicate better performance for stationary solar systems</li>
                            </ul>
                        </div>
                </div>
            </div>

            
        </div>
      </div>
 
    )
}

export default Analysis