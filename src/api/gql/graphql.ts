/* eslint-disable */
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  /** The `BigInt` scalar type represents non-fractional signed whole numeric values. */
  BigInt: { input: string; output: string; }
  /** The `Byte` scalar type represents byte value as a Buffer */
  Bytes: { input: any; output: any; }
  /** A date-time string at UTC, such as 2007-12-03T10:15:30Z, compliant with the `date-time` format outlined in section 5.6 of the RFC 3339 profile of the ISO 8601 standard for representation of dates and times using the Gregorian calendar. */
  DateTime: { input: string; output: string; }
  /** string과 똑같습니다(S3상 파일 URI 표기용 스칼라). */
  FileUri: { input: string; output: string; }
  /** The `Upload` scalar type represents a file upload. */
  Upload: { input: File; output: File; }
};

export type Admin = {
  id: Scalars['Int']['output'];
  joinedAt: Scalars['DateTime']['output'];
  loginId: Scalars['String']['output'];
  password: Scalars['String']['output'];
};

export type Banner = {
  /** 아이디 */
  id: Scalars['Int']['output'];
  image?: Maybe<Image>;
  /** 이미지 */
  imageInternal: Scalars['String']['output'];
  /** 외부 링크 */
  link?: Maybe<Scalars['String']['output']>;
};

export type BannerCudDataInput = {
  /** 이미지 */
  image?: InputMaybe<Scalars['Upload']['input']>;
  /** 외부 링크 */
  link?: InputMaybe<Scalars['String']['input']>;
};

export type BannerCudDataUpdateInput = {
  /** CREATE,UPDATE 필수 */
  data?: InputMaybe<BannerCudDataInput>;
  /** UPDATE,DELETE 필수 */
  id?: InputMaybe<Scalars['Int']['input']>;
  type: ModifyTypeEnum;
};

export type BannerOrderByWithRelationInput = {
  id?: InputMaybe<SortOrder>;
  imageInternal?: InputMaybe<SortOrder>;
  link?: InputMaybe<SortOrder>;
};

export type BannerWhereInput = {
  AND?: InputMaybe<Array<BannerWhereInput>>;
  NOT?: InputMaybe<Array<BannerWhereInput>>;
  OR?: InputMaybe<Array<BannerWhereInput>>;
  id?: InputMaybe<IntFilter>;
  imageInternal?: InputMaybe<StringFilter>;
  link?: InputMaybe<StringNullableFilter>;
};

export type BannerWhereUniqueInput = {
  id?: InputMaybe<Scalars['Int']['input']>;
};

export type DateTimeFilter = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  in?: InputMaybe<Array<Scalars['DateTime']['input']>>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
  not?: InputMaybe<NestedDateTimeFilter>;
  notIn?: InputMaybe<Array<Scalars['DateTime']['input']>>;
};

export type EnumProductStateFilter = {
  equals?: InputMaybe<ProductState>;
  in?: InputMaybe<Array<ProductState>>;
  not?: InputMaybe<NestedEnumProductStateFilter>;
  notIn?: InputMaybe<Array<ProductState>>;
};

export type EnumSiteInformationTypeFilter = {
  equals?: InputMaybe<SiteInformationType>;
  in?: InputMaybe<Array<SiteInformationType>>;
  not?: InputMaybe<NestedEnumSiteInformationTypeFilter>;
  notIn?: InputMaybe<Array<SiteInformationType>>;
};

export type EnumUserStateFilter = {
  equals?: InputMaybe<UserState>;
  in?: InputMaybe<Array<UserState>>;
  not?: InputMaybe<NestedEnumUserStateFilter>;
  notIn?: InputMaybe<Array<UserState>>;
};

/** newFile 있는 경우 newFile 우선 */
export type FileUpdateInput = {
  existingFile?: InputMaybe<Scalars['FileUri']['input']>;
  newFile?: InputMaybe<Scalars['Upload']['input']>;
};

