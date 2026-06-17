import { motion } from "framer-motion";
import { FaShieldAlt } from "react-icons/fa";
import { Link } from "react-router-dom";

function Home() {

const techStack = [
"React.js",
"Vite",
"Node.js",
"Express.js",
"Supabase",
"SHA-256",
"QR Tech",
"Axios",
"Router",
"Framer Motion",
"CSV",
"JSON"
];

return (
<div
style={{
minHeight: "100vh",
background:
"linear-gradient(135deg,#050816,#0f172a,#1e1b4b)",
display: "flex",
justifyContent: "center",
alignItems: "center",
overflow: "hidden",
position: "relative"
}}
>

  <div
    style={{
      position: "absolute",
      width: "400px",
      height: "400px",
      borderRadius: "50%",
      background:
        "rgba(168,85,247,0.15)",
      filter: "blur(120px)",
      top: "-100px",
      left: "-100px"
    }}
  />

  <div
    style={{
      position: "absolute",
      width: "350px",
      height: "350px",
      borderRadius: "50%",
      background:
        "rgba(59,130,246,0.15)",
      filter: "blur(120px)",
      bottom: "-100px",
      right: "-100px"
    }}
  />

  <motion.div
    initial={{
      opacity: 0,
      y: 50
    }}
    animate={{
      opacity: 1,
      y: 0
    }}
    transition={{
      duration: 1
    }}
    style={{
      width: "90%",
      maxWidth: "700px",
      padding: "40px",
      borderRadius: "30px",
      background:
        "rgba(255,255,255,0.08)",
      backdropFilter:
        "blur(25px)",
      border:
        "1px solid rgba(255,255,255,0.1)",
      textAlign: "center",
      color: "white",
      boxShadow:
        "0 0 50px rgba(168,85,247,0.25)"
    }}
  >

    <div
      style={{
        width: "90px",
        height: "90px",
        margin: "auto",
        borderRadius: "50%",
        background:
          "linear-gradient(135deg,#8b5cf6,#6366f1)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontSize: "35px"
      }}
    >
      <FaShieldAlt />
    </div>

    <h1
      style={{
        marginTop: "25px",
        fontSize: "2.5rem"
      }}
    >
      Blockchain Product
      Authentication
    </h1>

    <p
      style={{
        color: "#cbd5e1"
      }}
    >
      Verify Product Authenticity
      using QR + Blockchain
    </p>

    <p
      style={{
        fontSize: "13px",
        color: "#94a3b8"
      }}
    >
      React • Vite • Node.js •
      Express • Supabase • SHA-256
    </p>

    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "10px",
        marginTop: "25px"
      }}
    >
      {techStack.map((tech) => (
        <span
          key={tech}
          style={{
            padding: "8px 14px",
            borderRadius: "20px",
            background:
              "rgba(255,255,255,0.08)",
            fontSize: "13px"
          }}
        >
          {tech}
        </span>
      ))}
    </div>

    <Link to="/dashboard">
      <motion.button
        whileHover={{
          scale: 1.05
        }}
        whileTap={{
          scale: 0.95
        }}
        style={{
          marginTop: "30px",
          padding:
            "14px 35px",
          border: "none",
          borderRadius: "15px",
          background:
            "linear-gradient(135deg,#8b5cf6,#6366f1)",
          color: "white",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        Open Dashboard →
      </motion.button>
    </Link>

  </motion.div>

</div>
);
}

export default Home;
