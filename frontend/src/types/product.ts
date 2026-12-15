export interface Product {
    _id: string;
    name: string;
    description: string;
    imageURL: string;
    price: number;
    category: string;
    stock: number;
    isActive: boolean;
    createdAt?: string;
    updatedAt?: string;
}

export interface ProductsResponse {
    status: boolean;
    message: string;
    count: number;
    products: Product[];
}

export interface ProductResponse {
    status: boolean;
    product: Product;
}

export interface CreateProductPayload {
    name: string;
    description: string;
    price: number;
    category: string;
    stock: number;
}