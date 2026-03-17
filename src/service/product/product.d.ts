export interface ProductInfoReq {
  /**
   * 产品id
   */
  id: string
  [property: string]: any
}

export interface ProductInfoRes {
  /**
   * 产品信息
   */
  productInfo: ProductInfo
  [property: string]: any
}

/**
 * 产品信息
 */
export interface ProductInfo {
  /**
   * 业务编码
   */
  categoryCode: string
  /**
   * 产品分类id
   */
  categoryId: string
  /**
   * 父级产品分类id
   */
  parentCategoryId: string
  /**
   * 产品id
   */
  scenicId: string
  /**
   * id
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

export interface ActivatedProductDTO {
  /**
   * 产品id
   */
  id?: string
  /**
   * 剩余时间（单位秒）
   */
  leftTime?: number
  /**
   * 商品名称
   */
  name?: string
  /**
   * 订单id
   */
  orderId?: string
  /**
   * 产品价格(原价)
   */
  originPrice?: number
  /**
   * 产品图片
   */
  picture?: string
  /**
   * 产品价格
   */
  price?: number
  /**
   * skuId
   */
  skuId?: string
  /**
   * 子景点数
   */
  subScenicNum?: number
  /**
   * 产品标签
   */
  tags?: string[]
  /**
   * 总秒数
   */
  totalSeconds?: number
  /**
   * 旅行猫id
   */
  travelCatId?: string
  /**
   * 商品类型
   */
  type?: Type
  /**
   * 用户id
   */
  userId?: string
  /**
   * 浏览量
   */
  viewNum?: number
  [property: string]: any
}

/**
 * 商品类型
 */
export enum Type {
  Lecturer = 'LECTURER',
  Ticket = 'TICKET',
  Voice = 'VOICE',
}
