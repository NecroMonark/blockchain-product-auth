import { useEffect, useState } from "react";
import axios from "axios";
import API_URL from "../config/api";

function VerificationLogs() {

  const [logs, setLogs] =
    useState([]);

  useEffect(() => {

    fetchLogs();

  }, []);

  const fetchLogs = async () => {

    try {

      const response =
        await axios.get(
          `${API_URL}/api/products/logs`
        );

      setLogs(
        response.data
      );

    } catch (error) {

      console.log(error);

    }

  };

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
        Verification History
      </h1>

      <p>
        Total Logs:
        {" "}
        {logs.length}
      </p>

      {logs.map(log => (

        <div
          key={log.id}
          style={{
            background: "#1e293b",
            padding: "15px",
            borderRadius: "12px",
            marginBottom: "15px"
          }}
        >

          <h3>
            Product:
            {" "}
            {log.product_id}
          </h3>

          <p>
            Verified At:
            {" "}
            {new Date(
              log.verified_at
            ).toLocaleString()}
          </p>

        </div>

      ))}

    </div>

  );

}

export default VerificationLogs;
