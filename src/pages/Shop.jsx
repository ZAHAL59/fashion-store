import products from "../data/products";
import ProductCard from "../components/ProductCard";

const Shop = () => {
  return (
    <div className="pt-24 p-10 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-center">Shop Our Collection</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((products) => (
          <ProductCard key={products.id} products={products} />
        ))}
      </div>
    </div>
  );
};

export default Shop;

