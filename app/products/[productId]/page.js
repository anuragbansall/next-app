export default function ProductPage({ params }) {
  const { productId } = params;

  return (
    <main className="flex flex-col justify-center items-center min-h-screen w-full">
      <h1 className="text-2xl font-semibold">
        Product Details for {productId}
      </h1>
    </main>
  );
}
