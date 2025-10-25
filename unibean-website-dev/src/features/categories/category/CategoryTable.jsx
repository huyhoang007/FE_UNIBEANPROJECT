import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import Empty from "../../../ui/Empty";
import Pagination from "../../../ui/Pagination";
import Spinner from "../../../ui/Spinner";
import StackedHeader from "../../../ui/StackedHeader";
import Table from "../../../ui/Table";
import CategoryRow from "./CategoryRow";
import SetRowsPerPage from "./SetRowsPerPage";
import { useCategories } from "./useCategories";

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

export default function CategoryTable() {
  const [limit, setLimit] = useState();
  const [sortField, setSortField] = useState("Id");
  const [sortOrder, setSortOrder] = useState("desc");
  const [currentPage, setCurrentPage] = useState(1);
  const [searchParams, setSearchParams] = useSearchParams();
  const { isLoading, categories } = useCategories(limit, sortField, sortOrder);
  const onLimitChange = (newLimit) => {
    setLimit(newLimit);
    setCurrentPage(1);
  };

  const handleStackedClick = (clickedColumn) => {
    setSortField(clickedColumn);
    setSortOrder((prevSortOrder) => (prevSortOrder === "asc" ? "desc" : "asc"));
  };

  if (isLoading) return <Spinner />;
  if (!categories?.result?.length) return <Empty resourceName="danh mục" />;

  const filteredCategories = filterCategoriesByState(
    categories.result,
    searchParams.get("state-category")
  );

  return (
    <Table columns="0.4fr 2.1fr 1.9fr 1fr 1.3fr 1fr">
      <Table.Header>
        <StyledHeader>STT</StyledHeader>
        <StackedHeader
          label="Thể loại sản phẩm"
          onClick={() => handleStackedClick("CategoryName")}
          ascending={sortField === "CategoryName" && sortOrder === "asc"}
          active={sortField === "CategoryName"}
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
            <CategoryRow
              category={category}
              key={category.id}
              index={index + 1}
              displayedIndex={
                (categories.currentPage - 1) * categories.pageSize + index + 1
              }
            />
          </StyledButton>
        )}
      />
      <Table.Footer>
        <Pagination
          count={categories?.rowCount}
          currentPage={currentPage}
          pageSize={categories?.pageSize}
          pageCount={categories?.pageCount}
          totalCount={categories?.totalCount}
        />
        <SetRowsPerPage
          pageSize={categories?.pageSize}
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
