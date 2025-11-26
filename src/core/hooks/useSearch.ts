import { useState } from "react";
import { useForm } from "react-hook-form";
import { TextSearchRequest, TextSearchResponse } from "../query/data-contracts";
import { useQuery } from "@tanstack/react-query";
import { MOCK_DATA, MOCK_SIZE } from "../constants/mock";

/**
 * 텍스트 검색 공통 요청 훅
 */
export const useSearch = () => {
  const [searchParams, setSearchParams] = useState<TextSearchRequest>({
    query: "",
    size: MOCK_SIZE,
  });

  const formMethods = useForm<TextSearchRequest>({
    defaultValues: searchParams,
    mode: "onChange",
  });

  const textSearchQuery = useQuery<TextSearchResponse>({
    queryKey: ["mongddang-text-search", searchParams],
    queryFn: async () => {
      console.log("searchParams", searchParams);
      await new Promise((r) => setTimeout(r, 300));
      return {
        content: MOCK_DATA,
      };
    },

    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
    enabled: !!searchParams.query,
  });

  return {
    formMethods,
    textSearchQuery,
    searchParams,
    setSearchParams,
  };
};
