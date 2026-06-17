import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const handleLogin = () => {

    if (
      username === "admin" &&
      password === "admin123"
    ) {

      localStorage.setItem(
        "isAdmin",
        "true"
      );

      navigate("/dashboard");

    } else {

      alert(
        "Invalid Credentials"
      );

    }

  };

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(135deg,#09051d,#12072d,#1f0b45)",
        position: "relative",
        overflow: "hidden"
      }}
    >

      <div
        style={{
          position: "absolute",
          width: "400px",
          height: "400px",
          background:
            "rgba(168,85,247,0.15)",
          borderRadius: "50%",
          filter: "blur(100px)",
          top: "-100px",
          right: "-100px"
        }}
      />

      <div
        style={{
          width: "360px",
          padding: "35px",
          borderRadius: "25px",
          background:
            "rgba(255,255,255,0.05)",
          backdropFilter: "blur(20px)",
          border:
            "1px solid rgba(168,85,247,0.4)",
          boxShadow:
            "0 0 30px rgba(168,85,247,0.2)",
          color: "white"
        }}
      >

        <div
          style={{
            textAlign: "center",
            marginBottom: "25px"
          }}
        >

          <div
            style={{
              width: "70px",
              height: "70px",
              margin: "auto",
              borderRadius: "20px",
              background:
                "linear-gradient(135deg,#9333ea,#c026d3)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "30px"
            }}
          >
            🛡️
          </div>

          <h1
            style={{
              marginTop: "15px",
              marginBottom: "5px"
            }}
          >
            Admin
            <span
              style={{
                color: "#c026d3"
              }}
            >
              Panel
            </span>
          </h1>

          <p
            style={{
              color: "#cbd5e1",
              fontSize: "14px"
            }}
          >
            Sign in to your dashboard
          </p>

        </div>

        <label>
          Username
        </label>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) =>
            setUsername(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "8px",
            marginBottom: "20px",
            borderRadius: "12px",
            border:
              "1px solid rgba(255,255,255,0.1)",
            background:
              "rgba(255,255,255,0.05)",
            color: "white",
            outline: "none"
          }}
        />

        <label>
          Password
        </label>

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "8px",
            marginBottom: "25px",
            borderRadius: "12px",
            border:
              "1px solid rgba(255,255,255,0.1)",
            background:
              "rgba(255,255,255,0.05)",
            color: "white",
            outline: "none"
          }}
        />

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "15px",
            border: "none",
            borderRadius: "12px",
            background:
              "linear-gradient(90deg,#9333ea,#d946ef)",
            color: "white",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer"
          }}
        >
          Sign In →
        </button>

      </div>

    </div>

  );

}

export default Login;
