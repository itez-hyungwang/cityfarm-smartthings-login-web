export type FileUploadResult = {
  /** HTML input 태그의 name에 해당 */
  name: string;
  /** 첨부한 파일 이름 */
  filename: string;
  /** 업로드 결과 URL */
  url: string | null;
  /** 에러 정보 */
  error: {
    code: string;
    message: string;
  } | null;
};
