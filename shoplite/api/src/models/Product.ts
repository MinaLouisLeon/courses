// The Product model: the schema says what a product looks like, MongoDB stores it, Mongoose checks it.
import mongoose, { Schema, type InferSchemaType, type HydratedDocument } from "mongoose";

const SLUG = /^[a-z0-9-]+$/;

const productSchema = new Schema(
  {
    // The public id in URLs (/api/products/lamp). MongoDB's own _id stays internal.
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true, match: [SLUG, "Use lowercase letters, digits and dashes"] },
    name: { type: String, required: [true, "Enter a name"], trim: true, minlength: 3, maxlength: 80 },
    category: { type: String, required: true, trim: true, index: true },
    price: {
      type: Number,
      required: true,
      min: [1, "The price must be at least 1 EGP"],
      validate: { validator: Number.isInteger, message: "Prices are whole pounds" },
    },
    was: {
      type: Number,
      default: null,
      // A custom validator can see the rest of the document: the old price must be higher than the price
      validate: {
        validator(this: { price: number }, was: number | null) {
          return was === null || was > this.price;
        },
        message: "The old price must be more than the price",
      },
    },
    stock: { type: Number, default: 0, min: [0, "Stock can't be negative"], validate: { validator: Number.isInteger, message: "Stock is a whole number" } },
    short: { type: String, required: true, trim: true, maxlength: 120 },
    description: { type: String, default: "", trim: true },
    specs: { type: Map, of: String, default: {} },
    // Kept up to date from the reviews (models/Review.ts): read on every product page, so stored, not computed
    rating: { type: new Schema({ average: { type: Number, default: 0 }, count: { type: Number, default: 0 } }, { _id: false }), default: () => ({}) },
  },
  {
    timestamps: true, // createdAt and updatedAt, kept up to date by Mongoose
    id: false, // no automatic "id" virtual: we expose the slug as "id" instead
    toJSON: {
      virtuals: true,
      // What the API sends: the shape the React shop already knows ({ id, name, … }), without MongoDB's internals
      transform(_doc, ret: Record<string, unknown>) {
        ret.id = ret.slug;
        delete ret._id;
        delete ret.__v;
        delete ret.slug;
        return ret;
      },
    },
  },
);

// A virtual: computed, not stored
productSchema.virtual("onSale").get(function () {
  return this.was !== null && this.was !== undefined;
});

// Indexes for the queries the API runs: search, and a category list sorted by price
productSchema.index({ name: "text", short: "text" });
productSchema.index({ category: 1, price: 1 });

export type ProductFields = InferSchemaType<typeof productSchema>;
export type ProductDoc = HydratedDocument<ProductFields>;

// mongoose.models.Product ?? …: reuse the model if this file is loaded twice (watch mode, tests)
export const Product = (mongoose.models.Product as mongoose.Model<ProductFields>) ?? mongoose.model("Product", productSchema);
