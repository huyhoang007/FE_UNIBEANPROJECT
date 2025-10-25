import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Spinner from "../../../ui/Spinner";
import Table from "../../../ui/Table";
import Empty from "../../../ui/Empty";
import Pagination from "../../../ui/Pagination";
import SetRowsPerPage from "./SetRowsPerPage";
import StackedHeader from "../../../ui/StackedHeader";
import styled from "styled-components";
import VoucherTypeRow from "./VoucherTypeRow";
import { useVouchersType } from "./useVouchersType";

const StyledHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StyledButton = styled.div`
  background: none;
  border: none;
  cursor: pointer;

  &:hover {
    background-color: var(--color-grey-50);
  }
`;

export default function VoucherTypeTable() {
  const [limit, setLimit] = useState();
  const [sortField, setSortField] = useState("Id");
  const [sortOrder, setSortOrder] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();
  const { isLoading, vouchersType } = useVouchersType(
    limit,
    sortField,
    sortOrder
  );
  const onLimitChange = (newLimit) => {
    setLimit(newLimit);
    setCurrentPage(1);
  };

  const handleStackedClick = (clickedColumn) => {
    setSortField(clickedColumn);
    setSortOrder((prevSortOrder) => (prevSortOrder === "asc" ? "desc" : "asc"));
  };

  if (isLoading) return <Spinner />;
  if (!vouchersType?.result?.length)
    return <Empty resourceName="loại khuyến mãi" />;

  const filteredCategories = filterCategoriesByState(
    vouchersType.result,
    searchParams.get("state-voucher-type")
  );

  return (
    <Table columns="0.4fr 2.1fr 1.9fr 1fr 1.3fr 1fr">
      <Table.Header>
        <StyledHeader>STT</StyledHeader>
        <StackedHeader
          label="Thể loại khuyến mãi"
          onClick={() => handleStackedClick("TypeName")}
          ascending={sortField === "TypeName" && sortOrder === "asc"}
          active={sortField === "TypeName"}
        />
        <div>Mô tả</div>
        <StackedHeader
          label="Ngày tạo"
          onClick={() => handleStackedClick("DateCreated")}
          ascending={sortField === "DateCreated" && sortOrder === "asc"}
          active={sortField === "DateCreated"}
        />
        <StyledHeader>Trạng thái</StyledHeader>
        <StyledHeader>Hành động</StyledHeader>
      </Table.Header>

      <Table.Body
        data={filteredCategories}
        render={(category, index) => (
          <StyledButton>
            <VoucherTypeRow
              category={category}
              key={category.id}
              index={index + 1}
              displayedIndex={
                (vouchersType.currentPage - 1) * vouchersType.pageSize +
                index +
                1
              }
            />
          </StyledButton>
        )}
      />
      <Table.Footer>
        <Pagination
          count={vouchersType?.rowCount}
          currentPage={currentPage}
          pageSize={vouchersType?.pageSize}
          pageCount={vouchersType?.pageCount}
          totalCount={vouchersType?.totalCount}
        />
        <SetRowsPerPage
          pageSize={vouchersType?.pageSize}
          onLimitChange={onLimitChange}
        />
      </Table.Footer>
    </Table>
  );
}

function filterCategoriesByState(categories, filterValue) {
  if (!filterValue || filterValue === "all") {
    return categories;
  }

  const filteredStations = categories.filter((category) => {
    return category.state === (filterValue === "true");
  });

  return filteredStations;
}
