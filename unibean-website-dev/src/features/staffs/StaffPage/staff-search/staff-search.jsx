import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounced } from "../../../../hooks/useDebounced";
import SearchBar from "../../../../ui/SearchBar";
import { NavigateCreateButton } from "../../../../ui/custom/Button/Button";

function StaffSearch() {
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
        <div className="product-filter-header">
            <div className="filtertabs-search-product">
                <SearchBar onChange={setSearchTerm} placeholder="Tìm kiếm nhân viên" />
            </div>
            <div>
                <NavigateCreateButton
                    navigateCreateURL='/staffs/create'
                    label='nhân viên' />
            </div>
        </div>
    );
};

export default StaffSearch;