
import { useEffect, useState } from "react";
import axios from "axios";

import AlbumCard from "../Card/Card";
import styles from "./Section.module.css";

const Section = ({ title, apiEndpoint }) => {
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(apiEndpoint);
        setAlbums(response.data);
      } catch (err) {
        console.error(`Error fetching ${title}:`, err);
        setError("Unable to load albums.");
      } finally {
        setLoading(false);
      }
    };

    fetchAlbums();
  }, [apiEndpoint, title]);

  const visibleAlbums = showAll
    ? albums
    : albums.slice(0, 7);

  return (
    <section className={styles.albumSection}>
      <div className={styles.sectionHeader}>
        <h2>{title}</h2>

        {albums.length > 7 && (
          <button
            className={styles.sectionToggle}
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll ? "Collapse" : "Show all"}
          </button>
        )}
      </div>

      {loading && <p>Loading albums...</p>}

      {error && (
        <p className={styles.sectionError}>{error}</p>
      )}

      {!loading && !error && (
        <div className={styles.albumGrid}>
          {visibleAlbums.map((album) => (
            <AlbumCard
              key={album.id}
              album={album}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Section;
