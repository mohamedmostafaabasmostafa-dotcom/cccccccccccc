// components/Gallery.js
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../lib/firebase";

export default function Gallery() {
  const [paintings, setPaintings] = useState([]);

  useEffect(() => {
    const fetchPaintings = async () => {
      const querySnapshot = await getDocs(collection(db, "paintings"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setPaintings(data);
    };

    fetchPaintings();
  }, []);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "20px",
        padding: "20px",
      }}
    >
      {paintings.map((p) => (
        <div key={p.id} style={{ textAlign: "center" }}>
          <img src={p.imageUrl} alt={p.title} width="400" height="300" />
          <p>{p.title}</p>
        </div>
      ))}
    </div>
  );
}
