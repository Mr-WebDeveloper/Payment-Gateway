"use client"

import CheckoutButton from "@/src/components/payment/CheckoutButton";
import { productService } from "@/src/services/product.services";
import { Product } from "@/src/types/product";
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function ProductDetailsPage(){
    
    const params = useParams();
    const router = useRouter();

    const id = params.id as string;

    const[product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {

                const response = await productService.getProductById(id);

                if(response.status){
                    setProduct(response.product);
                }
                
            } catch (error) {
                console.log(error);
                toast.error("Unable to fetch product");
            }finally{
                setLoading(false);
            }
        }

        if(id){
            fetchProduct();
        }

    }, [id]);


    if(loading){
        return <p>Loading....</p>
    }
    if(!product){
        return <p>Product not found</p>
    }

    return (
        <main>
            <button 
            onClick={() => router.back()}
            >
                Go Back
            </button>
            <div>
                <h1>{product.name}</h1>
                <p>{product.description}</p>
                <p>
                    Category: {product.category}
                </p>
                <p>
                    Available Stock: {product.stock}
                </p>
                <h2>
                    Price: {product.price}
                </h2>
                <div>
                    {product.stock > 0 ? (<CheckoutButton/>) 
                    :
                    (<p>Out of Stock</p>)
                    }
                </div>

            </div>
        </main>
    )



}