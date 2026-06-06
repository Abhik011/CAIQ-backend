/*
  Warnings:

  - You are about to drop the column `assignedTo` on the `Client` table. All the data in the column will be lost.
  - You are about to drop the column `gstin` on the `Client` table. All the data in the column will be lost.
  - You are about to drop the column `mobile` on the `Client` table. All the data in the column will be lost.
  - You are about to drop the column `name` on the `Client` table. All the data in the column will be lost.
  - You are about to drop the column `pan` on the `Client` table. All the data in the column will be lost.
  - The `status` column on the `Client` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - Added the required column `companyName` to the `Client` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "public"."ClientStatus" AS ENUM ('ACTIVE', 'INACTIVE');

-- AlterTable
ALTER TABLE "public"."Client" DROP COLUMN "assignedTo",
DROP COLUMN "gstin",
DROP COLUMN "mobile",
DROP COLUMN "name",
DROP COLUMN "pan",
ADD COLUMN     "address" TEXT,
ADD COLUMN     "companyName" TEXT NOT NULL,
ADD COLUMN     "constitution" TEXT,
ADD COLUMN     "contactPerson" TEXT,
ADD COLUMN     "gstNumber" TEXT,
ADD COLUMN     "panNumber" TEXT,
ADD COLUMN     "phone" TEXT,
ADD COLUMN     "tanNumber" TEXT,
DROP COLUMN "status",
ADD COLUMN     "status" "public"."ClientStatus" NOT NULL DEFAULT 'ACTIVE';
