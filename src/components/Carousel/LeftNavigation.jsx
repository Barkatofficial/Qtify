
import styles from "./Carousel.module.css";

const LeftNavigation = ({ onClick, disabled }) => {
  return (
    <button
      className={`${styles.navigationButton} ${styles.leftButton}`}
      onClick={onClick}
      disabled={disabled}
      aria-label="Previous slide"
    >
      &#10094;
    </button>
  );
};

export default LeftNavigation;
