import { useEffect, useState } from "react";
import { Html5QrcodeScanner } from "html5-qrcode";
import axios from "axios";
import API_URL from "../config/api";

function ScanQR() {

  const [productId, setProductId] =
    useState("");

  const [product, setProduct] =
    useState(null);

  const [message, setMessage] =
    useState("");

  useEffect(() => {

    const scanner =
      new Html5QrcodeScanner(
        "reader",
        {
          fps: 5,
          qrbox: {
            width: 250,
            height: 250
          }
        },
        false
      );

    scanner.render(

      async (decodedText) => {

        setProductId(decodedText);

        scanner.clear();

        try {

          const response =
            await axios.get(
  `${API_URL}/api/products/verify/${decodedText}`
)

          setProduct(
            response.data.product
          );

          setMessage(
            "✅ Genuine Product"
          );

        } catch {

          setMessage(
            "❌ Fake Product"
          );

        }

      },

      (error) => {
        console.log(error);
      }

    );

    return () => {
      scanner.clear()
      .catch(() => {});
    };

  }, []);

  return (
    <div
      style={{
        padding: "20px",
        textAlign: "center"
      }}
    >

      <h1>
        Scan Product QR Code
      </h1>

      <div id="reader"></div>

      {productId && (
        <>
          <h2>
            Product ID:
          </h2>

          <p>
            {productId}
          </p>
        </>
      )}

      <h2>{message}</h2>

      {product && (
        <div>

          <h3>
            Product Details
          </h3>

          <p>
            Name:
            {product.product_name}
          </p>

          <p>
            Manufacturer:
            {product.manufacturer}
          </p>

          <p>
            Category:
            {product.category}
          </p>

          <p>
            Blockchain Hash:
            {product.blockchain_hash}
          </p>

          <p>
            Verification Count:
            {product.verification_count}
          </p>

        </div>
      )}

    </div>
  );
}

export default ScanQR;
