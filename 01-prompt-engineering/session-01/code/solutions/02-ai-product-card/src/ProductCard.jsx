import styles from "./ProductCard.module.css";

const egp = new Intl.NumberFormat("en-EG", { style: "currency", currency: "EGP" });

export default function ProductCard({ title, price, imageUrl, inStock, onAdd }) {
  return (
    <article className={styles.card}>
      <img className={styles.image} src={imageUrl} alt={title} />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.price}>{egp.format(price)}</p>
      {!inStock && <p className={styles.out}>Out of stock</p>}
      <button className={styles.button} type="button" onClick={onAdd} disabled={!inStock}>
        Add to cart
      </button>
    </article>
  );
}
