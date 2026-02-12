import Button from '../Button/Button';
import styles from './Card.module.scss';

function Card({ image, title, description, buttonText, buttonVariant = 'primary', onButtonClick }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageContainer}>
        <img src={image} alt={title} />
      </div>
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        {buttonText && (
          <Button variant={buttonVariant} onClick={onButtonClick}>
            {buttonText}
          </Button>
        )}
      </div>
    </article>
  );
}

export default Card;
