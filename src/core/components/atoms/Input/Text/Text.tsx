/** @jsxImportSource @emotion/react */
import React, { ForwardedRef, forwardRef } from "react";
import { InputColorKey } from "../style/color";
import { getHelperTextStyle, getInputStyle } from "../style/style";

/**
 * 텍스트 입력 요소의 외형 및 동작을 정의하는 속성들입니다.
 */
export interface TextInputProps {
  /**
   * 입력 요소 아래에 표시되는 도움말 텍스트입니다.
   */
  helperText?: string;

  /**
   * 입력 요소가 비활성화 상태인지 나타냅니다.
   * @defaultValue `false`
   */
  isDisabled?: boolean;

  /**
   * 입력 요소의 이름 속성입니다.
   */
  name?: string;

  /**
   * 입력 요소의 값입니다.
   */
  value?: string | number;

  /**
   * 입력 요소의 placeholder 텍스트입니다.
   * @defaultValue `''`
   */
  placeHolder?: string;

  /**
   * 입력 요소의 ref 객체입니다.
   */
  innerRef?: ForwardedRef<HTMLInputElement>;

  /**
   * 값 변경 시 호출되는 이벤트 핸들러입니다.
   * @param e - 입력과 관련된 이벤트 객체입니다.
   */
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;

  /**
   * 입력 요소의 `type` 속성입니다. 예: 'text', 'password' 등.
   * @defaultValue `text`
   */
  type?: string;

  /**
   * 입력 요소의 색상을 결정합니다.
   * @defaultValue `default`
   */
  color?: InputColorKey;

  /**
   * 텍스트 정렬 방식입니다.
   * (예: 'left', 'center', 'right')
   * @defaultValue `left`
   */
  textAlign?: string;

  /**
   * 입력 요소의 최대 길이입니다.
   */
  maxLength?: number;

  /**
   * placeholder 색상을 커스터마이즈합니다.
   */
  placeholderColor?: string;
}

/**
 * 사용자 정의가 가능한 텍스트 입력 컴포넌트입니다.
 *
 * @param props - {@link TextInputProps} 텍스트 입력 요소의 외형 및 동작을 정의하는 속성들.
 * @returns 렌더링된 입력 요소입니다.
 */
export const TextInput = ({
  type = "text",
  color = "default",
  textAlign = "left",
  isDisabled = false,
  helperText,
  placeHolder = "",
  onChange,
  innerRef,
  maxLength,
  placeholderColor,
  value,
  ...restProps
}: TextInputProps) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onChange) {
      onChange(e);

      // input의 type이 number일때 maxLength 속성 적용하기
      if (type === "number" && maxLength) {
        const value = e.target.value;

        if (value.length > maxLength) {
          e.target.value = value.slice(0, maxLength);
          onChange(e);
        }
      }
    }
  };

  return (
    <div>
      <input
        type={type}
        css={getInputStyle({ color, textAlign, placeholderColor })}
        disabled={isDisabled}
        placeholder={placeHolder}
        onChange={handleChange}
        ref={innerRef}
        maxLength={maxLength}
        value={value ?? ""}
        {...restProps}
      />
      {helperText && <p css={getHelperTextStyle({ color })}>{helperText}</p>}
    </div>
  );
};

/**
 * 외부에서 ref를 전달하여 사용할 수 있는 TextInput 컴포넌트입니다.
 *
 * @param props - {@link TextInputProps} TextInput의 외형 및 동작을 정의하는 속성들.
 * @param ref - TextInput 요소의 ref.
 * @returns TextInput 컴포넌트.
 */
export const UnControlledTextInput = forwardRef<
  HTMLInputElement,
  TextInputProps
>(function unControlledTextInput(props, ref) {
  return <TextInput {...props} innerRef={ref} />;
});
