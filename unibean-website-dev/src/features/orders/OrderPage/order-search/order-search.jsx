import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounced } from "../../../../hooks/useDebounced";
import SearchBar from "../../../../ui/SearchBar";
import "./order-search.scss";

function OrderSearch() {
    const [searchTerm, setSearchTerm] = useState("");
    const debouncedSearch = useDebounced(searchTerm, 500);
    const [searchParams, setSearchParams] = useSearchParams();

    useEffect(() => {
        if (debouncedSearch !== "") {
            searchParams.set("search", debouncedSearch);
        } else {
            searchParams.delete("search");
        }

        setSearchParams(searchParams);
    }, [debouncedSearch, searchParams, setSearchParams]);

    return (
        <div className="order-filter-header">
            <div>
                <SearchBar onChange={setSearchTerm} placeholder="Tìm kiếm đơn hàng" />
            </div>
        </div>
    );
};

export default OrderSearch;