import { css } from "@emotion/react";
import { COLOR } from "./core/constants/color";

export const containerCss = css`
  width: 100%;
  min-height: 100vh;
  padding: 40px;
  box-sizing: border-box;
`;

export const searchWrapperCss = css`
  display: flex;
  align-items: flex-start;
  gap: 5px;
  max-width: 1000px;
  margin: 0 auto;
  background: ${COLOR.white};
  padding: 24px;
  border: 1px solid ${COLOR.gray02};

  & > div {
    flex: 1;
    min-height: 70px;
  }

  input {
    width: 95%;
  }

  button {
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    font-size: 14px;
    cursor: pointer;
    white-space: nowrap;
    flex: 0.1;
  }
`;

export const listWrapperCss = css`
  margin-top: 40px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: 24px;
  max-width: 1200px;
  margin: 40px auto 0;
`;

export const listItemCss = css`
  background: ${COLOR.white};
  padding: 16px;
  border-radius: 12px;
  transition: all 0.3s ease;
  border: 1px solid ${COLOR.gray02};

  img {
    width: 100%;
    height: 200px;
    border-radius: 8px;
    object-fit: cover;
    display: block;
  }
`;
