import { Product } from "@/types/product";

interface ProductCardProps {
    product: Product;
    onEdit: (product: Product) => void;
    onDelete: (product: Product) => void;
    formatPrice: (price: number) => string;
}

export default function ProductCard({ product, onEdit, onDelete, formatPrice }: ProductCardProps) {
    return (
        <div className="bg-white rounded-lg shadow-md border border-gray-300 overflow-hidden hover:shadow-lg transition-shadow">
            <div className="aspect-w-16 aspect-h-12 bg-gray-200">
                {/* Product Image*/}
                <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                    onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://placehold.jp/30/dd6699/ffffff/300x150.png?text=placeholder+image'
                    }}
                />
            </div>

            {/* Product Details*/}
            <div className="p-4">
                <div className="mb-3">
                    <h3 className="text-lg font-semibold text-gray-950 mb-2 line-clamp-2">
                        {product.name}
                    </h3>
                    <div className="space-y-1">
                        <p className="text-xl font-bold text-blue-500">
                            {formatPrice(product.price)}
                        </p>
                        <p className="text-sm text-gray-400">
                            Stock : <span className="font-medium">{product.stock}</span>
                        </p>
                    </div>
                </div>


                {/* Button Action */}
                <div className="flex gap-2">
                    <button
                        onClick={() => onEdit(product)}
                        className="flex-1 px-3 py-2 text-sm bg-blue-100 text-blue-700 rounded-md hover:bg-blue-300 transition-colors"
                    >
                        Edit
                    </button>

                    <button
                        onClick={() => onDelete(product)}
                        className="flex-1 px-3 py-2 text-sm bg-red-100 text-red-700 rounded-md hover:bg-red-300 transition-colors"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}