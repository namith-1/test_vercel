-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Product" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "price" REAL NOT NULL,
    "brand" TEXT NOT NULL DEFAULT 'Generic',
    "rating" REAL NOT NULL DEFAULT 4.0,
    "numReviews" INTEGER NOT NULL DEFAULT 0,
    "imageUrl" TEXT NOT NULL,
    "images" TEXT NOT NULL DEFAULT '[]',
    "category" TEXT NOT NULL,
    "stock" INTEGER NOT NULL,
    "specifications" TEXT NOT NULL DEFAULT '{}'
);
INSERT INTO "new_Product" ("category", "description", "id", "imageUrl", "images", "name", "price", "stock") SELECT "category", "description", "id", "imageUrl", "images", "name", "price", "stock" FROM "Product";
DROP TABLE "Product";
ALTER TABLE "new_Product" RENAME TO "Product";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
