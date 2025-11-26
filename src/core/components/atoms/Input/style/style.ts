import { css } from "@emotion/react";
import { InputColorKey, getInputColorStyle } from "../style/color";

export interface InputStyleProps {
  /** 입력 요소의 색상을 결정합니다. */
  color: InputColorKey;

  /**
   * 텍스트 정렬 방식입니다.
   * (예: 'left', 'center', 'right')
   */
  textAlign: string;

  /** placeholder 색상을 커스터마이즈합니다. */
  placeholderColor?: string;
}

export function getInputStyle({
  color,
  textAlign,
  placeholderColor,
}: InputStyleProps) {
  const { base, disabled, focus, hover } = getInputColorStyle(color);

  return css`
    text-align: ${textAlign};
    ${base.style}
    :hover {
      ${hover.style}
    }
    :focus {
      ${focus.style}
    }
    :disabled {
      cursor: not-allowed;
      ${disabled.style}
    }
    ${placeholderColor &&
    css`
      ::placeholder {
        color: ${placeholderColor};
      }
    `}
  `;
}

export const getHelperTextStyle = ({ color }: { color: InputColorKey }) => {
  const { base } = getInputColorStyle(color);

  return css`
    font-size: 12px;
    color: ${base.color.helperTextColor};
    margin-top: 4px;
    min-height: 18px;
  `;
};
