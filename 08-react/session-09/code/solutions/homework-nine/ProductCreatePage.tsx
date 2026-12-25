// The "New product" page: the shared form, a mutation, the server's field errors, and a redirect on success.
import { Link, useNavigate } from "react-router";
import { ApiError } from "../../src/api/client.ts";
import { ProductForm } from "../../src/features/products/ProductForm.tsx";
import { useCreateProduct } from "../../src/features/products/queries.ts";

export function ProductCreatePage() {
  const create = useCreateProduct();
  const navigate = useNavigate();
  const serverError = create.error instanceof ApiError ? create.error : null;
  return (
    <>
      <p><Link to="/products">← Products</Link></p>
      <h1>New product</h1>
      {serverError && <p role="alert" className="error">{serverError.message}</p>}
      <ProductForm
        submitLabel="Create product"
        busy={create.isPending}
        serverErrors={serverError?.fieldErrors}
        onSubmit={(input) =>
          create.mutate(input, { onSuccess: (saved) => navigate(`/products/${saved.id}`, { replace: true }) })
        }
      />
    </>
  );
}
