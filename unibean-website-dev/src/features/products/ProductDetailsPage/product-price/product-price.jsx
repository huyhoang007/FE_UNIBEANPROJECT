import redBean from "../../../../assets/images/daudo.png";
import { useProductDetails } from "../useProductDetails";
import "./product-price.scss";

function ProductPrice() {
    const { isLoading, product } = useProductDetails();
    if(isLoading) return;
    return (
        <>
            <div className="product-details-price">
                <div className="product-details-price-children">
                    <div className="product-details-sale-price">
                        <span>
                            {product.price && product.price.toLocaleString('vi-VN')} 
                            <img className="shape-avatar-product-bean-details" src={redBean}/>
                        </span>
                    </div>
                </div>
            </div>
            <div className="product-details-description">
                <span>
                    {product.description ? product.description : "Smart Tivi Samsung Crystal UHD UA55AU8100 4K 55 inch mang trong mình loạt công nghệ tiên tiến giúp hình ảnh trở nên sắc nét và chân thực hơn. Ngoài ra, các tính năng tiện ích như One Remote Control và tự động điều chỉnh ánh sáng cũng giúp biến tivi Samsung 55 inch này trở thành một sản phẩm đáng để sở hữu."}
                </span>
            </div>
        </>
    );
};

export default ProductPrice;