/** original 제외하고는 없으면 썸네일 만드는 구조이므로 필요 시에만 필드에 포함해주세요. */
export type Image = {
  /** 원본이미지 크기 기준 - large : 1/2로 썸네일 생성됩니다. */
  large: Scalars['FileUri']['output'];
  /** 원본이미지 크기 기준 - medium : 1/4로 썸네일 생성됩니다. */
  medium: Scalars['FileUri']['output'];
  /** 원본 이미지 */
  original: Scalars['FileUri']['output'];
  /** 원본이미지 크기 기준 - small : 1/6로 썸네일 생성됩니다. */
  small: Scalars['FileUri']['output'];
};

export type IntFilter = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  gt?: InputMaybe<Scalars['Int']['input']>;
  gte?: InputMaybe<Scalars['Int']['input']>;
  in?: InputMaybe<Array<Scalars['Int']['input']>>;
  lt?: InputMaybe<Scalars['Int']['input']>;
  lte?: InputMaybe<Scalars['Int']['input']>;
  not?: InputMaybe<NestedIntFilter>;
  notIn?: InputMaybe<Array<Scalars['Int']['input']>>;
};

export type ModifyTypeEnum =
  | 'CREATE'
  | 'DELETE'
  | 'UPDATE';

export type Mutation = {
  /** 공동 구매 신청하기 */
  applyGroupPurchaseByUser?: Maybe<Scalars['Boolean']['output']>;
  /** 공동 구매 취소하기 */
  cancelGroupPurchaseByUser?: Maybe<Scalars['Boolean']['output']>;
  /** 공동 구매 상품 등록 */
  createProductByAdmin?: Maybe<Scalars['Boolean']['output']>;
  cudBannerListByAdmin: Scalars['String']['output'];
  /** 공동 구매 목록 다중 삭제 */
  deleteProductsByAdmin?: Maybe<Scalars['Boolean']['output']>;
  renewToken?: Maybe<SignInType>;
  /** 비밀번호 초기화 뮤테이션 */
  resetPasswordByAdmin?: Maybe<Scalars['Boolean']['output']>;
  signInAdminByEveryone: SignInType;
  /** 유저 로그인 뮤테이션 */
  signInUserByEveryone?: Maybe<SignInType>;
  /** 회원가입 뮤테이션 */
  signUpUserByEveryone?: Maybe<Scalars['Boolean']['output']>;
  /** 상품 수정 */
  updateProductByAdmin?: Maybe<Scalars['Boolean']['output']>;
  /** 공동 구매 목록 상태 변경 */
  updateProductStateByAdmin?: Maybe<Scalars['Boolean']['output']>;
  updateSiteInformationByAdmin: Scalars['Boolean']['output'];
  /** 관리자 유저 상태 변경 뮤테이션 */
  updateUserStateByAdmin?: Maybe<Scalars['Boolean']['output']>;
};


export type MutationApplyGroupPurchaseByUserArgs = {
  productId: Scalars['Int']['input'];
};


export type MutationCancelGroupPurchaseByUserArgs = {
  productId: Scalars['Int']['input'];
};


export type MutationCreateProductByAdminArgs = {
  description: Scalars['String']['input'];
  endAt: Scalars['DateTime']['input'];
  images: Array<Scalars['Upload']['input']>;
  productName: Scalars['String']['input'];
  startAt: Scalars['DateTime']['input'];
};


export type MutationCudBannerListByAdminArgs = {
  data: Array<BannerCudDataUpdateInput>;
};


export type MutationDeleteProductsByAdminArgs = {
  productIds: Array<Scalars['Int']['input']>;
};


export type MutationRenewTokenArgs = {
  accessToken: Scalars['String']['input'];
  refreshToken: Scalars['String']['input'];
};


export type MutationResetPasswordByAdminArgs = {
  userId: Scalars['Int']['input'];
};


