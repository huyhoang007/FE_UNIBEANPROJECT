import { Avatar, Typography } from "antd";
import { useEffect, useState } from "react";
import ava3 from "../../../../assets/images/logo-slack.svg";
import Spinner from "../../../../ui/Spinner";
import { handleValidImageURL } from "../../../../utils/helpers";
import { useProductDetails } from "../useProductDetails";
import "./product-brand.scss";

function ProductBrand() {
    const { Title } = Typography;
    const { isLoading, product } = useProductDetails();
    const [checkImage, setCheckImage] = useState(false);

    const checkURLExists = (url) => {
        const img = new Image();
        img.src = url;

        return new Promise((resolve) => {
            img.onload = () => resolve(img.complete && img.naturalWidth !== 0);
            img.onerror = () => resolve(false);
        });
    };

    useEffect(() => {
        if (product) {
            const fetchImage = async () => {
                const checkURLExist = await checkURLExists(product.categoryImage);
                setCheckImage(checkURLExist);
            };
            fetchImage();
        }
    }, [product]);

    if (isLoading) return <Spinner/>;

    return (
        <>
            <div className="product-details-brand">
                <Avatar.Group>
                    {
                        checkImage && handleValidImageURL(product.categoryImage) ?
                            (
                                <Avatar className="product-details-store-logo" size={80} shape="square"
                                    src={product.categoryImage} />
                            ) : (
                                <Avatar className="product-details-store-logo" size={80} shape="square"
                                    src={ava3} />
                            )
                    }
                </Avatar.Group>
                <Title className="product-details-title" level={3}>
                    {product.productName}
                </Title>
            </div>
            <div className='product-details-brand-information'>
                <div>
                    <label>
                        Thể loại {' '}
                    </label>
                    <span>
                        {product.categoryName}
                    </span>
                </div>

                <span className="separator">|</span>

                <div>
                    <label>
                        {product.numOfSold}
                    </label>
                    {' '}
                    Đã Bán
                </div>
            </div>
        </>
    );
};

export default ProductBrand;