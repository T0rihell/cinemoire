
import "dotenv/config";

import { PrismaClient } from
  "../src/generated/prisma/client";

import { PrismaBetterSqlite3 } from
  "@prisma/adapter-better-sqlite3";

const email = process.argv[2]?.trim().toLowerCase();
const confirmation = process.argv[3];

if (
  !email ||
  confirmation !== "--confirm-claim-legacy"
) {
  throw new Error(
    "Вкажи email і --confirm-claim-legacy"
  );
}

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL відсутній.");
}

const adapter = new PrismaBetterSqlite3({
  url: databaseUrl,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error(
      "Користувача не знайдено. Спочатку зареєструйся."
    );
  }

  const [movies, collections] =
    await prisma.$transaction([
      prisma.movie.updateMany({
        where: { userId: null },
        data: { userId: user.id },
      }),

      prisma.collection.updateMany({
        where: { userId: null },
        data: { userId: user.id },
      }),
    ]);

  console.log(
    `Прив'язано фільмів: ${movies.count}`
  );

  console.log(
    `Прив'язано колекцій: ${collections.count}`
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
