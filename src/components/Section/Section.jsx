
import { useEffect, useState } from "react";
import axios from "axios";
import { Tabs, Tab } from "@mui/material";

import AlbumCard from "../Card/Card";
import Carousel from "../Carousel/Carousel";

import styles from "./Section.module.css";

const Section = ({
  title,
  apiEndpoint,
  type = "albums",
  genresEndpoint,
}) => {
  const isSongSection = type === "songs";

  const [albums, setAlbums] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("all");
  const [isCollapsed, setIsCollapsed] = useState(true);

  // Fetch albums or songs
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(apiEndpoint);

        const data = response.data.data || response.data;
        setAlbums(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [apiEndpoint]);

  // Fetch genres only for Songs section
  useEffect(() => {
    if (!isSongSection || !genresEndpoint) return;

    const fetchGenres = async () => {
      try {
        const response = await axios.get(genresEndpoint);

        const data = response.data.data || response.data;
        setGenres(data);
      } catch (error) {
        console.error("Error fetching genres:", error);
      }
    };

    fetchGenres();
  }, [isSongSection, genresEndpoint]);

  // Filter songs based on selected genre
  const filteredSongs =
    selectedGenre === "all"
      ? albums
      : albums.filter(
          (song) =>
            String(song.genre?.key || song.genre).toLowerCase() ===
            selectedGenre.toLowerCase()
        );

  return (
    <section className={styles.section}>
      {isSongSection ? (
        <>
          {/* Songs heading */}
          <h2 className={styles.sectionTitle}>{title}</h2>

          {/* Genre Tabs */}
          <Tabs
            value={selectedGenre}
            onChange={(event, newValue) => setSelectedGenre(newValue)}
            className={styles.genreTabs}
            variant="scrollable"
            scrollButtons={false}
          >
            {genres.map((genre) => (
              <Tab
                key={genre.key}
                label={genre.label}
                value={genre.key}
              />
            ))}
          </Tabs>

          {/* Songs Carousel */}
          <Carousel
            key={selectedGenre}
            data={filteredSongs}
            renderComponent={(song) => (
              <AlbumCard album={song} type="songs" />
            )}
          />
        </>
      ) : (
        <>
          {/* Album heading and button */}
          <div className={styles.sectionHeader}>
            <h2>{title}</h2>

            <button
              className={styles.toggleButton}
              onClick={() =>
                setIsCollapsed((previous) => !previous)
              }
            >
              {isCollapsed ? "Show All" : "Collapse"}
            </button>
          </div>

          {/* Album Carousel or Grid */}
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
        </>
      )}
    </section>
  );
};

export default Section;
