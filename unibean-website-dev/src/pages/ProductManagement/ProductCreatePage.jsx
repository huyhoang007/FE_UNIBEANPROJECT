import Title from "antd/lib/typography/Title";
import ProductFormCreate from "../../features/products/ProductCreatePage/product-form-create";
import "./scss/ProductCreatePage.scss";

function ProductCreatePage() {
    return (
        <>
            <div className="title-table-list">
                <Title className="title-name-table-list" level={2}>
                    Thêm sản phẩm mới
                </Title>
            </div>
            <div>
                <ProductFormCreate />
            </div>
        </>
    );
};

export default ProductCreatePage;