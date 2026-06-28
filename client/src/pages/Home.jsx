import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { getAllIssues } from "../api/issue";

function Home() {

  const [issues, setIssues] = useState([]);

  useEffect(() => {
    async function fetchData() {

      const res = await getAllIssues();

      setIssues(res.data.data);

    }

    fetchData();

  }, []);

  return (
    <MapContainer
      center={[28.6139,77.2090]}
      zoom={12}
      style={{
        height:"100vh",
        width:"100%"
      }}
    >

      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {
        issues.map((issue)=>(
          <Marker
            key={issue._id}
            position={[
              issue.location.latitude,
              issue.location.longitude
            ]}
          >

            <Popup>

              <h2>{issue.title}</h2>

              <p>{issue.status}</p>

              <img
                src={issue.images[0]}
                width="200"
              />

            </Popup>

          </Marker>
        ))
      }

    </MapContainer>
  );
}

export default Home;