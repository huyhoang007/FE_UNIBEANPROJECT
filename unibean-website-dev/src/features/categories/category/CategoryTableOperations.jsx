import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounced } from "../../../hooks/useDebounced";
import SearchBar from "../../../ui/SearchBar";
import TableOperations from "../../../ui/TableOperations";
import AddCategory from "./AddCategory";

export default function CategoryTableOperations() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounced(searchTerm, 500);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (debouncedSearch !== "") {
      searchParams.set("searchCategory", debouncedSearch);
    } else {
      searchParams.delete("searchCategory");
    }

    setSearchParams(searchParams);
  }, [debouncedSearch, searchParams, setSearchParams]);

  return (
    <TableOperations>
      <SearchBar onChange={setSearchTerm} placeholder="Tìm kiếm danh mục" />
      <AddCategory />
    </TableOperations>
  );
}
