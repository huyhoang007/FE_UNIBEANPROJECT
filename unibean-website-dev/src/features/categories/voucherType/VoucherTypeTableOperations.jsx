import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounced } from "../../../hooks/useDebounced";
import SearchBar from "../../../ui/SearchBar";
import TableOperations from "../../../ui/TableOperations";
import AddVoucherType from "./AddVoucherType";

export default function VoucherTypeTableOperations() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounced(searchTerm, 500);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (debouncedSearch !== "") {
      searchParams.set("searchVoucherType", debouncedSearch);
    } else {
      searchParams.delete("searchVoucherType");
    }

    setSearchParams(searchParams);
  }, [debouncedSearch, searchParams, setSearchParams]);

  return (
    <TableOperations>
      <SearchBar
        onChange={setSearchTerm}
        placeholder="Tìm kiếm thể loại khuyến mãi"
      />
      <AddVoucherType />
    </TableOperations>
  );
}
