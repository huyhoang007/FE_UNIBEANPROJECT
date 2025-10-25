import { useSearchParams } from "react-router-dom";
import Filter from "../../ui/Filter";
import TableOperations from "../../ui/TableOperations";

function FilterOperations() {
  const [searchParams] = useSearchParams();
  const filterValue = searchParams.get("stateIds") || "";

  return (
    <TableOperations>
      <Filter
        filterField="stateIds"
        options={[
          { value: "", label: "Tất cả" },
          { value: "1", label: "Hoạt động" },
          { value: "2", label: "Không hoạt động" },
          { value: "3", label: "Đóng" },
        ]}
        value={filterValue}
        onChange={(selectedValue) => {
          searchParams.set(
            "stateIds",
            selectedValue === "" ? null : selectedValue
          );
        }}
      />
    </TableOperations>
  );
}

export default FilterOperations;
