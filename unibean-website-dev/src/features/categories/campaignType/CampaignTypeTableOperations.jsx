import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDebounced } from "../../../hooks/useDebounced";
import SearchBar from "../../../ui/SearchBar";
import TableOperations from "../../../ui/TableOperations";
import AddCampaignType from "./AddCampaignType";

export default function CampaignTypeTableOperations() {
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounced(searchTerm, 500);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (debouncedSearch !== "") {
      searchParams.set("searchCampaignType", debouncedSearch);
    } else {
      searchParams.delete("searchCampaignType");
    }

    setSearchParams(searchParams);
  }, [debouncedSearch, searchParams, setSearchParams]);

  return (
    <TableOperations>
      <SearchBar
        onChange={setSearchTerm}
        placeholder="Tìm kiếm thể loại chiến dịch"
      />
      <AddCampaignType />
    </TableOperations>
  );
}
