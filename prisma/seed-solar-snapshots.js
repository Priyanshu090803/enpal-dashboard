import fetch from 'node-fetch'; // If needed
// import { PrismaClient } from '@prisma/client';
import { prisma } from '../lib/prisma.js';

// const prisma = new PrismaClient()
const NREL_API_KEY = "KdRbM4mceK99J0nFadaba44EpV2dui4FMCNzAeCI";
const LAT = 40.6892;
const LON = -74.0445;

async function getSolarResource() {
  const res = await fetch(
    `https://developer.nrel.gov/api/solar/solar_resource/v1.json?api_key=${NREL_API_KEY}&lat=${LAT}&lon=${LON}`
  );
  const data = await res.json();
  
  return {
    ghi: data.outputs.avg_ghi?.annual || 0.0,
    dni: data.outputs.avg_dni?.annual || 0.0,
    dhi: data.outputs.avg_dhi?.annual || 0.0,
  };
}

async function saveSampleData() {
  const solarResource = await getSolarResource();

  const sampleData = [
    { time: "08:00", energyProduced: 5, financialSavings: 2 },
    { time: "10:00", energyProduced: 10, financialSavings: 5 },
    { time: "12:00", energyProduced: 15, financialSavings: 8 },
    { time: "14:00", energyProduced: 20, financialSavings: 12 },
    { time: "16:00", energyProduced: 25, financialSavings: 15 },
  ];

  for (const item of sampleData) {
    await prisma.solarSnapshot.create({
      data: {
        ghi: solarResource.ghi,
        dni: solarResource.dni,
        dhi: solarResource.dhi,
        energyProduced: item.energyProduced,
        financialSavings: item.financialSavings,
        co2Reduction: item.energyProduced * 0.5,
        timestamp: new Date(`2025-09-17T${item.time}:00Z`),
      },
    });
  }

  console.log("Sample data saved successfully with real solar data.");
}

saveSampleData()
  .catch(e => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
