/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_END_POINT: string;
  readonly VITE_MODE: 'dev' | 'master-dev' | 'master';
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };
/**
 * @example
 *  type Common = { a: number };
 *  type Example = XOR<{ b: string } & Common, { c: boolean } & Common>;
 *  const example1: Example = { a: 1, b: '' };
 *  const example2: Example = { a: 1, c: false };
 *  const example3: Example = { a: 1, b: '', c: false }; // error
 */
type XOR<T, U> = T | U extends object ? (Without<T, U> & U) | (Without<U, T> & T) : T | U;
type ONEOF<T extends unknown[]> = T extends [infer A, ...infer B]
  ? B extends []
    ? A
    : XOR<A, ONEOF<B>>
  : never;
/**
 * @example type Example = Nullish<number> // expect number | null | undefined
 */
type Nullish<T> = T | null | undefined;
