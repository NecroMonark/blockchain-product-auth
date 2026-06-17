import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../config/api";

function Analytics() {

  const [analytics, setAnalytics] =
    useState(null);

  useEffect(() => {

    fetchAnalytics();

  }, []);

  const fetchAnalytics =
    async () => {

      try {

        const response =
          await axios.get(
            `${API_URL}/api/products/analytics`
          );

        setAnalytics(
          response.data
        );

      } catch (error) {

        console.log(error);

      }

    };

  if (!analytics) {

    return (
      <h1
        style={{
          color: "white",
          padding: "30px"
        }}
      >
        Loading Analytics...
      </h1>
    );

  }

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "30px"
      }}
    >

      <h1
        style={{
          marginBottom: "30px"
        }}
      >
        Analytics Dashboard
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px"
        }}
      >

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "20px"
          }}
        >
          <h2>Total Products</h2>

          <h1
            style={{
              color: "#38bdf8"
            }}
          >
            {analytics.totalProducts}
          </h1>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "20px"
          }}
        >
          <h2>Total Verifications</h2>

          <h1
            style={{
              color: "#22c55e"
            }}
          >
            {analytics.totalVerifications}
          </h1>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "20px"
          }}
        >
          <h2>Top Product</h2>

          <h3
            style={{
              color: "#facc15"
            }}
          >
            {
              analytics.topProduct
                ?.product_name ||
              "No Products"
            }
          </h3>

          <p>
            Verified:
            {" "}
            {
              analytics.topProduct
                ?.verification_count || 0
            }
            {" "}
            times
          </p>

        </div>

      </div>

    </div>

  );

}

export default Analytics;
