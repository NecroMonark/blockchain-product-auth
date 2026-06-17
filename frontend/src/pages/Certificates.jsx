import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import API_URL from "../config/api";

function Certificates() {

  const [products, setProducts] =
    useState([]);

  useEffect(() => {

    axios
      .get(
        `${API_URL}/api/products/all`
      )
      .then((res) => {
        setProducts(res.data);
      })
      .catch((err) => {
        console.log(err);
      });

  }, []);

  return (

    <div
      style={{
        padding: "20px"
      }}
    >

      <h1>
        Certificates
      </h1>

      {products.map(product => (

        <div
          key={product.id}
          style={{
            border: "1px solid #333",
            padding: "15px",
            marginBottom: "15px",
            borderRadius: "10px"
          }}
        >

          <h2>
            {product.product_name}
          </h2>

          <p>
            Product ID:
            {" "}
            {product.product_id}
          </p>

          <Link
            to={`/certificate/${product.product_id}`}
          >
            <button
              style={{
                padding: "10px 20px",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              View Certificate
            </button>
          </Link>

        </div>

      ))}

    </div>

  );

}

export default Certificates;
