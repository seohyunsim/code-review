# Code Review - 검색 기능 구현

## 프로젝트 개요

본 프로젝트는 React 기반의 텍스트 검색 기능을 구현한 코드 리뷰용 애플리케이션입니다.

## 실행 방법

```bash
# 의존성 설치
npm install
# 또는
pnpm install

# 개발 서버 실행
npm start

# 빌드
npm run build

# 테스트 실행
npm test
```

## 기술 스택

- **React** 19.2.0
- **TypeScript** 4.9.5
- **React Hook Form** 7.66.1 - 폼 상태 관리 및 유효성 검증
- **TanStack Query** 5.90.11 - 서버 상태 관리
- **Emotion** 11.14.0 - CSS-in-JS 스타일링
- **Create React App** 5.0.1 - 프로젝트 빌드 도구

## 프로젝트 구조

```
src/
├── App.tsx                              # 메인 애플리케이션 컴포넌트
├── core/
│   ├── components/
│   │   ├── atoms/                       # 원자 컴포넌트
│   │   │   └── Input/
│   │   │       ├── Text/                # TextInput 컴포넌트
│   │   │       └── style/               # Input 스타일
│   │   └── molecules/                   # 분자 컴포넌트
│   │       └── Form/
│   │           └── InputField.tsx       # 폼 통합 Input 컴포넌트
│   ├── constants/
│   │   ├── color.ts                     # 컬러 팔레트
│   │   ├── env.ts                       # 환경변수
│   │   ├── mock.ts                      # Mock 데이터
│   │   └── pattern.ts                   # 유효성 검증 패턴
│   ├── hooks/
│   │   └── useSearch.ts                 # 검색 기능 훅
│   └── query/
│       ├── data-contracts.ts            # API 타입 정의
│       └── queryClient.ts               # React Query 클라이언트
└── index.tsx                            # 진입점
```

## 주요 구현 내용

### 1. 검색 기능 로직

#### useSearch 훅 (`src/core/hooks/useSearch.ts`)

검색 기능의 핵심 로직을 담당하는 커스텀 훅입니다.

**주요 기능:**

- **폼 상태 관리**: React Hook Form을 사용하여 검색어 입력 폼 관리

  - `onChange` 모드로 실시간 유효성 검증
  - 검색 파라미터(`query`, `size`) 관리

- **검색 쿼리 실행**: TanStack Query로 검색 API 호출

  - 쿼리 키: `['mongddang-text-search', searchParams]`
  - 캐싱 전략:
    - `staleTime`: 60초 (데이터가 신선한 상태로 유지되는 시간)
    - `gcTime`: 5분 (가비지 컬렉션 타임)
  - `enabled` 옵션으로 검색어가 있을 때만 쿼리 실행

- **Mock 데이터 응답**: 실제 API 대신 300ms 지연 후 목 데이터 반환
  - 실제 서버 환경에서는 API 호출로 대체 가능

```typescript
const textSearchQuery = useQuery<TextSearchResponse>({
  queryKey: ["mongddang-text-search", searchParams],
  queryFn: async () => {
    await new Promise((r) => setTimeout(r, 300));
    return { content: MOCK_DATA };
  },
  staleTime: 60 * 1000,
  gcTime: 5 * 60 * 1000,
  enabled: !!searchParams.query,
});
```

#### 유효성 검증 (`src/core/constants/pattern.ts`)

React Hook Form의 `pattern` 규칙을 활용한 입력 검증:

- **alphaNumber**: 영문 및 숫자만 입력 가능

  - 정규식: `/^[a-zA-Z0-9]+$/`
  - 에러 메시지: "영문 및 숫자만 입력 가능합니다."

- **확장 가능한 구조**: 추가 패턴 정의 가능
  - `onlyNumberMaxLength10`: 숫자 10자 이내

#### 데이터 타입 정의 (`src/core/query/data-contracts.ts`)

TypeScript 인터페이스로 API 계약 명시:

```typescript
export interface TextSearchRequest {
  query: string; // 검색 쿼리
  size?: number; // 결과 개수 (기본값: 5, 최소: 1)
}

export interface TextSearchResponse {
  content: DocumentResponse[]; // 검색 결과 문서 목록
}

export interface DocumentResponse {
  id: string; // 문서 ID
  thumbUrl: string; // 썸네일 URL
  alt: string; // 대체 텍스트
}
```

#### App.tsx 구현

- `FormProvider`로 폼 컨텍스트 제공
- `InputField`로 검색어 입력 및 실시간 유효성 검증
- 검색 결과를 그리드 형태로 표시

### 2. 디자인 시스템 (코드 리뷰용 샘플)

#### InputField 컴포넌트 (`src/core/components/molecules/Form/InputField.tsx`)

React Hook Form과 통합된 입력 필드 컴포넌트로, Atomic Design의 **molecules** 레벨에 해당합니다.

**주요 특징:**

- **타입 안정성**: Generic 타입 `<T extends FieldValues>`로 폼 필드 타입 보장
- **React Hook Form 통합**:

  - `Controller` 컴포넌트로 제어 컴포넌트 구현
  - `useFormContext`로 상위 FormProvider와 연결
  - 유효성 검증 규칙(`rules`) 지원

- **에러 핸들링**:

  - `fieldState.error`로 유효성 검증 에러 감지
  - 에러 시 경고 색상(`warning`)으로 표시
  - 에러 메시지를 `helperText`로 표시

- **사용 예시**:

```typescript
<InputField
  name="query"
  placeHolder="검색어는 영문과 숫자만 입력 가능합니다."
  rules={{
    required: true,
    pattern: ERROR_PATTERN.alphaNumber,
  }}
/>
```

#### TextInput 컴포넌트 (`src/core/components/atoms/Input/Text/Text.tsx`)

기본 입력 컴포넌트로, Atomic Design의 **atoms** 레벨에 해당합니다.

**주요 기능:**

- **다양한 props 지원**:
  - `color`: 입력 필드 색상 테마
  - `helperText`: 도움말 또는 에러 메시지
  - `placeHolder`: placeholder 텍스트
  - `isDisabled`: 비활성화 상태
  - `maxLength`: 최대 입력 길이
- **Ref forwarding**: `forwardRef`로 외부에서 ref 접근 가능
- **Emotion 스타일링**: `getInputStyle`, `getHelperTextStyle`로 동적 스타일 적용

#### 컬러 시스템 (`src/core/constants/color.ts`)

일관된 색상 관리를 위한 컬러 팔레트:

```typescript
export const COLOR = {
  white: "#FFFFFF",
  gray01: "#E0E0E2",
  gray02: "#9E9EA0",
  gray03: "#757577",
  gray04: "#212123",
  indigo: "#3949AB",
  red: "#F44336",
};
```

- `getColor()` 함수로 타입 안전한 색상 접근
- `ColorStyleProps` 인터페이스로 컴포넌트 색상 속성 정의

### 3. 환경변수 설정

`src/core/constants/env.ts` 파일에서 환경변수를 관리합니다:

```typescript
export const API_BASE_URL = process.env._API_BASE_URL ?? "";
```

- **실제 배포 환경**: `_API_BASE_URL` 환경변수에 서버 주소 설정
- **현재 리뷰**: Mock 데이터를 사용하므로 환경변수 설정을 생략했습니다.