export type MutationSignInAdminByEveryoneArgs = {
  id: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationSignInUserByEveryoneArgs = {
  loginId: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationSignUpUserByEveryoneArgs = {
  loginId: Scalars['String']['input'];
  password: Scalars['String']['input'];
  phone: Scalars['String']['input'];
};


export type MutationUpdateProductByAdminArgs = {
  description?: InputMaybe<Scalars['String']['input']>;
  endAt?: InputMaybe<Scalars['DateTime']['input']>;
  images?: InputMaybe<Array<FileUpdateInput>>;
  productId: Scalars['Int']['input'];
  productName?: InputMaybe<Scalars['String']['input']>;
  startAt?: InputMaybe<Scalars['DateTime']['input']>;
};


export type MutationUpdateProductStateByAdminArgs = {
  productIds: Array<Scalars['Int']['input']>;
  state: ProductState;
};


export type MutationUpdateSiteInformationByAdminArgs = {
  content?: InputMaybe<Scalars['String']['input']>;
  files?: InputMaybe<Array<FileUpdateInput>>;
  siteInformationId: Scalars['String']['input'];
  titleContentData?: InputMaybe<Array<SiteInformationTitleContentDataInput>>;
};


export type MutationUpdateUserStateByAdminArgs = {
  state: UserState;
  userIds: Array<Scalars['Int']['input']>;
};

export type NestedDateTimeFilter = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  in?: InputMaybe<Array<Scalars['DateTime']['input']>>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
  not?: InputMaybe<NestedDateTimeFilter>;
  notIn?: InputMaybe<Array<Scalars['DateTime']['input']>>;
};

export type NestedEnumProductStateFilter = {
  equals?: InputMaybe<ProductState>;
  in?: InputMaybe<Array<ProductState>>;
  not?: InputMaybe<NestedEnumProductStateFilter>;
  notIn?: InputMaybe<Array<ProductState>>;
};

export type NestedEnumSiteInformationTypeFilter = {
  equals?: InputMaybe<SiteInformationType>;
  in?: InputMaybe<Array<SiteInformationType>>;
  not?: InputMaybe<NestedEnumSiteInformationTypeFilter>;
  notIn?: InputMaybe<Array<SiteInformationType>>;
};

export type NestedEnumUserStateFilter = {
  equals?: InputMaybe<UserState>;
  in?: InputMaybe<Array<UserState>>;
  not?: InputMaybe<NestedEnumUserStateFilter>;
  notIn?: InputMaybe<Array<UserState>>;
};

export type NestedIntFilter = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  gt?: InputMaybe<Scalars['Int']['input']>;
  gte?: InputMaybe<Scalars['Int']['input']>;
  in?: InputMaybe<Array<Scalars['Int']['input']>>;
  lt?: InputMaybe<Scalars['Int']['input']>;
  lte?: InputMaybe<Scalars['Int']['input']>;
  not?: InputMaybe<NestedIntFilter>;
  notIn?: InputMaybe<Array<Scalars['Int']['input']>>;
};

