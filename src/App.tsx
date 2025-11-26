/** @jsxImportSource @emotion/react */
import {
  containerCss,
  listItemCss,
  listWrapperCss,
  searchWrapperCss,
} from "./style";
import { FormProvider } from "react-hook-form";
import { DocumentResponse } from "./core/query/data-contracts";
import { InputField } from "./core/components/molecules/Form/InputField";
import { useSearch } from "./core/hooks/useSearch";
import { ERROR_PATTERN } from "./core/constants/pattern";

const App = () => {
  const { formMethods, textSearchQuery, setSearchParams } = useSearch();
  const { handleSubmit } = formMethods;
  const data = textSearchQuery.data?.content;

  const onSubmit = handleSubmit((data) => {
    setSearchParams(data);
  });

  return (
    <div css={containerCss}>
      <FormProvider {...formMethods}>
        <form css={searchWrapperCss} onSubmit={onSubmit}>
          <InputField
            name="query"
            placeHolder="검색어는 영문과 숫자만 입력 가능합니다."
            rules={{ required: true, pattern: ERROR_PATTERN.alphaNumber }}
          />
          <button type="submit">search</button>
        </form>
      </FormProvider>

      <div css={listWrapperCss}>
        {data?.map(({ id, thumbUrl, alt }: DocumentResponse, index: number) => {
          return (
            <div key={id} css={listItemCss}>
              <img src={thumbUrl} alt={alt} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default App;
