import { COLOR, ColorStyleProps } from "../../../../constants/color";
import { SerializedStyles, css } from "@emotion/react";

/**
 * Input의 색상 상태를 정의한 키입니다.
 */
export type InputColorKey = "default" | "warning" | "correct";
/**
 * Input의 상호작용 상태를 정의한 키입니다.
 */
export type InputStatusKey = "hover" | "focus" | "disabled";

/**
 * InputStyle 적용되는 색상 및 기타 속성들입니다.
 */
export interface InputStyleProps extends ColorStyleProps {
  /** 입력 필드의 플레이스홀더 색상 */
  placeholderColor: string;
  /** 도움말 텍스트의 색상 */
  helperTextColor: string;
  /** 입력 요소가 포커스될 때의 테두리 스타일 */
  outline?: SerializedStyles;
}

/**
 * 각 버튼 색상 유형에 대한 상태별 스타일 속성을 매핑합니다.
 *
 * @remarks
 *  - `colorKey` : 기본 스타일 & 상태별 스타일 형태로 매핑 합니다.
 *  - 만약 hover, focus 등이 없다면, 기본 스타일로 대체합니다.
 */
type InputStyleInfo = {
  [Key in InputColorKey]: InputStyleProps & {
    [Key in InputStatusKey]?: InputStyleProps;
  };
};

/**
 * Disabled일때의 기본스타일을 정의합니다.
 *
 * {@link INPUT_STYLE_INFO} 에서 정의하지 않은 disabled 속성을 대체합니다.
 */
export const INPUT_DISABLED_DEFAULT: InputStyleProps = {
  color: COLOR.gray01,
  backgroundColor: COLOR.white,
  placeholderColor: COLOR.gray01,
  helperTextColor: COLOR.gray01,
};

/**
 * 각 컬러 키값 에 대응하는 상태별 Input 스타일 정보를 정의합니다.
 *
 * 기본속성은 `default`
 */
export const INPUT_STYLE_INFO: InputStyleInfo = {
  default: {
    color: COLOR.gray04,
    placeholderColor: COLOR.gray02,
    borderColor: COLOR.gray02,
    helperTextColor: COLOR.gray02,
    hover: {
      color: COLOR.gray04,
      placeholderColor: COLOR.gray01,
      helperTextColor: COLOR.gray03,
    },
    focus: {
      color: COLOR.gray04,
      placeholderColor: COLOR.gray02,
      helperTextColor: COLOR.gray03,
      outline: css`
        outline: 5px solid rgba(0, 0, 0, 0.05);
      `,
    },
  },
  warning: {
    color: COLOR.red,
    backgroundColor: COLOR.white,
    placeholderColor: COLOR.gray01,
    helperTextColor: COLOR.red,
    hover: {
      color: COLOR.red,
      placeholderColor: COLOR.gray01,
      helperTextColor: COLOR.red,
    },
    focus: {
      color: COLOR.red,
      placeholderColor: COLOR.gray01,
      helperTextColor: COLOR.red,
      outline: css`
        outline-color: ${COLOR.red};
      `,
    },
  },
  correct: {
    color: COLOR.gray04,
    placeholderColor: COLOR.gray01,
    borderColor: COLOR.indigo,
    helperTextColor: COLOR.indigo,
    hover: {
      color: COLOR.gray04,
      placeholderColor: COLOR.gray01,
      borderColor: COLOR.indigo,
      helperTextColor: COLOR.gray04,
    },
    focus: {
      color: COLOR.gray04,
      borderColor: COLOR.indigo,
      placeholderColor: COLOR.gray01,
      helperTextColor: COLOR.gray04,
    },
  },
};

/**
 * 주어진 색상 키를 기반으로 입력 요소의 색상 스타일을 생성하는 함수입니다.
 *
 * @param color - {@link InputColorKey} 색상 키를 나타내는 문자열입니다.
 * @returns 주어진 색상 키에 따른 입력 요소의 스타일 객체를 반환합니다.
 */
export const getInputColorStyle = (color: InputColorKey) => {
  const { hover, focus, disabled, ...restInputStyleInfo } =
    INPUT_STYLE_INFO[color];

  const colorStyle = getColorStyle(restInputStyleInfo);
  const hoverStyle = hover ? getColorStyle(hover) : colorStyle;
  const focusStyle = focus ? getColorStyle(focus) : colorStyle;
  const disabledStyle = disabled
    ? getColorStyle(disabled)
    : getColorStyle(INPUT_DISABLED_DEFAULT);

  return {
    base: {
      style: colorStyle,
      color: restInputStyleInfo,
    },
    hover: {
      style: hoverStyle,
      color: hover,
    },
    focus: {
      style: focusStyle,
      color: focus,
    },
    disabled: {
      style: disabledStyle,
      color: disabled,
    },
  };
};

/**
 * Input 스타일 속성을 기반으로 색상 스타일을 생성하는 함수입니다.
 *
 * @param props - {@link InputStyleProps} Input 스타일 속성
 * @returns Color 관련 Emotion Style
 */
export const getColorStyle = (props: InputStyleProps) => {
  const {
    color: textColor,
    backgroundColor = COLOR.white,
    placeholderColor,
    borderColor,
    outline,
  } = props;
  return css`
    border: 1px solid ${borderColor};
    border-radius: 3px;
    padding: 10px 20px;
    color: ${textColor};
    background-color: ${backgroundColor};
    &::placeholder {
      color: ${placeholderColor};
    }
    ${outline}
  `;
};
