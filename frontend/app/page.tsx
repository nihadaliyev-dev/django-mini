import { AddToCartButton } from "@/components/AddToCardButton";

type Product = {
  id: number;
  name: string;
  price: string;
  category_name: string;
};

async function getProducts(): Promise<Product[]> {
  const apiUrl = process.env.API_URL ?? "http://127.0.0.1:8000";
  const res = await fetch(`${apiUrl}/api/products/`, {
    next: { revalidate: 60 }, // ISR: 60 saniyədən bir yenilənir
  });

  if (!res.ok) {
    throw new Error(`Django API error: ${res.status}`);
  }

  return res.json();
}

export default async function HomePage() {
  const products = await getProducts();

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <header className="mb-8 flex items-baseline justify-between border-b pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Mini Katalog</h1>
          <p className="text-sm text-zinc-500">
            Next.js App Router (ISR) + Django REST Framework
          </p>
        </div>
        <span className="text-sm text-zinc-500">
          {products.length} məhsul
        </span>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <article
            key={product.id}
            className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
          >
            <div>
              <span className="inline-block rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700">
                {product.category_name}
              </span>
              <h2 className="mt-2 text-lg font-semibold text-zinc-900">
                {product.name}
              </h2>
              <p className="mt-1 text-base font-medium text-zinc-600">
                {product.price} AZN
              </p>
            </div>

            <AddToCartButton productId={product.id} />
          </article>
        ))}
      </section>
    </main>
  );
}