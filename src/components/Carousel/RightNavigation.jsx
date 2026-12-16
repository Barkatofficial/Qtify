
import styles from "./Carousel.module.css";

const RightNavigation = ({ onClick, disabled }) => {
  return (
    <button
      className={`${styles.navigationButton} ${styles.rightButton}`}
      onClick={onClick}
      disabled={disabled}
      aria-label="Next slide"
    >
      &#10095;
    </button>
  );
};

export default RightNavigation;
