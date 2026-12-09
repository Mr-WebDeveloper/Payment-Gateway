
export const createProduct = async (req, res) => {
    try {
        
    } catch (error) {
        console.log("Error on createProduct: ", error);
        return res.status(500).json({ status: false, message: "Internal Server Error" })
    }
}