export type NestedStringFilter = {
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  gt?: InputMaybe<Scalars['String']['input']>;
  gte?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  lt?: InputMaybe<Scalars['String']['input']>;
  lte?: InputMaybe<Scalars['String']['input']>;
  not?: InputMaybe<NestedStringFilter>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

export type NestedStringNullableFilter = {
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  gt?: InputMaybe<Scalars['String']['input']>;
  gte?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  lt?: InputMaybe<Scalars['String']['input']>;
  lte?: InputMaybe<Scalars['String']['input']>;
  not?: InputMaybe<NestedStringNullableFilter>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

export type Product = {
  createdAt: Scalars['DateTime']['output'];
  description: Scalars['String']['output'];
  endAt: Scalars['DateTime']['output'];
  id: Scalars['Int']['output'];
  images: Array<Image>;
  imagesInternal: Scalars['String']['output'];
  isApplied?: Maybe<Scalars['Boolean']['output']>;
  name: Scalars['String']['output'];
  startAt: Scalars['DateTime']['output'];
  userPurchaseLog: Array<UserPurchaseLog>;
};


export type ProductUserPurchaseLogArgs = {
  cursor?: InputMaybe<UserPurchaseLogWhereUniqueInput>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
};

export type ProductOrderByWithRelationInput = {
  createdAt?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  endAt?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  imagesInternal?: InputMaybe<SortOrder>;
  name?: InputMaybe<SortOrder>;
  startAt?: InputMaybe<SortOrder>;
  state?: InputMaybe<SortOrder>;
  userPurchaseLog?: InputMaybe<UserPurchaseLogOrderByRelationAggregateInput>;
};

export type ProductState =
  | 'ACTIVE'
  | 'INACTIVE';

export type ProductWhereInput = {
  AND?: InputMaybe<Array<ProductWhereInput>>;
  NOT?: InputMaybe<Array<ProductWhereInput>>;
  OR?: InputMaybe<Array<ProductWhereInput>>;
  createdAt?: InputMaybe<DateTimeFilter>;
  description?: InputMaybe<StringFilter>;
  endAt?: InputMaybe<DateTimeFilter>;
  id?: InputMaybe<IntFilter>;
  imagesInternal?: InputMaybe<StringFilter>;
  name?: InputMaybe<StringFilter>;
  startAt?: InputMaybe<DateTimeFilter>;
  state?: InputMaybe<EnumProductStateFilter>;
  userPurchaseLog?: InputMaybe<UserPurchaseLogListRelationFilter>;
};

export type ProductWhereUniqueInput = {
  id?: InputMaybe<Scalars['Int']['input']>;
};

export type Query = {
  selectBannerByEveryone: Banner;
  selectBannerCountByEveryone: Scalars['Int']['output'];
  selectBannerListByEveryone: Array<Banner>;
  selectProductByEveryone: Product;
  selectProductCountByEveryone: Scalars['Int']['output'];
  selectProductListByEveryone: Array<Product>;
  selectSiteInformationByEveryone: SiteInformation;
  selectSiteInformationsByEveryone: Array<SiteInformation>;
  /** 유저 단일 조회 */
  selectUserBySomeone: User;
  selectUsersByAdmin: Array<User>;
  selectUsersCountByAdmin: Scalars['Int']['output'];
  whoami?: Maybe<Scalars['String']['output']>;
};


export type QuerySelectBannerByEveryoneArgs = {
  id: Scalars['Int']['input'];
};


export type QuerySelectBannerCountByEveryoneArgs = {
  where?: InputMaybe<BannerWhereInput>;
};


export type QuerySelectBannerListByEveryoneArgs = {
  cursor?: InputMaybe<BannerWhereUniqueInput>;
  orderBy?: InputMaybe<Array<BannerOrderByWithRelationInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<BannerWhereInput>;
};


export type QuerySelectProductByEveryoneArgs = {
  id: Scalars['Int']['input'];
};


export type QuerySelectProductCountByEveryoneArgs = {
  where?: InputMaybe<ProductWhereInput>;
};


export type QuerySelectProductListByEveryoneArgs = {
  cursor?: InputMaybe<ProductWhereUniqueInput>;
  orderBy?: InputMaybe<Array<ProductOrderByWithRelationInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<ProductWhereInput>;
};


export type QuerySelectSiteInformationByEveryoneArgs = {
  id: Scalars['String']['input'];
};


export type QuerySelectSiteInformationsByEveryoneArgs = {
  cursor?: InputMaybe<SiteInformationWhereUniqueInput>;
  orderBy?: InputMaybe<Array<SiteInformationOrderByWithRelationInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<SiteInformationWhereInput>;
};


export type QuerySelectUserBySomeoneArgs = {
  userId?: InputMaybe<Scalars['Int']['input']>;
};


export type QuerySelectUsersByAdminArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  orderBy?: InputMaybe<Array<UserOrderByWithRelationInput>>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: InputMaybe<UserWhereInput>;
};


export type QuerySelectUsersCountByAdminArgs = {
  where?: InputMaybe<UserWhereInput>;
};

export type SignInType = {
  accessToken: Scalars['String']['output'];
  refreshToken: Scalars['String']['output'];
};

export type SiteInformation = {
  content: Scalars['String']['output'];
  /** 해당 필드의 설명 */
  description: Scalars['String']['output'];
  file?: Maybe<Scalars['FileUri']['output']>;
  files?: Maybe<Array<Maybe<Scalars['FileUri']['output']>>>;
  /**
   * 시작값(id의 startsWith() 적용으로 판별 가능한) 기준
   *
   *  - `TC_` : 제목-내용 형태의 자료 (titleContentInfo 필드 참조)
   *
   *  - `HTML_` : HTML 형태의 파일 (file 필드 참조)
   *
   *  - `FILE_` : 기타 파일 1개 (file 필드 참조)
   *
   *  - `FILES_` : 기타 파일 0~n개 (files 필드 참조)
   *
   *  - `URL_` : 외부 URL (링크 설정 안 된 경우 null)(url 필드 참조)
   *
   *  - `TEXT_` : 단순 텍스트 (content 필드 참조)
   *
   *  - `INTERNAL_` : DB 내부 세팅용 값 (참조불가)
   */
  id: Scalars['String']['output'];
  titleContentInfo?: Maybe<Array<SiteInformationTitleContentData>>;
  type: SiteInformationType;
  /** URL_ 의 경우, 링크 설정이 안 되어 있으면 null로 리턴합니다. */
  url?: Maybe<Scalars['String']['output']>;
};

export type SiteInformationOrderByWithRelationInput = {
  content?: InputMaybe<SortOrder>;
  description?: InputMaybe<SortOrder>;
  id?: InputMaybe<SortOrder>;
  type?: InputMaybe<SortOrder>;
};

export type SiteInformationTitleContentData = {
  content: Scalars['String']['output'];
  title: Scalars['String']['output'];
};

export type SiteInformationTitleContentDataInput = {
  content: Scalars['String']['input'];
  title: Scalars['String']['input'];
};

export type SiteInformationType =
  | 'ALL';

export type SiteInformationWhereInput = {
  AND?: InputMaybe<Array<SiteInformationWhereInput>>;
  NOT?: InputMaybe<Array<SiteInformationWhereInput>>;
  OR?: InputMaybe<Array<SiteInformationWhereInput>>;
  content?: InputMaybe<StringFilter>;
  description?: InputMaybe<StringFilter>;
  id?: InputMaybe<StringFilter>;
  type?: InputMaybe<EnumSiteInformationTypeFilter>;
};

export type SiteInformationWhereUniqueInput = {
  id?: InputMaybe<Scalars['String']['input']>;
};

export type SortOrder =
  | 'asc'
  | 'desc';

export type StringFilter = {
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  gt?: InputMaybe<Scalars['String']['input']>;
  gte?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  lt?: InputMaybe<Scalars['String']['input']>;
  lte?: InputMaybe<Scalars['String']['input']>;
  not?: InputMaybe<NestedStringFilter>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

export type StringNullableFilter = {
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  gt?: InputMaybe<Scalars['String']['input']>;
  gte?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  lt?: InputMaybe<Scalars['String']['input']>;
  lte?: InputMaybe<Scalars['String']['input']>;
  not?: InputMaybe<NestedStringNullableFilter>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

export type User = {
  id: Scalars['Int']['output'];
  joinedAt: Scalars['DateTime']['output'];
  loginId: Scalars['String']['output'];
  password: Scalars['String']['output'];
  phone: Scalars['String']['output'];
  userPurchaseLog: Array<UserPurchaseLog>;
};


export type UserUserPurchaseLogArgs = {
  cursor?: InputMaybe<UserPurchaseLogWhereUniqueInput>;
  skip?: InputMaybe<Scalars['Int']['input']>;
  take?: InputMaybe<Scalars['Int']['input']>;
};

export type UserOrderByWithRelationInput = {
  id?: InputMaybe<SortOrder>;
  joinedAt?: InputMaybe<SortOrder>;
  loginId?: InputMaybe<SortOrder>;
  password?: InputMaybe<SortOrder>;
  phone?: InputMaybe<SortOrder>;
  state?: InputMaybe<SortOrder>;
  userPurchaseLog?: InputMaybe<UserPurchaseLogOrderByRelationAggregateInput>;
};

export type UserPurchaseLog = {
  id: Scalars['Int']['output'];
  product: Product;
  productId: Scalars['Int']['output'];
  user: User;
  userId: Scalars['Int']['output'];
};

export type UserPurchaseLogListRelationFilter = {
  every?: InputMaybe<UserPurchaseLogWhereInput>;
  none?: InputMaybe<UserPurchaseLogWhereInput>;
  some?: InputMaybe<UserPurchaseLogWhereInput>;
};

export type UserPurchaseLogOrderByRelationAggregateInput = {
  _count?: InputMaybe<SortOrder>;
  count?: InputMaybe<SortOrder>;
};

export type UserPurchaseLogWhereInput = {
  AND?: InputMaybe<Array<UserPurchaseLogWhereInput>>;
  NOT?: InputMaybe<Array<UserPurchaseLogWhereInput>>;
  OR?: InputMaybe<Array<UserPurchaseLogWhereInput>>;
  id?: InputMaybe<IntFilter>;
  product?: InputMaybe<ProductWhereInput>;
  productId?: InputMaybe<IntFilter>;
  user?: InputMaybe<UserWhereInput>;
  userId?: InputMaybe<IntFilter>;
};

export type UserPurchaseLogWhereUniqueInput = {
  id?: InputMaybe<Scalars['Int']['input']>;
};

export type UserState =
  | 'ACTIVE'
  | 'BANNED'
  | 'DELETED';

export type UserWhereInput = {
  AND?: InputMaybe<Array<UserWhereInput>>;
  NOT?: InputMaybe<Array<UserWhereInput>>;
  OR?: InputMaybe<Array<UserWhereInput>>;
  id?: InputMaybe<IntFilter>;
  joinedAt?: InputMaybe<DateTimeFilter>;
  loginId?: InputMaybe<StringFilter>;
  password?: InputMaybe<StringFilter>;
  phone?: InputMaybe<StringFilter>;
  state?: InputMaybe<EnumUserStateFilter>;
  userPurchaseLog?: InputMaybe<UserPurchaseLogListRelationFilter>;
};

export type UserWhereUniqueInput = {
  id?: InputMaybe<Scalars['Int']['input']>;
  loginId?: InputMaybe<Scalars['String']['input']>;
};

export type RenewTokenMutationVariables = Exact<{
  accessToken: Scalars['String']['input'];
  refreshToken: Scalars['String']['input'];
}>;


export type RenewTokenMutation = { renewToken?: { accessToken: string, refreshToken: string } | null };

export type WhoamiQueryVariables = Exact<{ [key: string]: never; }>;


export type WhoamiQuery = { whoami?: string | null };


export const RenewTokenDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"RenewToken"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"accessToken"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"refreshToken"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"renewToken"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"accessToken"},"value":{"kind":"Variable","name":{"kind":"Name","value":"accessToken"}}},{"kind":"Argument","name":{"kind":"Name","value":"refreshToken"},"value":{"kind":"Variable","name":{"kind":"Name","value":"refreshToken"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"accessToken"}},{"kind":"Field","name":{"kind":"Name","value":"refreshToken"}}]}}]}}]} as unknown as DocumentNode<RenewTokenMutation, RenewTokenMutationVariables>;
export const WhoamiDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"Whoami"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"whoami"}}]}}]} as unknown as DocumentNode<WhoamiQuery, WhoamiQueryVariables>;