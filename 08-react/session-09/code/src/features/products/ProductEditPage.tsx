import { Link, useParams } from "react-router";
import { ApiError } from "../../api/client.ts";
import { ErrorMessage, Loading } from "../../components/Status.tsx";
import { ProductForm } from "./ProductForm.tsx";
import { useProduct, useUpdateProduct } from "./queries.ts";

export function ProductEditPage() {
  const { id = "" } = useParams();
  const { data: product, isPending, isError, error } = useProduct(id);
  const update = useUpdateProduct(id);

  if (isPending) return <Loading label="Loading the product…" />;
  if (isError) return <ErrorMessage error={error} />;

  const { id: _id, ...initial } = product;
  const serverError = update.error instanceof ApiError ? update.error : null;
  return (
    <>
      <p><Link to="/products">← Products</Link></p>
      <h1>{product.name}</h1>
      {update.isSuccess && <p role="status">Saved.</p>}
      {serverError && <p role="alert" className="error">{serverError.message}</p>}
      <ProductForm
        key={product.id}
        initial={initial}
        submitLabel="Save changes"
        busy={update.isPending}
        serverErrors={serverError?.fieldErrors}
        onSubmit={(input) => update.mutate(input)}
      />
    </>
  );
}
