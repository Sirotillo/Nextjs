import { memo } from "react";
import ProductsView from "../../components/products/ProductsView";

const Products = () => {
  return (
    <div className="Products">
      <ProductsView />
    </div>
  );
};

export default memo(Products);
