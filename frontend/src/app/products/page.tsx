"use client";

import { productService } from "@/src/services/product.services";
import { Product } from "@/src/types/product";
import Link from "next/link";
import { useEffect, useState } from "react";


export default function ProductPage() {

    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try {

                const response = await productService.getProducts();

                if (response.status) {
                    setProducts(response.products);
                }


            } catch (error) {
                console.error(error);
                setError("Unable to fetch products");
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    if (loading) {
        return <div>Loading products...</div>;
    }

    if (error) {
        return <div>{error}</div>
    }

    return (
        <main>

            <h1>Products Listing</h1>

            {products.length === 0 ? (
                <p>No Product Available</p>
            ) : (
                <div>
                    {products.map((product) => (
                        <div key={product._id}>
                            <h2>{product.name}</h2>
                            <p>{product.description}</p>
                            <p>Price: {product.price}</p>
                            <p>Category: {product.category}</p>
                            <p>Stock: {product.stock}</p>
                            <Link href={`/products/${product._id}`}>View Product</Link>
                            <hr />
                        </div>
                    ))}
                </div>
            )}
        </main>
    );

}