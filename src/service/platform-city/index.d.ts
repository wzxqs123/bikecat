export interface CityList {
  /**
   * ad_code
   */
  id: number
  fullName: string
  lat: number
  lng: number
  /**
   * 枚举: PROVINCE(省级:前两位有值，后4位置0);CITY(市/地区:前4四位有值，最后两位置0);DISTRICT(区县: 6位全有值)
   */
  level: string
  /**
   * 是否直辖市范围内区域(0 否 1是)
   */
  isDirect: number
}

export interface CountryListRes {
  key: string
  list: CityList[]
}

export interface CountryListQuery {
  id?: string // ad_code
  level?: string
  fullName?: string
}
export enum PlatformCode {
  ELONG = 'ELONG',
  LVJIGUIDE = 'LVJIGUIDE',
}
export interface AdCodeConvertQuery {
  adCode: string
  platformCode?: string
}
export interface AdCodeConvertDTO {
  adCode: string
  cityId: string
  cityName: string
  platformCode: string
  lat: number
  lng: number
}
export interface ELongCountryListQuery {
  adCode?: string
  platformCode: string
  countryId: string
  cityName?: string
}
