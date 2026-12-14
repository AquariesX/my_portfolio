/*
  Warnings:

  - A unique constraint covering the columns `[slug]` on the table `Project` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[name]` on the table `Skill` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `category` to the `Project` table without a default value. This is not possible if the table is not empty.
  - Added the required column `longDescription` to the `Project` table without a default value. This is not possible if the table is not empty.
  - Added the required column `shortTitle` to the `Project` table without a default value. This is not possible if the table is not empty.
  - Added the required column `slug` to the `Project` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Experience" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "isCurrent" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "location" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "responsibilities" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "sortOrder" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "tech" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "type" TEXT NOT NULL DEFAULT 'Full-time';

-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "aboutParagraphs" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "availabilityLabel" TEXT NOT NULL DEFAULT 'AVAILABLE FOR WORK',
ADD COLUMN     "availabilitySubtext" TEXT NOT NULL DEFAULT 'Available for Flutter mobile apps, full-stack Next.js builds, and product UI/UX collaborations.',
ADD COLUMN     "availableForWork" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "contactIntro" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "ecosystemTags" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "floatingSnippets" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "headlineRoles" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "heroBio" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "heroEyebrow" TEXT NOT NULL DEFAULT '// Hello, World!',
ADD COLUMN     "highlights" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "phone" TEXT NOT NULL DEFAULT 'Available on request',
ADD COLUMN     "primaryCtaText" TEXT NOT NULL DEFAULT 'View Projects',
ADD COLUMN     "resumeEnabled" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "resumeHeadline" TEXT NOT NULL DEFAULT 'Software Engineer & Flutter Developer',
ADD COLUMN     "secondaryCtaText" TEXT NOT NULL DEFAULT 'Contact Me',
ADD COLUMN     "shortName" TEXT NOT NULL DEFAULT 'Qasim',
ADD COLUMN     "siteDescription" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "siteKeywords" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "siteTitle" TEXT NOT NULL DEFAULT 'Qasim | Software Engineer & Flutter Developer',
ADD COLUMN     "stats" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "timezone" TEXT NOT NULL DEFAULT 'Asia/Karachi';

-- AlterTable
ALTER TABLE "Project" ADD COLUMN     "accentGradient" TEXT NOT NULL DEFAULT 'from-kiwi/15 via-emerald-500/10 to-transparent',
ADD COLUMN     "architecture" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "category" TEXT NOT NULL,
ADD COLUMN     "challenges" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "duration" TEXT,
ADD COLUMN     "features" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "isPublished" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "longDescription" TEXT NOT NULL,
ADD COLUMN     "previewTag" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "role" TEXT NOT NULL DEFAULT '',
ADD COLUMN     "screenshots" JSONB NOT NULL DEFAULT '[]',
ADD COLUMN     "shortTitle" TEXT NOT NULL,
ADD COLUMN     "slug" TEXT NOT NULL,
ADD COLUMN     "sortOrder" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "status" TEXT NOT NULL DEFAULT 'Private / Completed',
ADD COLUMN     "technologies" JSONB NOT NULL DEFAULT '[]';

-- AlterTable
ALTER TABLE "Skill" ADD COLUMN     "isActive" BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN     "shortCategory" TEXT NOT NULL DEFAULT 'Technology',
ADD COLUMN     "sortOrder" INTEGER NOT NULL DEFAULT 0;

-- CreateTable
CREATE TABLE "AdminUser" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'ADMIN',
    "tokenVersion" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "AdminUser_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Education" (
    "id" TEXT NOT NULL,
    "institution" TEXT NOT NULL,
    "degree" TEXT NOT NULL,
    "fieldOfStudy" TEXT NOT NULL DEFAULT '',
    "startDate" TEXT NOT NULL,
    "endDate" TEXT,
    "description" TEXT NOT NULL,
    "isCurrent" BOOLEAN NOT NULL DEFAULT false,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Education_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "AdminUser_email_key" ON "AdminUser"("email");

-- CreateIndex
CREATE INDEX "Education_isActive_sortOrder_idx" ON "Education"("isActive", "sortOrder");

-- CreateIndex
CREATE INDEX "Experience_isActive_sortOrder_idx" ON "Experience"("isActive", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "Project_slug_key" ON "Project"("slug");

-- CreateIndex
CREATE INDEX "Project_isActive_isPublished_sortOrder_idx" ON "Project"("isActive", "isPublished", "sortOrder");

-- CreateIndex
CREATE UNIQUE INDEX "Skill_name_key" ON "Skill"("name");

-- CreateIndex
CREATE INDEX "Skill_isActive_sortOrder_idx" ON "Skill"("isActive", "sortOrder");
