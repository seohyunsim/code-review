import {
  Controller,
  FieldValues,
  useFormContext,
  UseControllerProps,
} from "react-hook-form";
import {
  TextInputProps,
  UnControlledTextInput,
} from "../../atoms/Input/Text/Text";
import { ChangeEvent } from "react";

/**
 * 속성들 인터페이스 정의. 훅 폼과 관련된 향상된 버전입니다.
 *
 * @typeParam T - 훅 폼에 사용될 필드 값의 형태를 나타내는 타입입니다.
 */
export interface InputFieldProps<T extends FieldValues> extends TextInputProps {
  /** hook-form을 사용하여 입력 필드의 이름을 지정합니다. */
  name: UseControllerProps<T>["name"];
  /** 훅 폼 규칙을 지정합니다. */
  rules?: UseControllerProps<T>["rules"];
  /** 입력 값이 변경될 때 호출될 핸들러 함수를 지정합니다. */
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

/**
 * 훅 폼을 사용하여 입력 값을 제어하는 `InputField` 컴포넌트입니다.
 *
 * @typeParam T - 훅 폼에 사용될 필드 값의 형태를 나타내는 타입입니다.
 * @param props - {@link InputFieldProps} 속성들.
 * @returns 에러 상태에 따라 도움말 텍스트가 변경되는 입력 필드 컴포넌트.
 */
export const InputField = <T extends FieldValues>({
  name,
  rules,
  onChange,
  ...textProps
}: InputFieldProps<T>) => {
  const { control } = useFormContext<T>();

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field: { ...restField }, fieldState: { error } }) => {
        return (
          <UnControlledTextInput
            {...restField}
            {...textProps}
            onChange={(e) => {
              const onChangeHandler = onChange ? onChange(e) : e;
              restField.onChange(onChangeHandler);
            }}
            color={error ? "warning" : "default"}
            helperText={
              error && (error?.message ? error.message : "내용을 입력해주세요.")
            }
          />
        );
      }}
    />
  );
};
