
import { Chip } from "@mui/material";
import styles from "./Card.module.css";

const AlbumCard = ({ album }) => {
  return (
    <div className={styles.albumCard}>
      <div className={styles.albumCardImage}>
        <img src={album.image} alt={album.title} />
      </div>

      <div className={styles.albumCardContent}>
        <Chip
          label={`${album.follows} Follows`}
          size="small"
          className={styles.followsChip}
        />
      </div>

      <p className={styles.albumCardTitle}>
        {album.title}
      </p>
    </div>
  );
};

export default AlbumCard;
