const express = require("express");
const supabase = require("../config/supabase");
const router = express.Router();

const {
  addProduct,
  getProducts,
  verifyProduct,
  deleteProduct,
  updateProduct,
  getVerificationLogs
} = require("../controllers/productController");

router.post("/add", addProduct);

router.get("/all", getProducts);

router.get(
  "/verify/:productId",
  verifyProduct
);

router.delete(
  "/delete/:productId",
  deleteProduct
);

router.put(
  "/update/:productId",
  updateProduct
);
router.get(
  "/logs",
  getVerificationLogs
);

router.get("/analytics", async (req, res) => {

  try {

    const { data, error } =
      await supabase
        .from("products")
        .select("*");

    if (error) {
      return res.status(400).json(error);
    }

    const totalProducts =
      data.length;

    const totalVerifications =
      data.reduce(
        (sum, product) =>
          sum +
          (product.verification_count || 0),
        0
      );

    let topProduct = null;

    if (data.length > 0) {

      topProduct =
        data.reduce(
          (max, product) =>
            product.verification_count >
            (max?.verification_count || 0)
              ? product
              : max
        );

    }

    res.json({
      totalProducts,
      totalVerifications,
      topProduct
    });

  } catch (err) {

    res.status(500).json({
      error: err.message
    });

  }

});

module.exports = router;
