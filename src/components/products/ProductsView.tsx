"use client";
import { memo, useEffect, useState } from "react";
import Image from "next/image";

const ProductsView = () => {
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    fetch("https://dummyjson.com/products", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => setProducts(data.products));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <h1 className="text-3xl font-bold text-center mb-10">Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <div className="relative w-full h-48 overflow-hidden rounded-t-xl">
              <Image
                src={product.thumbnail || "/placeholder.png"}
                alt={product.title}
                fill
                className="object-cover"
              />
            </div>

            <div className="p-4">
              <h2 className="text-lg font-semibold mb-2">{product.title}</h2>
              <p className="text-gray-600 text-sm line-clamp-3">
                {product.description}
              </p>
              <p className="mt-3 font-bold text-blue-600">${product.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(ProductsView);
