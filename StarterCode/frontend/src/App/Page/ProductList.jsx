import { Box, Grid } from "@mui/material";
import { useCallback, useEffect, useState } from "react";
import { deleteProduct, getProducts } from "../../api";
import Product from "./Product";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  const fetchProducts = useCallback(async () => {
    try {
      const res = await getProducts();
      setProducts(res);
    } catch (err) {
      console.error(err);
    }
  }, []);

  const handleDelete = useCallback(
    async (id) => {
      try {
        await deleteProduct(id);
        await fetchProducts();
      } catch (error) {
        console.error(error);
      }
    },
    [fetchProducts]
  );

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <Box sx={{ p: 2 }}>
      <Grid container spacing={2} justifyContent="center">
        {products.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={4} sx={{ display: 'flex', justifyContent: 'center' }}>
            <Product product={product} onDelete={() => handleDelete(product.id)} />
          </Grid>

        ))}
      </Grid>
    </Box>
  );
};

export default ProductList;
