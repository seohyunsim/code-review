/**
 * 프로젝트에서 사용되는 색상 키 정의
 */
export type ColorCode = keyof typeof COLOR;

/**
 *
 * @param colorCode - {@link ColorCode} 프로젝트에서 사용되는 색상 키
 * @returns 컬러코드 스트링
 */
export function getColor(colorCode: ColorCode) {
  return COLOR[colorCode];
}

export const COLOR = {
  white: "#FFFFFF",
  gray01: "#E0E0E2",
  gray02: "#9E9EA0",
  gray03: "#757577",
  gray04: "#212123",
  indigo: "#3949AB",
  red: "#F44336",
};

/**
 * 기본적으로 적용되는 색상 속성들입니다.
 */
export interface ColorStyleProps {
  /** 텍스트 색상 */
  color: string;

  /** 배경 색상. 주로 버튼과 일부 입력 요소에 사용 */
  backgroundColor?: string;

  /** 테두리 색상 */
  borderColor?: string;
}
