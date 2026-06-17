const crypto = require("crypto");

function generateHash(product) {

  const data = `
    ${product.productId}
    ${product.productName}
    ${product.manufacturer}
    ${product.category}
  `;

  return crypto
    .createHash("sha256")
    .update(data)
    .digest("hex");
}

module.exports = generateHash;
