import RowPerPage from "../../ui/RowPerPage";
import TableOperations from "../../ui/TableOperations";

function SetRowsPerPage({ pageSize, onLimitChange, totalCount }) {
  return (
    <TableOperations>
      <RowPerPage
        options={[
          { value: "5", label: "5" },
          { value: "10", label: "10" },
          { value: "15", label: "15" },
          { value: "20", label: "20" },
        ]}
        value={pageSize.toString()}
        onLimitChange={onLimitChange}
      />
    </TableOperations>
  );
}

export default SetRowsPerPage;
