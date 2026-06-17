const mongoose = require("mongoose");

const ProductSchema =
  new mongoose.Schema(
    {
      productId: {
        type: String,
        required: true,
        unique: true,
      },

      productName: {
        type: String,
        required: true,
      },

      manufacturer: {
        type: String,
        required: true,
      },

      description: {
        type: String,
        default: "",
      },

      category: {
        type: String,
        default: "",
      },

      manufacturingDate: {
        type: String,
        default: "",
      },

      expiryDate: {
        type: String,
        default: "",
      },

      blockchainHash: {
        type: String,
        default: "",
      },

      qrCode: {
        type: String,
        default: "",
      },

      verificationCount: {
        type: Number,
        default: 0,
      }
    },
    {
      timestamps: true,
    }
  );

module.exports =
mongoose.model(
  "Product",
  ProductSchema
);
