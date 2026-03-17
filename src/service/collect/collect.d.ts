/*
 * @Author: Czy
 * @Date: 2024-09-19 16:56:14
 * @FilePath: /museum-wechat/src/service/collect/collect.d.ts
 *
 */
export interface ProductCollectReq {
  /**
   * 收藏价格
   */
  collectionPrice?: number | null
  /**
   * 收藏或取消
   */
  flag: boolean
  /**
   * 额外保存的信息
   */
  hotelInfo?: FavoritesHotelInfo
  /**
   * 产品id
   */
  id: string
}
/**
 * 额外保存的信息
 *
 * FavoritesHotelInfo
 */
export interface FavoritesHotelInfo {
  /**
   * 评价
   */
  review?: Review
  [property: string]: any
}
/**
 * 评价
 *
 * Review
 */
export interface Review {
  /**
   * 评论总数
   */
  count?: number | null
  /**
   * 好评数
   */
  good?: number | null
  /**
   * 差评数
   */
  poor?: number | null
  /**
   * 评论分数
   */
  score?: null | string
  [property: string]: any
}

export interface IProductCollectRes {
  /**
   * 产品id
   */
  id: string
  /**
   * 产品名称
   */
  name: string
  /**
   * 产品图片
   */
  picture: string
  /**
   * 产品价格
   */
  price: number
  /**
   * 产品标签
   */
  tags: string[]
  [property: string]: any
}

export interface ScenicType {
  id: string
  bizId: string
  categoryId: string
  picture: string
  name: string
  address: string
  cityName: string
  tags: string[]
  genericGrade: number
  star: number
}

export interface ProductType {
  bizId: string
  categoryId: string
  categoryCode: string
  id: string
  picture: string
  name: string
  tags: string[]
  price: number
}
export interface HotelType {
  id: string
  /**
   * 收藏价格
   */
  collectionPrice: number
  /**
   * 降价后价格
   */
  lowRate: number
  cutPrice: number
  hotelId: string
  thumbNailUrl: string
  hotelName: string
  address: string
  facilities: string
  distance: number
  poiName: string
  generalAmenities: string
  category: string
  starRate: string
  cityName: string
  city: string
  longitude: string
  latitude: string
}

export interface IScenicCollectRes {
  /**
   * 酒店、产品、景点的id
   */
  id: string
  /**
   * PRODUCT 景点
   * COMMODITY 商品
   * HOTEL 酒店
   */
  type: string
  scenic: ScenicType
  product: ProductType
  hotel: HotelType
}
