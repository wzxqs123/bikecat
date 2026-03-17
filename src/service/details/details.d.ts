export interface ScenicDetail {
  /**
   * 产品集合
   */
  productList: ProductList[]
  /**
   * 景点信息
   */
  scenicInfo: ScenicInfo
  /**
   * 语音景点集合
   */
  voiceProductList: VoiceProductList[]
  [property: string]: any
}

export interface ProductList {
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
  /**
   * 类型名称，LECTURER,TICKET,VOICE
   */
  type: string
  [property: string]: any
}

/**
 * 景点信息
 */
export interface ScenicInfo {
  /**
   * 景点地址
   */
  address: string
  /**
   * 景点id，ID 编号
   */
  id: string
  /**
   * 景点名称
   */
  name: string
  /**
   * 景点开放时间
   */
  openTime: string
  /**
   * 景点图片
   */
  picture: string
  /**
   * 景点标签
   */
  tags: string[]
  /**
   * 评分
   */
  genericGrade: number
  /**
   * 几A级
   */
  star: number
  /**
   * 经度
   */
  longitude: string
  /**
   * 纬度
   */
  latitude: string
  [property: string]: any
}

export interface VoiceProductList {
  /**
   * 产品id
   */
  id: string
  /**
   * 产品价格(原价)
   */
  originPrice: number
  /**
   * 产品图片
   */
  picture: string
  /**
   * 产品价格
   */
  price: number
  /**
   * skuId
   */
  skuId: string
  /**
   * 子景点数
   */
  subScenicNum: number
  /**
   * 产品标签
   */
  tags: string[]
  /**
   * 类型名称，LECTURER,TICKET,VOICE
   */
  type: string
  /**
   * 浏览量
   */
  viewNum: number
  [property: string]: any
}

export enum productType {
  LECTURER = '人工精讲团',
  VOICE = '手机智能讲解',
}

export interface QueryBikecatTravelScenicCommodityDTO {
  /**
   * 类目Code
   */
  categoryCode?: null | string
  /**
   * 类目id
   */
  categoryId?: null | string
  /**
   * 产品id
   */
  id?: null | string
  /**
   * 产品名称
   */
  name?: null | string
  /**
   * 产品图片
   */
  picture?: null | string
  /**
   * 产品价格
   */
  price?: number | null
  /**
   * 产品标签
   */
  tags?: string[] | null
  [property: string]: any
}

export interface QueryCategoryDTO {
  /**
   * 业务编码
   */
  code?: null | string
  /**
   * id
   */
  id?: null | string
  /**
   * 类目名称
   */
  name?: null | string
  url?: null | string
  itemList?: QueryBikecatTravelScenicCommodityDTO[]
  [property: string]: any
}
