
import styles from "./Button.module.css";

const Button = ({ text = "Give Feedback", onClick }) => {
  return (
    <button
      className={styles.button}
      onClick={onClick}
      type="button"
    >
      {text}
    </button>

    
  );
};

export default Button;
