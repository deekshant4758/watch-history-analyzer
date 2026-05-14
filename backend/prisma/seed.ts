/**
 * Prisma seed
 * Run: npx prisma db seed
 *
 * Inserts all platform registry rows.
 * Add a row here whenever you add a new platform adapter.
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const platforms = [
  {
    id:          "trakt",
    displayName: "Trakt",
    description: "Upload your Trakt ZIP data export to generate your watch personality card.",
    iconUrl:     null,
    authMethod:  "zip_upload",
    isActive:    true,
  },
  {
    id:          "letterboxd",
    displayName: "Letterboxd",
    description: "Upload your Letterboxd ZIP data export (coming soon).",
    iconUrl:     null,
    authMethod:  "zip_upload",
    isActive:    false,
  },
  {
    id:          "imdb",
    displayName: "IMDb",
    description: "Upload your IMDb ratings CSV export (coming soon).",
    iconUrl:     null,
    authMethod:  "zip_upload",
    isActive:    false,
  },
  {
    id:          "simkl",
    displayName: "Simkl",
    description: "Connect via Simkl OAuth (coming soon).",
    iconUrl:     null,
    authMethod:  "oauth",
    isActive:    false,
  },
];

async function main() {
  console.log("Seeding platforms...");

  for (const platform of platforms) {
    await prisma.platform.upsert({
      where:  { id: platform.id },
      update: platform,
      create: platform,
    });
    console.log(`  ✓ ${platform.displayName}`);
  }

  console.log("Seed complete.");
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
