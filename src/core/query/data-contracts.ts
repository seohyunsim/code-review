export interface DocumentResponse {
  /** 문서 ID */
  id: string;
  /** 메타데이터 */
  thumbUrl: string;
  /** 대체 텍스트 */
  alt: string;
}

export interface TextSearchRequest {
  /** 검색 쿼리 */
  query: string;
  /**
   * 결과 개수
   * @format int32
   * @min 1
   * @default 5
   */
  size?: number;
}

export interface TextSearchResponse {
  /** 검색 결과 문서 목록 */
  content: DocumentResponse[];
}
