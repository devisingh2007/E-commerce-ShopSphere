import fs from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;

  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const value = trimmed
      .slice(eqIndex + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = value;
    }
  }
}

loadEnvLocal();

const MONGODB_URI = process.env.MONGODB_URI || process.env.DATABASE_URL;
if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI or DATABASE_URL in environment.");
  process.exit(1);
}

const variantSchema = new mongoose.Schema(
  {
    id: String,
    name: String,
    inStock: Boolean,
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    legacyId: { type: Number, index: true },
    name: { type: String, required: true, trim: true },
    slug: { type: String, trim: true },
    description: { type: String, trim: true, default: "" },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, default: 0, min: 0 },
    category: { type: String, required: true, trim: true, index: true },
    subCategory: { type: String, trim: true, default: "general" },
    brand: { type: String, trim: true, default: "ShopSphere" },
    images: { type: [String], default: [] },
    variants: { type: [variantSchema], default: [] },
    rating: { type: Number, default: 4.5 },
    numReviews: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: String,
    image: String,
    role: { type: String, enum: ["USER", "ADMIN"], default: "USER" },
  },
  { timestamps: true }
);

const orderItemSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name: String,
    price: Number,
    quantity: Number,
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [orderItemSchema],
    total: Number,
    status: {
      type: String,
      enum: ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"],
      default: "PENDING",
    },
    shippingAddress: String,
  },
  { timestamps: true }
);

const Product =
  mongoose.models.Product || mongoose.model("Product", productSchema);
const User = mongoose.models.User || mongoose.model("User", userSchema);
const Order = mongoose.models.Order || mongoose.model("Order", orderSchema);

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB:", mongoose.connection.name);

  const existingProductCount = await Product.countDocuments();
  if (existingProductCount === 0) {
    const dataPath = path.join(process.cwd(), "src", "data", "products.json");
    const rawProducts = JSON.parse(fs.readFileSync(dataPath, "utf8"));

    const docs = rawProducts.map((item) => {
      const stock = item.stock ?? 0;
      return {
        legacyId: item.id,
        name: item.name,
        slug: item.slug,
        description: item.description || "",
        price: item.price,
        stock,
        category: item.category,
        subCategory: item.subcategory || "general",
        brand: item.brand || "ShopSphere",
        images: item.image ? [item.image] : ["/images/logo.png"],
        variants: [
          { id: "v1", name: "Standard", inStock: stock > 0 },
          { id: "v2", name: "Black Edition", inStock: stock > 0 },
          { id: "v3", name: "Limited Edition", inStock: stock > 5 },
        ],
        rating: item.rating ?? 4.5,
        numReviews: item.reviewCount ?? 0,
        isFeatured: Boolean(item.isFeatured),
        isActive: item.isActive !== false,
      };
    });

    await Product.insertMany(docs, { ordered: false });
    console.log(`Seeded ${docs.length} products into MongoDB.`);
  } else {
    console.log(
      `Skipped product seed (${existingProductCount} products already exist).`
    );
  }

  const adminPasswordHash = await bcrypt.hash("Admin@123", 10);
  const userPasswordHash = await bcrypt.hash("User@123", 10);

  const adminUser = await User.findOneAndUpdate(
    { email: "admin@shopsphere.com" },
    {
      $setOnInsert: {
        name: "Store Admin",
        email: "admin@shopsphere.com",
        password: adminPasswordHash,
        role: "ADMIN",
      },
    },
    { upsert: true, returnDocument: "after" }
  );

  const customerUser = await User.findOneAndUpdate(
    { email: "user@shopsphere.com" },
    {
      $setOnInsert: {
        name: "Demo Customer",
        email: "user@shopsphere.com",
        password: userPasswordHash,
        role: "USER",
      },
    },
    { upsert: true, returnDocument: "after" }
  );

  const secondCustomer = await User.findOneAndUpdate(
    { email: "other@shopsphere.com" },
    {
      $setOnInsert: {
        name: "Second Customer",
        email: "other@shopsphere.com",
        password: userPasswordHash,
        role: "USER",
      },
    },
    { upsert: true, returnDocument: "after" }
  );

  console.log(
    "Seeded users:",
    adminUser.email,
    customerUser.email,
    secondCustomer.email
  );

  const existingOrderCount = await Order.countDocuments();
  if (existingOrderCount === 0) {
    const sampleProducts = await Product.find({ isActive: true }).limit(3);
    if (sampleProducts.length >= 2) {
      await Order.create([
        {
          orderNumber: "ORD-1001",
          user: customerUser._id,
          items: [
            {
              product: sampleProducts[0]._id,
              name: sampleProducts[0].name,
              price: sampleProducts[0].price,
              quantity: 1,
            },
          ],
          total: sampleProducts[0].price,
          status: "PENDING",
          shippingAddress: "123 MG Road, Bengaluru, Karnataka 560001",
        },
        {
          orderNumber: "ORD-1002",
          user: customerUser._id,
          items: [
            {
              product: sampleProducts[1]._id,
              name: sampleProducts[1].name,
              price: sampleProducts[1].price,
              quantity: 2,
            },
          ],
          total: sampleProducts[1].price * 2,
          status: "DELIVERED",
          shippingAddress: "123 MG Road, Bengaluru, Karnataka 560001",
        },
        {
          orderNumber: "ORD-1003",
          user: secondCustomer._id,
          items: [
            {
              product: sampleProducts[0]._id,
              name: sampleProducts[0].name,
              price: sampleProducts[0].price,
              quantity: 1,
            },
          ],
          total: sampleProducts[0].price,
          status: "SHIPPED",
          shippingAddress: "45 Park Street, Kolkata, West Bengal 700016",
        },
      ]);
      console.log("Seeded 3 sample orders.");
    }
  } else {
    console.log(
      `Skipped order seed (${existingOrderCount} orders already exist).`
    );
  }

  await mongoose.disconnect();
  console.log("Seed completed successfully.");
}

seed().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
