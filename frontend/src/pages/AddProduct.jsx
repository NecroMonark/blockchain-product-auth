import { useState } from "react";
import { addProduct } from "../api/productApi";

function AddProduct() {

  const [formData, setFormData] =
  useState({
    productId: "",
    productName: "",
    manufacturer: "",
    description: "",
    category: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
      e.target.value
    });

  };

  const handleSubmit =
  async (e) => {

    e.preventDefault();

    try {

      const response =
      await addProduct(formData);

      alert(
        "Product Added Successfully"
      );

      console.log(response);

      setFormData({
        productId:"",
        productName:"",
        manufacturer:"",
        description:"",
        category:""
      });

    } catch (error) {

      console.log(error);

      alert(
        "Failed To Add Product"
      );

    }

  };

  return (

    <div
      style={{
        padding:"20px"
      }}
    >

      <h1>
        Add Product
      </h1>

      <hr />

      <form
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          name="productId"
          placeholder="Product ID"
          value={formData.productId}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="productName"
          placeholder="Product Name"
          value={formData.productName}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="manufacturer"
          placeholder="Manufacturer"
          value={formData.manufacturer}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Add Product
        </button>

      </form>

    </div>

  );

}

export default AddProduct;
