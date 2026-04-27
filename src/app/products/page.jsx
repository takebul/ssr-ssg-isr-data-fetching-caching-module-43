import ProductCard from "@/components/ProductCard";

const getProducts = async () => {
  //   const res = await fetch("http://localhost:5000/products", {
  //     cache: "force-cache",
  //   });

  //   const res = await fetch("http://localhost:5000/products", {
  //     cache: "no-store",
  //   });

  const res = await fetch("http://localhost:5000/products", {
    next: { revalidate: 10 },
  });
  return res.json();
};

const ProductsPage = async () => {
  const products = await getProducts();
  return (
    <div>
      <h2>Products: {products.length} </h2>
      <div className="w-11/12 mx-auto grid grid-cols-3 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default ProductsPage;
