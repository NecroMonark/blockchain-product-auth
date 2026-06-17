import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import API_URL from "../config/api";

function EditProduct() {

  const { productId } =
    useParams();

  const navigate =
    useNavigate();

  const [productName,
    setProductName] =
    useState("");

  const [manufacturer,
    setManufacturer] =
    useState("");

  const [category,
    setCategory] =
    useState("");

  useEffect(() => {

    axios
      .get(
        `${API_URL}/api/products/verify/${productId}`
      )
      .then((res) => {

        const p =
          res.data.product;

        setProductName(
          p.product_name
        );

        setManufacturer(
          p.manufacturer
        );

        setCategory(
          p.category
        );

      });

  }, [productId]);

  const updateProduct =
    async () => {

      try {

        await axios.put(
          `${API_URL}/api/products/update/${productId}`,
          {
            productName,
            manufacturer,
            category
          }
        );

        alert(
          "Product Updated"
        );

        navigate(
          "/products"
        );

      } catch (error) {

        console.log(error);

        alert(
          "Update Failed"
        );

      }

    };

  return (

    <div
      style={{
        padding: "30px",
        color: "white",
        minHeight: "100vh",
        background: "#0f172a"
      }}
    >

      <h1>
        Edit Product
      </h1>

      <input
        value={productName}
        onChange={(e)=>
          setProductName(
            e.target.value
          )
        }
        placeholder="Product Name"
        style={{
          width:"100%",
          padding:"12px",
          marginTop:"15px"
        }}
      />

      <input
        value={manufacturer}
        onChange={(e)=>
          setManufacturer(
            e.target.value
          )
        }
        placeholder="Manufacturer"
        style={{
          width:"100%",
          padding:"12px",
          marginTop:"15px"
        }}
      />

      <input
        value={category}
        onChange={(e)=>
          setCategory(
            e.target.value
          )
        }
        placeholder="Category"
        style={{
          width:"100%",
          padding:"12px",
          marginTop:"15px"
        }}
      />

      <button
        onClick={updateProduct}
        style={{
          marginTop:"20px",
          padding:"12px 25px",
          background:"#2563eb",
          color:"white"
        }}
      >
        Save Changes
      </button>

    </div>

  );

}

export default EditProduct;
