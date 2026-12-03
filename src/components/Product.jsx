import styles from "./Product.module.scss";

export default function Product({ image, alt, title, description, price }) {
  return (
    <article className={styles.product}>
      <img src={image} alt={alt} />
      <div className={styles.body}>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.description}>{description}</p>
        <p className={styles.price}>{price} $</p>
      </div>
    </article>
  );
}
