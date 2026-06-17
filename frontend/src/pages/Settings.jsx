import { saveAs } from "file-saver";
import { useState } from "react";
import axios from "axios";
import API_URL from "../config/api";
import Papa from "papaparse";

function Settings() {

  const [version] =
    useState("1.0");

  const exportProducts =
    async () => {

      try {

        const response =
          await axios.get(
            `${API_URL}/api/products/all`
          );

        const products =
          response.data;

        const json =
          JSON.stringify(
            products,
            null,
            2
          );

        const blob =
          new Blob(
            [json],
            {
              type:
                "application/json"
            }
          );

        saveAs(
          blob,
          "products-backup.json"
        );

      } catch (error) {

        console.log(error);

        alert(
          "Export Failed"
        );

      }

    };

  const backupDatabase = () => {

    exportProducts();

  };

const exportCSV = async () => {

  try {

    const response =
      await axios.get(
        `${API_URL}/api/products/all`
      );

    const csv =
      Papa.unparse(
        response.data
      );

    const blob =
      new Blob(
        [csv],
        {
          type: "text/csv;charset=utf-8;"
        }
      );

    saveAs(
      blob,
      "products.csv"
    );

  } catch (error) {

    console.log(error);

    alert(
      "CSV Export Failed"
    );

  }

};

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e293b)",
        color: "white",
        padding: "30px"
      }}
    >

      <h1>
        System Settings
      </h1>

      <div
        style={{
          background:"#1e293b",
          padding:"20px",
          borderRadius:"15px",
          marginTop:"20px"
        }}
      >

        <h3>
          System Information
        </h3>

        <p>
          Version: {version}
        </p>

        <p>
          Blockchain Product Authentication System
        </p>

      </div>

      <div
        style={{
          marginTop:"20px"
        }}
      >

        <button
          onClick={exportProducts}
          style={{
            padding:"12px 20px",
            marginRight:"10px",
            background:"#2563eb",
            color:"white",
            border:"none",
            borderRadius:"10px"
          }}
        >
          Export Products
        </button>

        <button
          onClick={backupDatabase}
          style={{
            padding:"12px 20px",
            background:"#16a34a",
            color:"white",
            border:"none",
            borderRadius:"10px"
          }}
        >
          Backup Database
        </button>

<button
  onClick={exportCSV}
  style={{
    padding:"12px 20px",
    marginRight:"10px",
    background:"#f59e0b",
    color:"white",
    border:"none",
    borderRadius:"10px"
  }}
>
  Export CSV
</button>

      </div>

    </div>

  );

}

export default Settings;
