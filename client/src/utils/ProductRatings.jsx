// Generate a stable sample rating for each product
const getSampleRating = (productId) => {
    const id = String(productId || "");

    let hash = 0;

    for (let i = 0; i < id.length; i++) {
        hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
    }

    return Number((3.5 + (hash % 16) / 10).toFixed(1));
};

export default getSampleRating;
