/*
  Warnings:

  - You are about to drop the column `awayScore` on the `matches` table. All the data in the column will be lost.
  - You are about to drop the column `awayTeam` on the `matches` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `matches` table. All the data in the column will be lost.
  - You are about to drop the column `homeScore` on the `matches` table. All the data in the column will be lost.
  - You are about to drop the column `homeTeam` on the `matches` table. All the data in the column will be lost.
  - You are about to drop the column `matchDate` on the `matches` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `matches` table. All the data in the column will be lost.
  - Added the required column `group_name` to the `matches` table without a default value. This is not possible if the table is not empty.
  - Added the required column `match_date` to the `matches` table without a default value. This is not possible if the table is not empty.
  - Added the required column `round` to the `matches` table without a default value. This is not possible if the table is not empty.
  - Added the required column `team_a` to the `matches` table without a default value. This is not possible if the table is not empty.
  - Added the required column `team_b` to the `matches` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updated_at` to the `matches` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `matches` DROP COLUMN `awayScore`,
    DROP COLUMN `awayTeam`,
    DROP COLUMN `createdAt`,
    DROP COLUMN `homeScore`,
    DROP COLUMN `homeTeam`,
    DROP COLUMN `matchDate`,
    DROP COLUMN `updatedAt`,
    ADD COLUMN `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    ADD COLUMN `group_name` VARCHAR(191) NOT NULL,
    ADD COLUMN `match_date` DATETIME(3) NOT NULL,
    ADD COLUMN `round` INTEGER NOT NULL,
    ADD COLUMN `score_a` INTEGER NULL,
    ADD COLUMN `score_b` INTEGER NULL,
    ADD COLUMN `status` VARCHAR(191) NOT NULL DEFAULT 'scheduled',
    ADD COLUMN `team_a` VARCHAR(191) NOT NULL,
    ADD COLUMN `team_b` VARCHAR(191) NOT NULL,
    ADD COLUMN `updated_at` DATETIME(3) NOT NULL;
