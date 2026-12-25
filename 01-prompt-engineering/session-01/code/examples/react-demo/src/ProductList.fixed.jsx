// Fixed: each item gets a stable, unique key (the product id, not the array index).
export default function ProductList({ products }) {
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.title}: {p.price} EGP
        </li>
      ))}
    </ul>
  );
}
