const endPoint = import.meta.env.VITE_END_POINT;
const endPointErrorMessage = '엔드포인트를 설정해주세요.';
const mode = import.meta.env.VITE_MODE;

export const VARIABLES = {
  /** 백엔드 api 주소 */
  get endPoint() {
    if (mode !== 'dev' && !endPoint) throw new Error(endPointErrorMessage);
    return endPoint;
  },
  get socketUrl() {
    return `ws${endPoint.match(/https:\/\//) ? 's' : ''}://${endPoint.replace(/https?:\/\//, '')}`;
  },
  mode,
  /** accessToken 이름 */
  accessToken: 'atk',
  /** refreshToken 이름 */
  refreshToken: 'rtk',
  tokenExpires: 30,
};
