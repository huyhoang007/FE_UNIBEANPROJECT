import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getCategoryById } from "../../../store/api/apiCategories";

export function useCategory() {
  const { categoryId } = useParams();
  const {
    isLoading,
    data: category,
    error,
  } = useQuery({
    queryKey: ["category"],
    queryFn: () => getCategoryById(categoryId),
    retry: false,
  });

  return { isLoading, error, category };
}
