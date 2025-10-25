import { Avatar } from "antd";
import { useState } from "react";
import imgDefaultProduct from "../../../../assets/images/gift.png";
import imgDefaultProduct02 from "../../../../assets/images/product.png";
import imgDefaultProduct03 from "../../../../assets/images/product02.png";
import { useImageValidity } from "../../../../utils/helpers";
import { useProductDetails } from "../useProductDetails";
import "./product-image.scss";

function ProductImage() {
    const productDefaultImages = [imgDefaultProduct, imgDefaultProduct02, imgDefaultProduct03];
    const { product } = useProductDetails();
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const productImage = product && product.productImages && product.productImages[selectedImageIndex];
    const checkProductImage = product && product.productImages.map((img) => img);
    const defaultImage = productDefaultImages[selectedImageIndex];
    const isValidImages = useImageValidity(product, checkProductImage);

    const handleImageHover = () => {
        // Đặt con trỏ chuột thành dạng tay
        document.body.style.cursor = "pointer";
    };

    const handleImageLeave = () => {
        // Đặt con trỏ chuột về dạng mặc định
        document.body.style.cursor = "default";
    };

    const handleImageClick = (index) => {
        // Kiểm tra xem index hợp lệ và có tồn tại trong mảng imageList
        if (index >= 0 && index < product.productImages.length) {
            // Cập nhật chỉ số hình ảnh được chọn ở phía trên
            setSelectedImageIndex(index);
        }
    };

    const handleNextImage = () => {
        setSelectedImageIndex((prevIndex) => (prevIndex === product.productImages.length - 1 ? 0 : prevIndex + 1));
    };

    const handlePreviousImage = () => {
        setSelectedImageIndex((prevIndex) => (prevIndex === 0 ? product.productImages.length - 1 : prevIndex - 1));
    };

    return (
        <div>
            <div className="product-details-avatar">
                <Avatar.Group>
                    <Avatar
                        className="product-details-avatar-img"
                        shape="square"
                        src={isValidImages.find(image => true) ? productImage : defaultImage}
                        onMouseEnter={handleImageHover}
                        onMouseLeave={handleImageLeave}
                    />
                </Avatar.Group>
            </div>
            <div className="product-carousel-container">
                {product && product.productImages && product.productImages.length > 1 && (
                    <div className="product-carousel">
                        <button type="button" className="carousel-arrow carousel-arrow-prev" onClick={handlePreviousImage}>
                            &#60;
                        </button>
                        <div className="carousel-images">
                            {product.productImages.map((image, index) => {
                                const isValid = isValidImages[index];
                                const avatarSrc = isValid ? image : productDefaultImages[index];
                                return (
                                    <div
                                        key={index}
                                        className={`product-image-container ${index === selectedImageIndex ? 'active' : ''}`}
                                        onClick={() => handleImageClick(index)}
                                    >
                                        <img src={avatarSrc} alt={`Product Image ${index}`} className="product-image" />
                                    </div>
                                );
                            })}
                        </div>
                        <button type="button" className="carousel-arrow carousel-arrow-next" onClick={handleNextImage}>
                            &#62;
                        </button>
                    </div>
                )}
            </div>
        </div>

    );
};

export default ProductImage;