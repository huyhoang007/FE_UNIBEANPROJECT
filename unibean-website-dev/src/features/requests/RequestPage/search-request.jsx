import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounced } from "../../../hooks/useDebounced";
import SearchBar from "../../../ui/SearchBar";
import AddRequest from "../CreateRequest/AddRequest";

function SearchRequest() {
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
        <div className="d-flex justify-conten-flex-end">
            <div className="filtertabs-search-product">
                <SearchBar onChange={setSearchTerm} placeholder="Tìm kiếm yêu cầu" />
            </div>
            <div>
                <AddRequest />
            </div>
        </div>
    );
};

export default SearchRequest;