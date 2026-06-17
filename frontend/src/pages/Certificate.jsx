import { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import API_URL from "../config/api";

function Certificate() {

const { productId } = useParams();

const [product, setProduct] =
useState(null);

const certificateRef =
useRef();

useEffect(() => {

axios
  .get(
    `${API_URL}/api/products/verify/${productId}`
  )
  .then((res) => {

    setProduct(
      res.data.product
    );

  })
  .catch(console.error);

}, [productId]);

const downloadPDF = async () => {

const element =
  certificateRef.current;

const canvas =
  await html2canvas(element);

const imgData =
  canvas.toDataURL("image/png");

const pdf =
  new jsPDF(
    "p",
    "mm",
    "a4"
  );

const pdfWidth =
  pdf.internal.pageSize.getWidth();

const pdfHeight =
  (canvas.height * pdfWidth)
  / canvas.width;

pdf.addImage(
  imgData,
  "PNG",
  0,
  0,
  pdfWidth,
  pdfHeight
);

pdf.save(
  `${product.product_id}-certificate.pdf`
);


};

if (!product)
return <h2>Loading...</h2>;

return (

<div
  style={{
    minHeight: "100vh",
    background:
      "linear-gradient(135deg,#0f172a,#1e293b)",
    padding: "40px",
    color: "white"
  }}
>

  <div
    ref={certificateRef}
    style={{
      maxWidth: "900px",
      margin: "auto",
      background: "#ffffff",
      color: "#111",
      padding: "40px",
      borderRadius: "25px",
      border: "8px solid #d4af37",
      textAlign: "center",
      boxShadow:
        "0 10px 40px rgba(0,0,0,0.3)"
    }}
  >

    <h1
      style={{
        color: "#2563eb",
        fontSize: "40px",
        marginBottom: "15px"
      }}
    >
      CERTIFICATE OF AUTHENTICITY
    </h1>

    <p
      style={{
        color: "#666"
      }}
    >
      Blockchain Product Authentication System
    </p>

    <hr />

    <h2
      style={{
        marginTop: "25px"
      }}
    >
      {product.product_name}
    </h2>

    <p>
      <strong>Product ID:</strong>
      {" "}
      {product.product_id}
    </p>

    <p>
      <strong>Manufacturer:</strong>
      {" "}
      {product.manufacturer}
    </p>

    <p>
      <strong>Category:</strong>
      {" "}
      {product.category}
    </p>

    <p>
      <strong>Verification Count:</strong>
      {" "}
      {product.verification_count}
    </p>

    <img
      src={product.qr_code}
      alt="QR"
      width="160"
      style={{
        marginTop: "20px"
      }}
    />

    <h3
      style={{
        marginTop: "25px",
        color: "#2563eb"
      }}
    >
      Blockchain Hash
    </h3>

    <textarea
      readOnly
      rows="4"
      value={
        product.blockchain_hash
      }
      style={{
        width: "100%",
        padding: "10px",
        borderRadius: "10px"
      }}
    />

    <h2
      style={{
        color: "#16a34a",
        marginTop: "30px"
      }}
    >
      ✓ VERIFIED GENUINE PRODUCT
    </h2>

    <div
      style={{
        marginTop: "30px"
      }}
    >

      <hr />

      <h3>
        Authorized Verification System
      </h3>

    </div>

    <p>
      Certificate No:
      {" "}
      CERT-{product.product_id}
    </p>

    <p>
      Issue Date:
      {" "}
      {new Date().toLocaleDateString()}
    </p>

  </div>

  <div
    style={{
      textAlign: "center"
    }}
  >

    <button
      onClick={downloadPDF}
      style={{
        marginTop: "25px",
        padding: "14px 28px",
        background: "#2563eb",
        color: "white",
        border: "none",
        borderRadius: "10px",
        fontSize: "16px"
      }}
    >
      Download PDF Certificate
    </button>

  </div>

</div>

);

}

export default Certificate;
