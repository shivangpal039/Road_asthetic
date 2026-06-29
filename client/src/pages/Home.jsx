import Navbar from "../components/Navbar";
import Map from "../components/Map";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      <div style={styles.hero}>
        <h1>Road Aesthetic System</h1>
        <p>Report issues, track problems, improve your city</p>

        <button
          style={styles.btn}
          onClick={() => navigate("/login")}
        >
          Get Started
        </button>
      </div>

      <div style={styles.section}>
        <h2>Live Issue Map</h2>
        <Map />
      </div>
    </>
  );
}

const styles = {
  hero: {
    height: "60vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    background: "#f5f5f5",
  },
  btn: {
    padding: "10px 20px",
    marginTop: "10px",
    cursor: "pointer",
    background: "black",
    color: "white",
    border: "none",
  },
  section: {
    padding: "20px",
  },
};

export default Home;