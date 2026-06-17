import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../config/api";
import {
Link,
useNavigate
} from "react-router-dom";

import {
FaPlus,
FaBox,
FaQrcode,
FaCertificate,
FaChartBar,
FaCog
} from "react-icons/fa";

import { motion } from "framer-motion";

function Dashboard() {

const navigate =
useNavigate();

const [stats, setStats] =
useState({
totalProducts: 0,
totalVerifications: 0,
topProduct: null
});

useEffect(() => {

fetchStats();

}, []);

const fetchStats = async () => {

try {

  const response =
    await axios.get(
      `${API_URL}/api/products/analytics`
    );

  setStats(
    response.data
  );

} catch (error) {

  console.log(error);

}

};

const logout = () => {

localStorage.removeItem(
  "isAdmin"
);

navigate("/login");

};

const cards = [

{
  title: "Add Product",
  icon:
    <FaPlus
      size={40}
      color="#2563eb"
    />,
  link: "/add-product"
},

{
  title: "Product List",
  icon:
    <FaBox
      size={40}
      color="#2563eb"
    />,
  link: "/products"
},

{
  title: "Scan QR",
  icon:
    <FaQrcode
      size={40}
      color="#2563eb"
    />,
  link: "/scan"
},

{
  title: "Certificates",
  icon:
    <FaCertificate
      size={40}
      color="#2563eb"
    />,
  link: "/certificates"
},

{
  title: "Analytics",
  icon:
    <FaChartBar
      size={40}
      color="#2563eb"
    />,
  link: "/analytics"
},

{
  title: "Verification Logs",
  icon:
    <FaBox
      size={40}
      color="#16a34a"
    />,
  link: "/logs"
},

{
  title: "Settings",
  icon:
    <FaCog
      size={40}
      color="#f59e0b"
    />,
  link: "/settings"
}

];

return (

<div
  style={{
    minHeight: "100vh",
    padding: "30px",
    background:
      "linear-gradient(135deg,#0f172a,#1e293b)"
  }}
>

  <h1
    style={{
      textAlign: "center",
      color: "#ffffff",
      marginBottom: "20px",
      fontSize: "32px"
    }}
  >
    Blockchain Product Dashboard
  </h1>

  <div
    style={{
      textAlign: "center",
      marginBottom: "30px"
    }}
  >

    <button
      onClick={logout}
      style={{
        background: "#dc2626",
        color: "white",
        border: "none",
        padding: "12px 25px",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: "bold"
      }}
    >
      Logout
    </button>

  </div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit,minmax(250px,1fr))",
      gap: "20px",
      marginBottom: "40px"
    }}
  >

    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "15px",
        color: "white",
        textAlign: "center"
      }}
    >
      <h3>Total Products</h3>
      <h1>{stats.totalProducts}</h1>
    </div>

    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "15px",
        color: "white",
        textAlign: "center"
      }}
    >
      <h3>Total Verifications</h3>
      <h1>{stats.totalVerifications}</h1>
    </div>

    <div
      style={{
        background: "#1e293b",
        padding: "20px",
        borderRadius: "15px",
        color: "white",
        textAlign: "center"
      }}
    >
      <h3>Most Verified Product</h3>

      <h2>
        {
          stats.topProduct
          ? stats.topProduct.product_name
          : "No Data"
        }
      </h2>

    </div>

  </div>

  <div
    style={{
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit,minmax(250px,1fr))",
      gap: "20px"
    }}
  >

    {cards.map(
      (card, index) => (

        <motion.div
          key={index}
          whileHover={{
            scale: 1.05
          }}
        >

          <Link
            to={card.link}
            style={{
              textDecoration: "none"
            }}
          >

            <div
              style={{
                background: "#ffffff",
                padding: "30px",
                borderRadius: "20px",
                textAlign: "center",
                boxShadow:
                  "0 10px 30px rgba(0,0,0,0.25)"
              }}
            >

              <div
                style={{
                  marginBottom: "15px"
                }}
              >
                {card.icon}
              </div>

              <h2
                style={{
                  color: "#111827",
                  fontSize: "20px",
                  fontWeight: "700"
                }}
              >
                {card.title}
              </h2>

            </div>

          </Link>

        </motion.div>

      )
    )}

  </div>

  <div
    style={{
      textAlign: "center",
      color: "#94a3b8",
      marginTop: "40px"
    }}
  >
    Blockchain Product Authentication System
    <br />
    Version 1.0
  </div>

</div>

);

}

export default Dashboard;
