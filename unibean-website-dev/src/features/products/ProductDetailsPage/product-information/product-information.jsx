import { Typography } from "antd";
import { useProductDetails } from "../useProductDetails";
import "./product-information.scss";

function ProductInformation() {
    const { Title } = Typography;
    const { isLoading, product } = useProductDetails();
    if(isLoading) return;
    return (
        <>
            <Title className="product-details-information-title" level={3}>Thông tin sản phẩm</Title>
            <div className='product-details-information'>
                <label>
                    Trọng lượng: {' '}
                </label>
                <span>
                    {product.weight} kg
                </span>
            </div>
            <div className="product-details-information">
                <label>
                    Số lượng: {' '}
                </label>
                <span>
                    {product.quantity} sản phẩm có sẵn
                </span>
            </div>
        </>
    );
};

export default ProductInformation;