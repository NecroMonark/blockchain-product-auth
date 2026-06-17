import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import API_URL from "../config/api";
import { motion } from "framer-motion";

function ProductList() {

const [products, setProducts] = useState([]);
const [search, setSearch] = useState("");
const [categoryFilter, setCategoryFilter] =
useState("All");

useEffect(() => {
fetchProducts();
}, []);

const fetchProducts = async () => {

try {

  const response =
    await axios.get(
      `${API_URL}/api/products/all`
    );

  setProducts(response.data);

} catch (error) {

  console.log(error);

}

};

const deleteProduct = async (productId) => {

const confirmDelete =
  window.confirm(
    `Delete Product ${productId}?`
  );

if (!confirmDelete) return;

try {

  await axios.delete(
    `${API_URL}/api/products/delete/${productId}`
  );

  alert("Product Deleted");

  fetchProducts();

} catch (error) {

  console.log(error);

  alert("Failed To Delete Product");

}
};

const categories = [
"All",
...new Set(
products.map(
p => p.category || "Unknown"
)
)
];

const filteredProducts =
products.filter(product => {

  const matchesSearch =

    product.product_id
      ?.toLowerCase()
      .includes(
        search.toLowerCase()
      )

    ||

    product.product_name
      ?.toLowerCase()
      .includes(
        search.toLowerCase()
      )

    ||

    product.manufacturer
      ?.toLowerCase()
      .includes(
        search.toLowerCase()
      );

  const matchesCategory =

    categoryFilter === "All"

    ||

    product.category ===
    categoryFilter;

  return (
    matchesSearch &&
    matchesCategory
  );

});

return (

<div
  style={{
    minHeight: "100vh",
    background: "#0f172a",
    color: "white",
    padding: "30px"
  }}
>

  <h1>
    Product Management
  </h1>

  <p
    style={{
      color: "#94a3b8"
    }}
  >
    Total Products:
    {" "}
    {products.length}
    {" | "}
    Showing:
    {" "}
    {filteredProducts.length}
  </p>

  <input
    type="text"
    placeholder="🔍 Search Product..."
    value={search}
    onChange={(e) =>
      setSearch(
        e.target.value
      )
    }
    style={{
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      marginTop: "20px",
      marginBottom: "15px"
    }}
  />

  <select
    value={categoryFilter}
    onChange={(e) =>
      setCategoryFilter(
        e.target.value
      )
    }
    style={{
      width: "100%",
      padding: "12px",
      borderRadius: "10px",
      marginBottom: "25px"
    }}
  >

    {categories.map(
      (category, index) => (

        <option
          key={index}
          value={category}
        >
          {category}
        </option>

      )
    )}

  </select>

  {filteredProducts.map(product => (

    <motion.div
      key={product.id}
      whileHover={{
        scale: 1.02
      }}
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "20px",
        marginBottom: "20px"
      }}
    >

      <h2
        style={{
          color: "#38bdf8"
        }}
      >
        {product.product_name}
      </h2>

      <p>
        🆔 {product.product_id}
      </p>

      <p>
        🏭 {product.manufacturer}
      </p>

      <p>
        📦 {product.category}
      </p>

      <p>
        ✅ Verified:
        {" "}
        {product.verification_count}
        {" "}
        times
      </p>

      <div
        style={{
          marginTop: "15px"
        }}
      >

        <img
          src={product.qr_code}
          alt="QR"
          width="140"
          style={{
            background: "white",
            padding: "10px",
            borderRadius: "10px"
          }}
        />

      </div>

      <div
        style={{
          marginTop: "15px"
        }}
      >

        <h4
          style={{
            color: "#22c55e"
          }}
        >
          Blockchain Hash
        </h4>

        <textarea
          readOnly
          rows="3"
          value={
            product.blockchain_hash ||
            "Legacy Product"
          }
          style={{
            width: "100%",
            padding: "10px",
            borderRadius: "10px",
            background: "#0f172a",
            color: "#22c55e"
          }}
        />

      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "20px",
          flexWrap: "wrap"
        }}
      >

        <Link
          to={`/edit/${product.product_id}`}
        >
          <button
            style={{
              padding: "10px 15px",
              background: "#2563eb",
              color: "white",
              borderRadius: "10px"
            }}
          >
            ✏️ Edit
          </button>
        </Link>

        <Link
          to={`/certificate/${product.product_id}`}
        >
          <button
            style={{
              padding: "10px 15px",
              background: "#16a34a",
              color: "white",
              borderRadius: "10px"
            }}
          >
            📜 Certificate
          </button>
        </Link>

        <button
          onClick={() =>
            deleteProduct(
              product.product_id
            )
          }
          style={{
            padding: "10px 15px",
            background: "#dc2626",
            color: "white",
            borderRadius: "10px"
          }}
        >
          🗑 Delete
        </button>

      </div>

    </motion.div>

  ))}

</div>
);

}

export default ProductList;
