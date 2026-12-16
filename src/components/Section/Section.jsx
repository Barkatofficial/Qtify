
import { useEffect, useState } from "react";
import axios from "axios";

import AlbumCard from "../Card/Card";
import Carousel from "../Carousel/Carousel";

import styles from "./Section.module.css";

const Section = ({ title, apiEndpoint }) => {
  const [albums, setAlbums] = useState([]);
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const fetchAlbums = async () => {
      try {
        const response = await axios.get(apiEndpoint);
        setAlbums(response.data);
      } catch (error) {
        console.error("Error fetching albums:", error);
      }
    };

    fetchAlbums();
  }, [apiEndpoint]);

  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2>{title}</h2>

        <button
          className={styles.toggleButton}
          onClick={() => setIsCollapsed((previous) => !previous)}
        >
          {isCollapsed ? "Show All" : "Collapse"}
        </button>
      </div>

      {isCollapsed ? (
        <Carousel
          data={albums}
          renderComponent={(album) => (
            <AlbumCard album={album} />
          )}
        />
      ) : (
        <div className={styles.cardGrid}>
          {albums.map((album, index) => (
            <AlbumCard
              key={album.id || index}
              album={album}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default Section;
