-- CreateTable
CREATE TABLE "Product" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "price" DOUBLE PRECISION NOT NULL,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "soldCount" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Product_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Product_name_key" ON "Product"("name");
CREATE UNIQUE INDEX "Product_slug_key" ON "Product"("slug");

-- Insert default products FIRST
INSERT INTO "Product" ("id", "name", "slug", "price", "stock", "soldCount", "isActive", "createdAt", "updatedAt")
VALUES 
    (gen_random_uuid()::text, 'T-Shirt', 'tshirt', 299.99, 100, 0, true, NOW(), NOW()),
    (gen_random_uuid()::text, 'Sweatshirt', 'sweatshirt', 449.99, 75, 0, true, NOW(), NOW());

-- Add productId column (nullable first)
ALTER TABLE "Order" ADD COLUMN "productId" TEXT;

-- Set default productId for existing orders
UPDATE "Order" 
SET "productId" = (SELECT "id" FROM "Product" WHERE "slug" = 'tshirt' LIMIT 1)
WHERE "productId" IS NULL;

-- Now make it NOT NULL
ALTER TABLE "Order" ALTER COLUMN "productId" SET NOT NULL;

-- CreateIndex
CREATE INDEX "Order_productId_idx" ON "Order"("productId");

-- AddForeignKey
ALTER TABLE "Order" ADD CONSTRAINT "Order_productId_fkey" FOREIGN KEY ("productId") REFERENCES "Product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;