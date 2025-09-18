/*
  Warnings:

  - Added the required column `financialSavings` to the `SolarSnapshot` table without a default value. This is not possible if the table is not empty.
  - Added the required column `timestamp` to the `SolarSnapshot` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."SolarSnapshot" ADD COLUMN     "financialSavings" DOUBLE PRECISION NOT NULL,
ADD COLUMN     "timestamp" TIMESTAMP(3) NOT NULL;
