const supabase = require("../config/supabase");
const QRCode = require("qrcode");
const generateHash = require("../utils/hashGenerator");

/*
====================================
Add Product
====================================
*/
const addProduct = async (req, res) => {

  try {

    const {
      productId,
      productName,
      manufacturer,
      description,
      category
    } = req.body;

    // Generate QR Code
    const qrCode =
      await QRCode.toDataURL(
        productId
      );

    // Generate Blockchain Hash
    const blockchainHash =
      generateHash({
        productId,
        productName,
        manufacturer,
        category
      });

    // Insert Into Supabase
    const { data, error } =
      await supabase
        .from("products")
        .insert([
          {
            product_id:
              productId,

            product_name:
              productName,

            manufacturer,

            description,

            category,

            qr_code:
              qrCode,

            blockchain_hash:
              blockchainHash
          }
        ])
        .select();

    if (error) {

      return res
        .status(400)
        .json(error);

    }

    res.status(201).json({
      success: true,
      product: data
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};

/*
====================================
Get Products
====================================
*/
const getProducts = async (req, res) => {

  try {

    const { data, error } =
      await supabase
        .from("products")
        .select("*");

    if (error) {

      return res
        .status(400)
        .json(error);

    }

    res.status(200).json(
      data
    );

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};

/*
====================================
Verify Product
====================================
*/
const verifyProduct =
async (req, res) => {

  try {

    const { productId } =
      req.params;

    const { data, error } =
      await supabase
        .from("products")
        .select("*")
        .eq(
          "product_id",
          productId
        )
        .single();

    if (
      error ||
      !data
    ) {

      return res
        .status(404)
        .json({
          genuine: false,
          message:
            "Product Not Found"
        });

    }

    await supabase
      .from("products")
      .update({
        verification_count:
          data.verification_count + 1
      })
      .eq(
        "product_id",
        productId
      );
await supabase
  .from("verification_logs")
  .insert([
    {
      product_id: productId
    }
  ]);
    res.json({
      genuine: true,
      product: data
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};

/*
====================================
Delete Product
====================================
*/
const deleteProduct = async (req, res) => {

  try {

    const { productId } = req.params;

    const { error } =
      await supabase
        .from("products")
        .delete()
        .eq(
          "product_id",
          productId
        );

    if (error) {

      return res
        .status(400)
        .json(error);

    }

    res.json({
      success: true,
      message:
        "Product Deleted"
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};

/*
====================================
Update Product
====================================
*/
const updateProduct = async (req, res) => {

  try {

    const { productId } =
      req.params;

    const {
      productName,
      manufacturer,
      category
    } = req.body;

    const { data, error } =
      await supabase
        .from("products")
        .update({
          product_name:
            productName,

          manufacturer,

          category
        })
        .eq(
          "product_id",
          productId
        )
        .select();

    if (error) {

      return res
        .status(400)
        .json(error);

    }

    res.json({
      success: true,
      product: data
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};

/*
====================================
Verification Logs
====================================
*/
const getVerificationLogs =
async (req, res) => {

  try {

    const { data, error } =
      await supabase
        .from("verification_logs")
        .select("*")
        .order(
          "verified_at",
          {
            ascending: false
          }
        );

    if (error) {

      return res
        .status(400)
        .json(error);

    }

    res.json(data);

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

};

module.exports = {
  addProduct,
  getProducts,
  verifyProduct,
  deleteProduct,
  updateProduct,
getVerificationLogs
};
