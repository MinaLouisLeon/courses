// Deliberate bug for the demo: the <li> elements have no "key" prop.
export default function ProductList({ products }) {
  return (
    <ul>
      {products.map((p) => (
        <li>
          {p.title}: {p.price} EGP
        </li>
      ))}
    </ul>
  );
}
