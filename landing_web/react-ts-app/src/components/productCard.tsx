
import type { Product } from '../types/product';

interface ProductCardProps {
    product: Product;
}
function ProductCard({ product }: ProductCardProps) {
    return (
        <div>
            <h3>{product.name}</h3>
            <p>Price: ${product.price}</p>
        </div>
    );
};

export default ProductCard;