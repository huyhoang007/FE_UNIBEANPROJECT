import Title from "antd/lib/typography/Title";
import ProductFormUpdate from "../../features/products/ProductUpdatePage/product-form-update";
import "./scss/ProductUpdatePage.scss";

function ProductUpdatePage() {
    return (
        <>
            <div className="title-table-list">
                <Title className="title-name-table-list" level={2}>
                    Cập nhật thông tin sản phẩm
                </Title>
            </div>
            <div>
                <ProductFormUpdate />
            </div>
        </>
    );
};

export default ProductUpdatePage;