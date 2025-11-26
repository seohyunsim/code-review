import { ValidationValueMessage } from "react-hook-form";

/**
 * React-Hook-Form 에서 사용할 수 있는 ValidationErrorRule
 */
export type ValidationErrorRule = ValidationValueMessage<RegExp>;

/**
 * 정규식 패턴에 대한 에러 config의 키
 */
export type ValidationErrorRuleKey = keyof typeof ERROR_PATTERN;

/**
 * 정규식 패턴에 대한 에러 config
 */
export const ERROR_PATTERN = {
  /**
   * 영문 및 숫자만 입력 가능합니다.
   */
  alphaNumber: {
    value: /^[a-zA-Z0-9]+$/,
    message: "영문 및 숫자만 입력 가능합니다.",
  },

  /**
   * 최대 10자 이내로 작성해야 합니다.
   */
  onlyNumberMaxLength10: {
    value: /^\d{1,10}$/,
    message: "최대 10자 이내로 작성해야 합니다.",
  },
};
