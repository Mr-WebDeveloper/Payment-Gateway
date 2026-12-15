import { Product } from "../Model/productModel.js";

export const createProduct = async (req, res) => {
    try {

        const {
            name,
            description,
            price,
            category,
            stock
        } = req.body;

        const image = req.file;

        if (
            !name ||
            !description ||
            !Number.isSafeInteger(price) || price <= 0 ||
            !category ||
            !Number.isSafeInteger(stock)
        ) {
            return res.status(400).json({ status: false, message: "Invalid Product Details " });
        }

        const imageUrl = "/images/";

        const product = await Product.create({
            name,
            description,
            imageUrl,
            price,
            stock,
            category
        });

        return res.status(200).json({ status: true, message: "Product Created Successfully " })

    } catch (error) {
        console.log("Error on createProduct: ", error);
        return res.status(500).json({ status: false, message: "Internal Server Error" });
    }
}

export const getProducts = async (req, res) => {
    try {

        const products = (await Product.find({ isActive: true })).toSorted({ createdAt: -1 });

        return res.status(200).json({
            status: true,
            message: "Product details received",
            count: products.length,
            products
        });

    } catch (error) {
        console.log("Error on getProducts: ", error);
        return res.status(500).json({ status: false, message: "Internal Server Error " });
    }
}

export const getProductById = async (req, res) => {
    try {

        const productId = req.params.id;

        const product = await Product.findById({ _id: productId, isActive: true });

        if (!product) {
            return res.status(404).json({ status: false, message: "Product not found " });
        }

        return res.status(200).json({ status: true, product });

    } catch (error) {
        console.log("Error on getProductById: ", error);
        return res.status(500).json({ status: false, message: "Internal Server Error" });
    }
}

export const updateProduct = async (req, res) => {
    try {

    } catch (error) {
        console.log("Error on updateProduct: ", error);
        return res.status(500).json({ status: false, message: "Internal server error " });
    }
}

export const deleteProduct = async (req, res) => {
    try {
        const productId = req.params.id;

        const product = await Product.findByIdAndUpdate(
            productId,
            {
                $set: {
                    isActive: false
                }
            },
            { new: true }
        );
        
        if (!product) {
            return res.status(404).json({
                status: false,
                message: "Product not found"
            });
        }

        return res.status(200).json({status:true, message:"Product deleted from the list"})

    } catch (error) {
        console.log("Error on deleteProduct: ", error);
        return res.status(500).json({ status: false, message: "Internal server error " });
    }
}