/*
  Warnings:

  - You are about to drop the column `attempts` on the `ActionExecution` table. All the data in the column will be lost.
  - The `status` column on the `ActionExecution` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[idempotencyKey]` on the table `ZapRun` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `ZapRun` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ExecutionStatus" AS ENUM ('PENDING', 'RUNNING', 'SUCCESS', 'FAILED', 'RETRYING');

-- CreateEnum
CREATE TYPE "RunStatus" AS ENUM ('TRIGGERED', 'IN_PROGRESS', 'COMPLETED', 'FAILED');

-- AlterTable
ALTER TABLE "ActionExecution" DROP COLUMN "attempts",
ADD COLUMN     "actionId" TEXT,
ADD COLUMN     "attemptCount" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "completedAt" TIMESTAMP(3),
ADD COLUMN     "error" TEXT,
ADD COLUMN     "maxAttempts" INTEGER NOT NULL DEFAULT 3,
ADD COLUMN     "responsePayload" JSONB,
ADD COLUMN     "startedAt" TIMESTAMP(3),
DROP COLUMN "status",
ADD COLUMN     "status" "ExecutionStatus" NOT NULL DEFAULT 'PENDING';

-- AlterTable
ALTER TABLE "ZapRun" ADD COLUMN     "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "idempotencyKey" TEXT,
ADD COLUMN     "status" "RunStatus" NOT NULL DEFAULT 'TRIGGERED',
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- DropEnum
DROP TYPE "ActionExecutionStatus";

-- CreateTable
CREATE TABLE "TriggerCheckpoint" (
    "id" TEXT NOT NULL,
    "triggerId" TEXT NOT NULL,
    "lastCheckpoint" TEXT NOT NULL,
    "lastCheckedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "TriggerCheckpoint_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "TriggerCheckpoint_triggerId_key" ON "TriggerCheckpoint"("triggerId");

-- CreateIndex
CREATE INDEX "ActionExecution_status_createdAt_idx" ON "ActionExecution"("status", "createdAt");

-- CreateIndex
CREATE UNIQUE INDEX "ZapRun_idempotencyKey_key" ON "ZapRun"("idempotencyKey");

-- AddForeignKey
ALTER TABLE "ActionExecution" ADD CONSTRAINT "ActionExecution_zapRunId_fkey" FOREIGN KEY ("zapRunId") REFERENCES "ZapRun"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ActionExecution" ADD CONSTRAINT "ActionExecution_actionId_fkey" FOREIGN KEY ("actionId") REFERENCES "Action"("id") ON DELETE SET NULL ON UPDATE CASCADE;
