import styles from './StoryCard.module.css';

const StoryCard = ({ image, title, subtitle, onClick, readTime }) => {
  return (
    <div
      className={styles.storyCard}
      style={{ backgroundImage: `url(${image})` }}
      onClick={onClick}
    >
      <div className={styles.textWrapper}>
        <div className={styles.title}>{title}</div>
        <div className={styles.subtitle}>{subtitle}</div>
        {readTime && <div className={styles.readTime}>{readTime}</div>}
      </div>
    </div>
  );
};

export default StoryCard;
