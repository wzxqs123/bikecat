/*
 * @Author: Czy
 * @Date: 2024-08-22 10:23:17
 * @FilePath: /bikecat/src/service/order/order.d.ts
 *
 */

import type { Review } from '../hotel/hotel.d'

export enum OrderTypeEnum {
  LECTURER = 'LECTURER', // 讲师订单
  BOT = 'BOT', // 智能讲解
  SCENIC_TICKET = 'SCENIC_TICKET', // 景点门票
  HOTEL = 'HOTEL', // 酒店
}

export interface IOrderDetail {
  /**
   * 智能讲解订单详情
   */
  botOrderDetail?: TravelOrderBotDetail
  /**
   * 联系人信息
   */
  contact?: SimpleTraveler
  /**
   * 讲师订单详情
   */
  lecturerOrderDetail?: TravelOrderLecturerDetail

  /**
   * 景点门票订单详情
   */
  scenicTicketDetail?: ScenicTicketDetailDTO
  /**
   * 订单类型
   */
  orderType?: OrderTypeEnum
  /**
   * 出行人信息列表
   */
  travelersList?: SimpleTraveler[]
  hotelOrderInfoOrderDetail?: TravelOrderHotelDTO
  activationCode?: string
  usesRemainingNum?: number
}

/**
 * 智能讲解订单详情
 *
 * TravelOrderBotDetail
 */
export interface TravelOrderBotDetail {
  /**
   * 购买数量
   */
  buyQuantity?: number
  /**
   * 取消时间
   */
  cancelTime?: string
  /**
   * 完成时间
   */
  completionTime?: string
  /**
   * 订单时间/创建时间
   */
  createTime?: string
  /**
   * 订单id
   */
  id?: string
  /**
   * 產品名稱
   */
  name?: string
  /**
   * 订单编号
   */
  orderCode?: string
  /**
   * 订单sku信息，团型+场次+讲师级别
   */
  orderInfoValues?: string
  /**
   * 原始总价, 单位元
   */
  originalTotalPrice?: string
  /**
   * 原始单价, 单位元
   */
  originalUnitPrice?: string
  /**
   * 支付时间
   */
  payTime?: string
  /**
   * 產品圖片
   */
  picture?: string
  /**
   * 商品名称
   */
  productName?: string
  /**
   * 适用的退款规则
   */
  refundRule?: RefundableRule
  /**
   * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * 预定方式 SELF自行预定门票 ENTRUST需要门票代订服务
   */
  reservationType?: ReservationType
  /**
   * 景点地址
   */
  scenicAddress?: string
  /**
   * 景点名称
   */
  scenicName?: string
  /**
   * skuId
   */
  skuId?: string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 总价, 单位元
   */
  totalPrice?: string
  /**
   * 旅行猫id
   */
  travelCatId?: string
  /**
   * 出行日期
   */
  travelDate?: string
  /**
   * 单价, 单位元
   */
  unitPrice?: string
}

/**
 * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
 */
export enum RefundStatus {
  Unrefund = 'UNREFUND',
  Applying = 'APPLYING',
  APPLY_SUCCESS = 'APPLY_SUCCESS',
  APPLY_FAIL = 'APPLY_FAIL',
  Refunding = 'REFUNDING',
  Refunded = 'REFUNDED',
  Refundfailed = 'REFUNDFAILED',
}
export enum RefundStatusName {
  UNREFUND = '未退款',
  APPLYING = '退款中',
  APPLY_SUCCESS = '同意退款',
  APPLY_FAIL = '退款失败',
  REFUNDING = '退款中',
  REFUNDED = '退款成功',
  REFUNDFAILED = '退款失败',
}

/**
 * 预定方式 SELF自行预定门票 ENTRUST需要门票代订服务
 */
export enum ReservationType {
  Entrust = 'ENTRUST',
  Self = 'SELF',
}

/**
 * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED 确认中CONFIRMING
 */
export enum Status {
  Cancel = 'CANCEL',
  Doing = 'DOING',
  Finished = 'FINISHED',
  Paying = 'PAYING',
  Confirming = 'CONFIRMING',
}

/**
 * 联系人信息
 *
 * SimpleTraveler
 */
export interface SimpleTraveler {
  /**
   * 证件号
   */
  certificateNumber?: string
  /**
   * 证件类型 身份证IDENTITY_CARD 中国护照CHINESE_PASSPORT 学生证STUDENT_CARD 军人证SOLDIERS_CARD
   */
  certificateType?: CertificateType
  /**
   * 姓名
   */
  fullName?: string
  /**
   * 身份 成人ADULT 儿童CHILD 老人OLD_PEOPLE
   */
  identity?: Identity
  /**
   * 手机号
   */
  phone?: string
}

/**
 * 证件类型 身份证IDENTITY_CARD 中国护照CHINESE_PASSPORT 学生证STUDENT_CARD 军人证SOLDIERS_CARD
 */
export enum CertificateType {
  ChinesePassport = 'CHINESE_PASSPORT',
  IdentityCard = 'IDENTITY_CARD',
  // SoldiersCard = 'SOLDIERS_CARD',
  StudentCard = 'STUDENT_CARD',
}

/**
 * 身份 成人ADULT 儿童CHILD 老人OLD_PEOPLE
 */
export enum Identity {
  Adult = 'ADULT',
  Child = 'CHILD',
  OldPeople = 'OLD_PEOPLE',
}

/**
 * 讲师订单详情
 *
 * TravelOrderLecturerDetail
 */
export interface TravelOrderLecturerDetail {
  /**
   * 购买数量
   */
  buyQuantity?: number
  /**
   * 取消时间
   */
  cancelTime?: string
  /**
   * 完成时间
   */
  completionTime?: string
  /**
   * 订单时间/创建时间
   */
  createTime?: string
  /**
   * 订单id
   */
  id?: string
  /**
   * 產品名稱
   */
  name?: string
  /**
   * 订单编号
   */
  orderCode?: string
  /**
   * 订单sku信息，团型+场次+讲师级别
   */
  orderInfoValues?: string
  /**
   * 原始总价, 单位元
   */
  originalTotalPrice?: string
  /**
   * 原始单价, 单位元
   */
  originalUnitPrice?: string
  /**
   * 支付时间
   */
  payTime?: string
  /**
   * 產品圖片
   */
  picture?: string
  /**
   * 商品名称
   */
  productName?: string
  /**
   * 适用的退款规则
   */
  refundRule?: RefundableRule
  /**
   * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * 预定方式 SELF自行预定门票 ENTRUST需要门票代订服务
   */
  reservationType?: ReservationType
  /**
   * 景点地址
   */
  scenicAddress?: string
  /**
   * 景点名称
   */
  scenicName?: string
  /**
   * skuId
   */
  skuId?: string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 总价, 单位元
   */
  totalPrice?: string
  /**
   * 旅行猫id
   */
  travelCatId?: string
  /**
   * 出行日期
   */
  travelDate?: string
  /**
   * 单价, 单位元
   */
  unitPrice?: string
}

/**
 * 联系人
 */
export interface ContactInfo {
  /**
   * 联系人名称
   */
  name: string
  /**
   * 联系人电话
   */
  phone: string
}

/**
 * 订单信息
 */
export interface OrderInfo {
  /**
   * 出行日期
   */
  checkInDate: string
  /**
   * 是否开启代订
   */
  isProxyBooking: boolean
  /**
   * 产品名称
   */
  name: string
  /**
   * 下单渠道
   */
  orderChannel: string
  /**
   * 订单id
   */
  orderId: string
  /**
   * 订单sku信息
   */
  orderInfoValues: string
  /**
   * 订单编号
   */
  orderNo: string
  /**
   * 订单状态
   */
  orderStatus: string
  /**
   * 订单时间
   */
  orderTime: string
  /**
   * 支付时间
   */
  payTime: string
  /**
   * 产品图片
   */
  picture: string
  /**
   * 产品价格
   */
  price: string
  /**
   * 数量
   */
  quantity: number
  /**
   * 退款原因
   */
  refundCause: string
  /**
   * 退款描述
   */
  refundDesc: string
  /**
   * 实际退款时间
   */
  refundEndTime: string
  /**
   * 退款金额
   */
  refundPrice: string
  /**
   * 适用的退款规则
   */
  refundRule: RefundRule
  /**
   * 退款发起时间
   */
  refundStartTime: string
  /**
   * 退款状态，退款失败REFUNDFAILED 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED
   */
  refundStatus: RefundStatus
  /**
   * 景点地址
   */
  scenicAddress: string
  /**
   * 景点名称
   */
  scenicName: string
  /**
   * 总价
   */
  totalPrice: string
  /**
   * 取消原因
   */
  cancelCause: string
  /**
   * 取消描述
   */
  cancelDesc: string
  /**
   * 取消时间
   */
  cancelTime: string
}

export interface TravelerList {
  /**
   * 身份证
   */
  certificateNumber: string
  certificateType: string
  /**
   * 姓名
   */
  fullName: string
  identity: string
  /**
   * 手机号
   */
  phone: string
  /**
   * 游客id
   */
  travelerId: string
}

/**
 * 适用的退款规则
 */
export interface RefundRule {
  /**
   * 退款比例, 整数百分比
   */
  refundPercentage: string
  /**
   * 退款金额, 单位元
   */
  refundPrice: string
  /**
   * 退款规则条件
   */
  refundRule: string
}

export interface IQaInfo {
  /**
   * 答
   */
  answer: string
  /**
   * id
   */
  id: string
  /**
   * 问
   */
  question: string
}

export interface IOrderList {
  /**
   * 产品名称
   */
  name: string
  /**
   * 订单id
   */
  orderId: string
  /**
   * 订单sku信息，团型+场次+讲师级别
   */
  orderInfoValues: string
  /**
   * 订单状态
   */
  orderStatus: string
  /**
   * 订单时间
   */
  orderTime: string
  /**
   * 产品图片
   */
  picture: string
  /**
   * 产品价格
   */
  price: number
  /**
   * 数量
   */
  quantity: number
  orderType: OrderTypeEnum
}

export enum EOrderStatus {
  CANCEL = '已取消',
  DOING = '待出行',
  FINISHED = '已完成',
  PAYING = '待付款',
  CONFIRMING = '确认中',
}
export interface OrderRefundParams {
  orderId: string
  cancelReasonType: string
  cancelReasonContent: string
}
export interface RefundPriceRes {
  orderId: string
  trustPrice: number
  refundRule: string
  refundPercentage: string
}

export interface CreateOrderAndPayRes {
  appId: string
  dataPackage: string
  nonceStr: string
  orderId: string
  paySign: string
  signType: string
  timeStamp: string
  isProxyBooking: boolean
}

export interface OrderContactInfoRes {
  /**
   * 联系人信息
   */
  contact: SimpleTraveler
  /**
   * 出行人信息列表
   */
  travelersList: SimpleTraveler[]
}

export interface BookingInfo {
  contact: ContactInfo
  travelersList: TravelerList[]
  checkInDate: string
  productName: string
  sessionTime: string
}

export interface TravelCatDiscountParams {
  pageNum?: number
  pageSize?: number
  /**
   * 状态 生效中EFFECTIVE、已使用USED、已失效EXPIRE
   */
  status?: string
}

/**
 * 状态 生效中EFFECTIVE、已使用USED、已失效EXPIRE
 */
export enum DiscountStatus {
  Effective = '生效中',
  Expire = '已使用',
  Used = '已失效',
}
export interface TravelCatDiscountDTO {
  /**
   * 描述
   */
  description?: string
  /**
   * 折扣规则
   */
  discountRule?: DiscountRule
  /**
   * 有效期规则
   */
  expirationRule?: ExpirationRule
  /**
   * 实际有效期结束时间
   */
  expirationTime?: string
  /**
   * 主键
   */
  id?: string
  /**
   * 折扣券名称
   */
  name?: string
  /**
   * 规则说明
   */
  rulesExplanation?: string
  /**
   * 实际有效期开始时间
   */
  startingTime?: string
  /**
   * 状态 生效中EFFECTIVE、已使用USED、已失效EXPIRE
   */
  status?: string
  /**
   * 旅行猫id
   */
  travelCatId?: string
  /**
   * 用户id
   */
  userId?: string
}

/**
 * 折扣规则
 *
 * DiscountRule
 */
export interface DiscountRule {
  /**
   * 折扣值
   */
  discountValue?: number
  /**
   * 折扣类型
   */
  type?: Type
}

/**
 * 有效期规则
 *
 * ExpirationRule
 */
export interface ExpirationRule {
  /**
   * 固定结束时间
   */
  endTime?: string
  /**
   * 固定开始时间
   */
  startTime?: string
  /**
   * 时间类型
   */
  timeType?: TimeType
  /**
   * 时间数值
   */
  timeValue?: number
}

/**
 * 时间类型
 */
export enum TimeType {
  Day = 'DAY',
  Month = 'MONTH',
  Year = 'YEAR',
}

/**
 * 折扣类型
 */
export enum Type {
  Discount = 'DISCOUNT',
  Fixed = 'FIXED',
  FullFixed = 'FULL_FIXED',
}

export interface CreateVoiceOrderParams {
  /**
   * 购买数量
   */
  buyQuantity: number
  /**
   * 智能讲解skuId
   */
  skuId: string
  /**
   * 折扣券主键
   */
  travelCatDiscountId?: string
}

export interface PayingTravelOrderDTO {
  /**
   * 小程序 appId
   */
  appId?: string
  /**
   * 订单详情扩展字符串
   */
  dataPackage?: string
  /**
   * 是否开启代订
   */
  isProxyBooking?: boolean
  /**
   * 随机字符串
   */
  nonceStr?: string
  /**
   * 订单编码
   */
  orderCode?: string
  /**
   * 订单id
   */
  orderId?: string
  /**
   * 签名
   */
  paySign?: string
  /**
   * 签名方式
   */
  signType?: string
  /**
   * 时间戳
   */
  timeStamp?: string
}
export interface ConfirmItemList {
  img: string
  no: string
}
/**
 * 景点门票订单详情
 *
 * ScenicTicketDetailDTO
 */
export interface ScenicTicketDetailDTO {
  confirmItemList?: ConfirmItemList[]
  /**
   * 购买数量
   */
  buyQuantity?: number | null
  /**
   * 取消原因
   */
  cancelCause?: null | string
  /**
   * 取消描述
   */
  cancelDesc?: null | string
  /**
   * 取消时间
   */
  cancelTime?: null | string
  /**
   * 完成时间
   */
  completionTime?: null | string
  /**
   * 订单时间/创建时间
   */
  createTime?: null | string
  /**
   * 订单id
   */
  id?: null | string
  /**
   * 產品名稱
   */
  name?: null | string
  /**
   * 入园时间
   */
  openInfo?: null
  /**
   * 订单编号
   */
  orderCode?: null | string
  /**
   * 订单类型
   */
  orderType?: OrderType
  /**
   * 原始总价, 单位元
   */
  originalTotalPrice?: null | string
  /**
   * 原始单价, 单位元
   */
  originalUnitPrice?: null | string
  /**
   * 支付时间
   */
  payTime?: null | string
  /**
   * 產品圖片
   */
  picture?: null | string
  /**
   * 商品名称
   */
  productName?: null | string
  /**
   * 退款原因
   */
  refundCause?: null | string
  /**
   * 退款描述
   */
  refundDesc?: null | string
  /**
   * 实际退款时间
   */
  refundEndTime?: null | string
  /**
   * 微信支付退款号
   */
  refundId?: null | string
  /**
   * 退款金额, 单位元
   */
  refundPrice?: Money
  /**
   * 适用的退款规则
   */
  refundRule?: RefundableRule
  /**
   * 退款发起时间
   */
  refundStartTime?: null | string
  /**
   * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * 预定方式 SELF自行预定门票 ENTRUST需要门票代订服务
   */
  reservationType?: ReservationType
  /**
   * 景点地址
   */
  scenicAddress?: null | string
  /**
   * 景点名称
   */
  scenicName?: null | string
  /**
   * skuId
   */
  skuId?: null | string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 总价, 单位元
   */
  totalPrice?: null | string
  /**
   * 微信支付系统生成的订单号
   */
  transactionId?: null | string
  /**
   * 旅行猫id
   */
  travelCatId?: null | string
  /**
   * 出行日期
   */
  travelDate?: null | string
  /**
   * 单价, 单位元
   */
  unitPrice?: null | string
  commodityId?: string
}
/**
 * 退款金额, 单位元
 *
 * Money
 */
export interface Money {
  value?: number | null
}

/**
 * com.hixtrip.bikecat.system.client.travelorder.dto.TravelOrderDTO
 *
 * TravelOrderDTO
 */
export interface TravelOrderDTO {
  /**
   * 智能讲解订单
   */
  botOrder?: TravelOrderBotBizInfoDTOreq
  hotelOrderInfoOrder?: HotelOrderInfo
  /**
   * 讲师订单
   */
  lecturerOrder?: TravelOrderLecturerBizInfoDTOreq
  /**
   * 订单类型
   */
  orderType?: OrderType
  /**
   * 景点门票订单
   */
  scenicTicketOrder?: TravelOrderScenicTicketBizInfoDTOreq
}

/**
 * 智能讲解订单
 *
 * TravelOrderBotBizInfoDTOreq
 */
export interface TravelOrderBotBizInfoDTOreq {
  /**
   * 购买数量
   */
  buyQuantity?: number
  /**
   * 订单时间/创建时间
   */
  createTime?: string
  /**
   * 订单id
   */
  id?: string
  /**
   * 產品名稱
   */
  name?: string
  /**
   * 订单sku信息，团型+场次+讲师级别
   */
  orderInfoValues?: string
  /**
   * 產品圖片
   */
  picture?: string
  /**
   * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * skuId
   */
  skuId?: string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 总价, 单位元
   */
  totalPrice?: string
}

/**
 * HotelOrderInfo
 */
export interface HotelOrderInfo {
  address?: string
  /**
   * 预定入住日期
   */
  arrivalDate?: string
  /**
   * 预定离店日期
   */
  departureDate?: string
  description?: string
  hotelCode?: string
  hotelId?: string
  hotelImageUrl?: string
  hotelName?: string
  nightlyRates?: NightlyRate[]
  numberOfRooms?: number
  roomId?: string
  roomName?: string
}

/**
 * com.hixtrip.bikecat.system.common.primitive.HotelOrderBizInfo.NightlyRate
 *
 * NightlyRate
 */
export interface NightlyRate {
  /**
   * 日期
   */
  date?: string
  /**
   * 每日价
   */
  price?: number
}

/**
 * 讲师订单
 *
 * TravelOrderLecturerBizInfoDTOreq
 */
export interface TravelOrderLecturerBizInfoDTOreq {
  /**
   * 购买数量
   */
  buyQuantity?: number
  /**
   * 订单时间/创建时间
   */
  createTime?: string
  /**
   * 订单id
   */
  id?: string
  /**
   * 產品名稱
   */
  name?: string
  /**
   * 订单sku信息，团型+场次+讲师级别
   */
  orderInfoValues?: string
  /**
   * 產品圖片
   */
  picture?: string
  /**
   * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * skuId
   */
  skuId?: string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 总价, 单位元
   */
  totalPrice?: string
}

/**
 * 订单类型
 */
export enum OrderType {
  Bot = 'BOT',
  Hotel = 'HOTEL',
  Lecturer = 'LECTURER',
  ScenicTicket = 'SCENIC_TICKET',
}

/**
 * 景点门票订单
 *
 * TravelOrderScenicTicketBizInfoDTOreq
 */
export interface TravelOrderScenicTicketBizInfoDTOreq {
  /**
   * 购买数量
   */
  buyQuantity?: number
  /**
   * 订单时间/创建时间
   */
  createTime?: string
  /**
   * 订单id
   */
  id?: string
  /**
   * 產品名稱
   */
  name?: string
  /**
   * 產品圖片
   */
  picture?: string
  /**
   * 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * skuId
   */
  skuId?: string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 总价, 单位元
   */
  totalPrice?: string
  /**
   * 出行日期
   */
  travelDate?: string
}

/**
 * OrderPayDTO
 */
export interface OrderPayDTO {
  /**
   * 小程序 appId
   */
  appId?: null | string
  /**
   * 订单详情扩展字符串
   */
  dataPackage?: null | string
  /**
   * 是否开启代订
   */
  isProxyBooking?: boolean | null
  /**
   * 随机字符串
   */
  nonceStr?: null | string
  /**
   * 订单编码
   */
  orderCode?: null | string
  /**
   * 订单id
   */
  orderId?: null | string
  /**
   * 签名
   */
  paySign?: null | string
  /**
   * 签名方式
   */
  signType?: null | string
  /**
   * 时间戳
   */
  timeStamp?: null | string
}
/**
 * QueryMyOrderPageDTO
 */
export interface QueryMyOrderPageDTO {
  /**
   * 房间数
   */
  numrooms: number
  /**
   * 预订时间
   */
  bookTime?: null | string
  /**
   * 取消截止日期
   */
  cancelCutoffDate?: null | string
  /**
   * 入住日期
   */
  checkIn?: null | string
  /**
   * 离店日期
   */
  checkOut?: null | string
  /**
   * 确认单
   */
  confirmation?: string
  /**
   * 确认号
   */
  confirmIds?: string[] | null
  /**
   * 担保金 元
   */
  earnestMoney?: number | null
  /**
   * 入住人信息
   */
  guestList?: any[] | null
  hotelId?: null | string
  /**
   * 酒店会员号
   */
  hotelMembershipNo?: null | string
  hotelName?: null | string
  /**
   * 订单id
   */
  orderId?: null | string
  /**
   * 订单状态
   */
  orderStatus?: string
  /**
   * 支付过期时间
   */
  payExpireTime?: null | string
  /**
   * 支付时间
   */
  payTime?: null | string
  /**
   * 支付方式
   */
  payType?: string
  /**
   * 联系电话
   */
  phone?: null | string
  /**
   * 预付金额 元
   */
  prePayPrice?: number | null
  /**
   * 实付金额 元
   */
  realPayPrice?: number | null
  /**
   * 房型图片
   */
  roomImage?: null | string
  /**
   * 房型名
   */
  roomName?: null | string
  /**
   * rp名
   */
  rpName?: null | string
  /**
   * 总价
   */
  totalPrice?: number | null
  [property: string]: any
}

export enum OrderStatusName {
  BOOKING = '待入住',
  CANCEL = '已取消',
  CHECK_IN = '入住中',
  CHECK_OUT = '已完成',
  CONFIRMING = '确认中',
  WAIT_PAY = '待支付',
}
export enum PayTypeName {
  CREDITCARD_PAY = '信用卡担保',
  FIRST_NIGHT_PAY = '微信首晚担保',
  PRE_PAY = '预付',
}
/**
 * TravelOrderHotelDTO
 */
/**
 * TravelOrderHotelDTO
 */
export interface TravelOrderHotelDTO {
  /**
   * 酒店地址
   */
  address?: string
  /**
   * 预定入住日期
   */
  arrivalDate?: string
  /**
   * 床型
   */
  bedType?: string
  /**
   * 取消原因
   */
  cancelCause?: string
  /**
   * 取消描述
   */
  cancelDesc?: string
  /**
   * 取消状态时的描述文字
   */
  cancelDescText?: string
  /**
   * 取消规则
   */
  cancelPolicy?: PrepayCancelResult
  /**
   * 取消时间
   */
  cancelTime?: string
  /**
   * 城市id  cityId
   */
  city?: string
  /**
   * 城市名称
   */
  cityName?: string
  /**
   * 完成时间
   */
  completionTime?: string
  createTime?: string
  /**
   * 预定离店日期
   */
  departureDate?: string
  /**
   * 房型描述
   */
  description?: string
  /**
   * 酒店id
   */
  hotelId?: string
  /**
   * 酒店图片
   */
  hotelImageUrl?: string
  /**
   * 酒店名称
   */
  hotelName?: string
  /**
   * 是否是钟点房
   */
  hourRoom?: boolean
  /**
   * 钟点房入住信息
   */
  hourRoomDetail?: HourRoomDetail
  /**
   * 主键
   */
  id?: string
  lat?: string
  /**
   * 酒店列表的评价对象
   */
  listReview?: Review
  lng?: string
  /**
   * 每日价
   */
  nightlyRates?: HixNightlyRates[]
  /**
   * 当前订单是否可申请退款
   */
  nowIsCancel?: boolean
  /**
   * 房间数量
   */
  numberOfRooms?: number
  /**
   * 订单编号
   */
  orderCode?: string
  /**
   * 订单类型
   */
  orderType?: OrderType
  /**
   * 支付时间
   */
  payTime?: string
  /**
   * 酒店手机号
   */
  phone?: string
  /**
   * 平台
   */
  platform?: string
  /**
   * 价格体系
   */
  priceSystem?: string
  /**
   * rpId
   */
  ratePlanId?: string
  /**
   * rp名
   */
  ratePlanName?: string
  /**
   * 退款原因
   */
  refundCause?: string
  /**
   * 退款描述
   */
  refundDesc?: string
  /**
   * 实际退款时间
   */
  refundEndTime?: string
  /**
   * 微信支付退款号
   */
  refundId?: string
  /**
   * 退款金额, 单位元
   */
  refundPrice?: Money
  /**
   * 适用的退款规则
   */
  refundRule?: RefundableRule
  /**
   * 退款发起时间
   */
  refundStartTime?: string
  /**
   * 字典bikecat_order_refund_status 退款状态 未退款UNREFUND 退款中REFUNDING 已退款REFUNDED 退款失败REFUNDFAILED
   */
  refundStatus?: RefundStatus
  /**
   * 评价对象
   */
  review?: Review
  /**
   * 房型面积
   */
  roomArea?: string
  /**
   * 房型id
   */
  roomId?: string
  /**
   * 房型名称
   */
  roomName?: string
  /**
   * 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED
   */
  status?: Status
  /**
   * 任务状态 字典bikecat_task_business_status
   */
  taskStatus?: TaskStatus
  /**
   * 总佣金( 单间 )
   */
  totalCommissionPrice?: number
  totalPrice?: number
  /**
   * 微信支付系统生成的订单号
   */
  transactionId?: string
  /**
   * 用户id
   */
  userId?: string
  [property: string]: any
}

/**
 * 取消规则
 *
 * prepayCancelRule
 */
export interface prepayCancelRule {
  /**
   * 取消规则
   */
  cancelDescription?: null | string
  /**
   * 取消规则标签
   */
  cancelTag?: null | string
  /**
   * 旧值： 1免费取消；2收费取消，3限时取消，4不可取消
新值： 0不可取消，1限时免费，2付费取消，3免费取消
   */
  cancelType?: number | null
  /**
   * 取消规则明细
   */
  ladderParseList?: LadderParse[] | null
  /**
   * 是否使用阶梯担保规则
   */
  ladderVouch?: boolean | null
}

/**
 * com.hixtrip.bikecat.system.common.enums.elong.vo.LadderParse
 *
 * LadderParse
 */
export interface LadderParse {
  /**
   * 扣费值（国际现付的是原币，预付对客的是人民币，预付对酒店的是原币）
   */
  amount?: number | null
  /**
   * 扣费值（人民币）
   */
  amountRmb?: number | null
  /**
   * 开始时间
   */
  beginTime?: number | null
  /**
   * 扣费类型
   * 0:不扣费；1:金额；2：比例；3：首晚房费；
   */
  cutType?: number | null
  /**
   * 扣费值（原始币种）
   */
  cutValue?: number | null
  /**
   * 结束时间
   */
  endTime?: number | null
  /**
   * 汇率
   */
  exchangeRate?: number | null
  /**
   * 短文案
   */
  shortDesc?: null | string
}
/**
 * 任务状态 字典bikecat_task_business_status
 */
export enum TaskStatus {
  Booking = 'BOOKING',
  Cancel = 'CANCEL',
  CheckIn = 'CHECK_IN',
  Complete = 'COMPLETE',
  Pending = 'PENDING',
}

export interface MessageDto {
  /**
   * 取消通知
   */
  cancelMessage?: CancelMessage
  /**
   * 担保金退回通知
   */
  earnestMessage?: any
  /**
   * 房费退改通知
   */
  roomPriceChangeMessage?: any
  message?: string
  orderId?: string
  title?: string
}

/**
 * 取消通知
 *
 * CancelMessage
 */
export interface CancelMessage {
  /**
   * 消息
   */
  message?: null | string
  /**
   * 订单id
   */
  orderId?: null | string
  /**
   * 预定时间(订单创建时间)
   */
  reservationTime?: null | string
  /**
   * 标题
   */
  title?: null | string
  orderType?: OrderType
}

/**
 * ScenicCommodityTicketAttrDTO
 */
export interface ScenicCommodityTicketAttrDTO {
  /**
   * 费用说明
   */
  expenseDescriptionInfo?: SimpleNotice[] | null
  /**
   * 无忧退
   */
  freeRefundInfo?: SimpleNotice[] | null
  /**
   * 有条件退
   */
  limitedRefundInfo?: RefundableRule[] | null
  /**
   * 有损退
   */
  lossyRefundInfo?: SimpleNotice[] | null
  /**
   * 不可退
   */
  nonRefundInfo?: SimpleNotice[] | null
  /**
   * 其他说明
   */
  otherDescriptionInfo?: SimpleNotice[] | null
  /**
   * 预定说明
   */
  reservationDescriptionInfo?: SimpleNotice[] | null
  /**
   * 使用说明
   */
  useDescriptionInfo?: SimpleNotice[] | null
}

/**
 *
 * com.hixtrip.bikecat.system.client.commodity.dto.ScenicCommodityTicketAttrDTO.SimpleNotice
 *
 * SimpleNotice
 */
export interface SimpleNotice {
  desc?: string[] | null
  tag?: null | string
}

/**
 * RefundableRule
 */
export interface RefundableRule {
  /**
   * 退款比例, 整数百分比
   */
  refundPercentage?: number | null
  /**
   * 退款金额, 单位元
   */
  refundPrice?: number | null
  /**
   * 退款规则条件
   */
  refundRule?: null | string
}
/**
 * TravelHotelOrderCheckDTOReq
 */
export interface TravelHotelOrderCheckDTOReq {
  /**
   * 预定入住日期
   */
  arrivalDate: string
  /**
   * 预定离店日期
   */
  departureDate: string
  /**
   * 所选rp
   */
  hixRatePlan: HixRatePlan
  /**
   * 酒店id
   */
  hotelId: string
}

/**
 * 罚金类型
 */
export enum PenaltyType {
  FirstNight = 'FIRST_NIGHT',
  Fixed = 'FIXED',
  Full = 'FULL',
  None = 'NONE',
  Percentage = 'PERCENTAGE',
}

/**
 * 取消类型
 */
export enum CancelRuleType {
  Cancellable = 'CANCELLABLE',
  NoCancel = 'NO_CANCEL',
  Partial = 'PARTIAL',
}

/**
 * SingleResponseTravelOrderCheckDTO
 */
export interface SingleResponseTravelOrderCheckDTO {
  code?: number
  data?: TravelOrderCheckDTO
  errorCode?: string
  errorMsg?: string
  msg?: string
  [property: string]: any
}

/**
 * TravelOrderCheckDTO
 */
export interface TravelOrderCheckDTO {
  /**
   * 是否可预订
   */
  available?: boolean
  /**
   * 变动后的价格信息
   */
  hixRatePlan?: HixRatePlan
  [property: string]: any
}

/**
 * HourRoom
 *
 * HourRoomDetail
 */
export interface HourRoomDetail {
  earliestLiveTime?: string
  latestLiveTime?: string
  stayTime?: string
  [property: string]: any
}

/**
 * 预付取消规则
 *
 * PrepayCancelResult
 */
export interface PrepayCancelResult {
  /**
   * 取消规则标签
   */
  cancelTag?: string
  /**
   * 取消类型 1：免费取消；2：收费取消，3：限时取消，4：不可取消
   */
  cancelType?: number
  hotelCancellation?: HotelCancellation
  /**
   * 短文案
   */
  shortDesc?: string[]
  [property: string]: any
}

/**
 * TravelOrderHistoryDTO
 */
export interface TravelOrderHistoryDTO {
  itemList?: HistoryItem[]
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.client.travelorder.dto.TravelOrderHistoryDTO.HistoryItem
 *
 * HistoryItem
 */
export interface HistoryItem {
  content?: string
  recordTime?: string
  [property: string]: any
}

/**
 * HotelRoomDetailDTO
 */
export interface HotelRoomDetailDTO {
  /**
   * 酒店静态信息
   */
  hotelDTO?: ELongHotelDetailDTO
  /**
   * 房型静态信息, 不会包含rp及状态
   */
  roomDto?: Room
  [property: string]: any
}

/**
 * 酒店静态信息
 *
 * ELongHotelDetailDTO
 */
export interface ELongHotelDetailDTO {
  address?: string
  /**
   * 预定须知设施列表
   */
  bookingNoticeFacilities?: Facility[]
  /**
   * 预订规则
   */
  bookingRules?: BookingRule[]
  /**
   * 酒店品牌id
   */
  brandId?: string
  /**
   * 酒店品牌
   */
  brandName?: string
  /**
   * 酒店品牌（英文）
   */
  brandNameEn?: string
  /**
   * 商业区
   */
  businessZone?: string
  /**
   * 商业区名称
   */
  businessZoneName?: string
  /**
   * 商业区名称（英文）
   */
  businessZoneNameEn?: string
  /**
   * 平台星级
   */
  category?: string
  /**
   * 入住方式
   */
  checkinPolicies?: CheckInPolicy[]
  /**
   * 到店时间
   */
  checkInTime?: string
  /**
   * 离店时间
   */
  checkOutTime?: string
  /**
   * 儿童政策
   * 儿童及加床政策请参考您所选择的客房政策，若超过房型限定人数，可能需要收取额外费用。提出的任何请求均需要获得酒店的确认，所有服务详情以酒店告知为准。
   */
  childPolicy?: ChildPolicy
  /**
   * 城市id  adCode
   */
  city?: string
  /**
   * 城市名称
   */
  cityName?: string
  /**
   * 押金政策
   */
  depositPolicy?: DepositPolicy
  /**
   * 酒店简介描述
   */
  description?: string
  /**
   * 距离（米）
   */
  distance?: number
  /**
   * 促销规则
   */
  drrRules?: string[]
  /**
   * 电子邮件
   */
  email?: string
  /**
   * 成立日期
   */
  establishmentDate?: string
  /**
   * 酒店设施关键字
   */
  facilities?: string
  /**
   * 新V2设施
   */
  facilityV2?: FacilityType[]
  /**
   * 特色介绍
   */
  features?: string
  /**
   * 前台服务时间描述
   * (非原始信息, 处理后)
   */
  frontDeskServiceDesc?: string
  /**
   * 设施服务
   */
  generalAmenities?: string
  /**
   * 一般设施列表
   */
  generalFacilities?: Facility[]
  /**
   * 集团id
   */
  groupId?: string
  /**
   * 酒店集团
   */
  groupName?: string
  /**
   * 酒店集团（英文）
   */
  groupNameEn?: string
  /**
   * 临时歇业
   */
  hotelCloseTimes?: HotelCloseTime[]
  /**
   * hotel.id
   */
  hotelId?: string
  /**
   * 酒店名称
   */
  hotelName?: string
  /**
   * 酒店政策
   */
  hotelPolicy?: string
  /**
   * 酒店标签
   */
  hotelTags?: number[]
  /**
   * 酒店图片
   */
  images?: ELongHotelImage[]
  /**
   * 酒店介绍
   */
  introEditor?: string
  /**
   * 纬度
   */
  latitude?: string
  /**
   * 经度
   */
  longitude?: string
  /**
   * 酒店模糊价
   */
  lowRate?: number
  /**
   * 新预定政策
   */
  notices?: Notice[]
  /**
   * 停车信息列表
   */
  parkInfos?: ParkInfos[]
  /**
   * 宠物政策
   */
  petPolicy?: string
  /**
   * 酒店电话
   */
  phone?: string
  /**
   * 娱乐设施列表
   */
  recreationFacilities?: Facility[]
  /**
   * 装修日期
   */
  renovationDate?: string
  /**
   * 评价
   */
  review?: Review
  /**
   * 房间总数
   */
  roomTotalAmount?: number
  /**
   * 服务设施列表
   */
  serviceFacilities?: Facility[]
  /**
   * 酒店星级
   */
  starRate?: string
  /**
   * 住宿规定
   */
  stayPolicy?: StayPolicy
  /**
   * 酒店图片
   */
  thumbNailUrl?: string
  /**
   * 交通状况
   */
  traffic?: string
  /**
   * 增值服务
   */
  valueAdds?: ValueAdd[]
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.enums.elong.vo.GeneralFacilities
 *
 * Facility
 */
export interface Facility {
  facilityId?: number
  facilityName?: string
  facilityNameEn?: string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.enums.elong.vo.BookingRule
 *
 * BookingRule
 */
export interface BookingRule {
  /**
   * 规则id
   */
  bookingRuleId?: number
  /**
   * 日期类型
   */
  dateType?: DateType
  /**
   * 描述
   */
  description?: string
  /**
   * 结束日期
   */
  endDate?: string
  /**
   * 每天结束时间
   */
  endHour?: string
  /**
   * 关联的销售房型Id
   */
  roomTypeIds?: string
  /**
   * 开始日期
   */
  startDate?: string
  /**
   * 每天开始时间
   */
  startHour?: string
  /**
   * 规则类型
   */
  typeCode?: TypeCode
  [property: string]: any
}

/**
 * 日期类型
 */
export enum DateType {
  BookDay = 'BookDay',
  CheckInDay = 'CheckInDay',
  StayDay = 'StayDay',
}

/**
 * 规则类型
 */
export enum TypeCode {
  ForeignerNeedEnName = 'ForeignerNeedEnName',
  NeedNationality = 'NeedNationality',
  NeedPhoneNo = 'NeedPhoneNo',
  NoneRule = 'NoneRule',
  PerRoomPerName = 'PerRoomPerName',
  RejectCheckinTime = 'RejectCheckinTime',
}

/**
 * CheckInPolicy
 */
export interface CheckInPolicy {
  /**
   * 入住地址
   */
  checkInAddress?: string
  /**
   * 入住地址英文
   */
  checkInAddressEn?: string
  /**
   * 入住方式描述
   */
  checkInNote?: string
  /**
   * 入住方式描述英文
   */
  checkInNoteEn?: string
  /**
   * 入住方式
   * <ul>
   * <li>frontdesk – 请到前台领取钥匙/门卡</li>
   * <li>reception – 住宿方会有专人等候迎接</li>
   * <li>password – 住宿方会提供进门密码</li>
   * <li>keybox – 钥匙放在隐蔽处，入住前提供说明</li>
   * <li>keyhide – 钥匙存在保管箱，入住前提供说明</li>
   * <li>instruction – 住宿方会在你入住前提供详细说明</li>
   * <li>contactus – 本酒店/民宿务必提前联系，确认入住事宜，否则可能影响入住</li>
   * <li>other – 其他</li>
   * </ul>
   */
  checkInWay?: string
  [property: string]: any
}

/**
 * 儿童政策
 * 儿童及加床政策请参考您所选择的客房政策，若超过房型限定人数，可能需要收取额外费用。提出的任何请求均需要获得酒店的确认，所有服务详情以酒店告知为准。
 *
 * ChildPolicy
 */
export interface ChildPolicy {
  /**
   * 允许携带儿童的年龄限制；>0 表示仅允许 X 岁以上儿童，<=0 表示不限制
   */
  allowChildrenToStaLimitOfChildAge?: string
  /**
   * 是否允许携带儿童入住：可能的值：true, false, unknown；true时解析ChildPolicy节点的其他信息
   */
  allowChildrenToStayV2?: string
  /**
   * 儿童是否可使用现有床位：可能的值：true, false, unknown；true时解析ExistingBed查看具体政策
   */
  allowUseExistingBedV2?: string
  /**
   * 儿童早餐政策
   */
  childBreakfast?: ChildBreakfast
  /**
   * 使用现有床铺政策
   */
  existingBed?: ExistingBed
  /**
   * 是否能加床：-1 未知，0 不能，1 能；1时解析ExtraBedPolicy查看具体政策
   */
  extraBedLimit?: string
  /**
   * 加床政策列表
   */
  extraBedPolicy?: ExtraBedPolicy[]
  /**
   * 是否能加婴儿床：-1 未知，0 不能，1 能；1时解析ExtraBedPolicy查看具体政策
   */
  extraCribLimit?: string
  [property: string]: any
}

/**
 * 儿童早餐政策
 *
 * ChildBreakfast
 */
export interface ChildBreakfast {
  /**
   * 儿童早餐详细信息
   */
  childBreakfastDetails?: ChildBreakfastDetail[]
  /**
   * 货币类型
   */
  currenry?: string
  /**
   * 范围类型：Age-年龄；Height-身高(单位cm)
   */
  rangeType?: string
  /**
   * 是否有单独儿童早餐：T 有；F 无 T时解析ChildBreakfast节点的其他信息
   */
  setSeparately?: string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.ChildPolicy.ChildBreakfastDetail
 *
 * ChildBreakfastDetail
 */
export interface ChildBreakfastDetail {
  /**
   * 金额；0 免费，-1 未知（详询酒店）
   */
  amount?: number
  /**
   * 范围起始
   */
  rangeFrom?: string
  /**
   * 范围截止；-1 表示无上限
   */
  rangeTo?: string
  [property: string]: any
}

/**
 * 使用现有床铺政策
 *
 * ExistingBed
 */
export interface ExistingBed {
  /**
   * 收费标准列表
   */
  fees?: Fee[]
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.ChildPolicy.Fee
 *
 * Fee
 */
export interface Fee {
  /**
   * 收费金额列表 该节点为空时表示价格未知
   */
  amount?: AmountItem[]
  /**
   * 收费频率：Daily-每晚；PerStay-每次入住
   */
  chargeFrequency?: string
  /**
   * 收费单位：PerPerson-每人
   */
  chargeUnit?: string
  /**
   * 适用儿童范围
   */
  rangeLimit?: RangeLimit[]
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.ChildPolicy.AmountItem
 *
 * AmountItem
 */
export interface AmountItem {
  /**
   * 金额；0 为免费
   */
  amount?: number
  /**
   * 币种
   */
  currency?: string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.ChildPolicy.RangeLimit
 *
 * RangeLimit
 */
export interface RangeLimit {
  /**
   * 范围截止
   */
  end?: string
  /**
   * 范围起始
   */
  start?: string
  /**
   * 类型：Age：年龄；Height：身高
   */
  type?: string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.ChildPolicy.ExtraBedPolicy
 *
 * ExtraBedPolicy
 */
export interface ExtraBedPolicy {
  /**
   * 加床类型：1-加床，2-加婴儿床
   */
  bedType?: string
  /**
   * 收费频率：1-每晚，2-每次入住
   */
  chargeFrequency?: string
  /**
   * 收费类型：1-明确价格，2-占房费比
   */
  chargeType?: string
  /**
   * 加床费用币种
   */
  currency?: string
  /**
   * 收费金额或比例
   */
  fee?: number
  /**
   * 年龄范围左
   */
  rangeFrom?: string
  /**
   * 年龄范围右
   */
  rangeTo?: string
  [property: string]: any
}

/**
 * 押金政策
 *
 * DepositPolicy
 */
export interface DepositPolicy {
  /**
   * 收取金额
   */
  amount?: number
  /**
   * 押金币种 默认RMB
   */
  currency?: string
  /**
   * 是否收取押金 1:是, 0:否, null:未知
   */
  depositSwitch?: number
  /**
   * 收取频次 1:固定金额，2:每间，3:每晚
   */
  frequency?: number
  /**
   * 押金支付方式 1:现金，2:信用卡，3:借记卡，4:第三方平台
   */
  payType?: number[]
  /**
   * 押金退还时间 0:当日退还，1:一周内退还，2:两周内退还
   */
  refundTime?: number
  /**
   * 押金退还方式 0:不原路退还，1:原路退还
   */
  refundType?: number[]
  [property: string]: any
}

/**
 * FacilityType
 */
export interface FacilityType {
  /**
   * 设施信息
   */
  facilityInfoList?: FacilityInfo[]
  /**
   * 设施分类Id
   */
  facilityTypeId?: number
  /**
   * 设施分类名称
   */
  facilityTypeName?: string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.FacilityType.FacilityInfo
 *
 * FacilityInfo
 */
export interface FacilityInfo {
  /**
   * 设施年龄限制信息
   */
  ageLimitInfo?: AgeLimitInfo
  /**
   * 设施营业时间
   */
  businessHourInfos?: BusinessHourInfo[]
  /**
   * 设施Id
   */
  facilityId?: number
  /**
   * 设施名称
   */
  facilityName?: string
  /**
   * 设施收费信息
   */
  feeInfo?: FeeInfo
  /**
   * 设施预约信息
   */
  reservationInfo?: ReservationInfo
  [property: string]: any
}

/**
 * 设施年龄限制信息
 *
 * AgeLimitInfo
 */
export interface AgeLimitInfo {
  /**
   * 设施使用最大年龄
   */
  maxAge?: number
  /**
   * 设施使用最小年龄
   */
  minAge?: string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.FacilityType.BusinessHourInfo
 *
 * BusinessHourInfo
 */
export interface BusinessHourInfo {
  /**
   * 设施营业时间结束时间 HH:mm
   */
  endTime?: string
  /**
   * 设施营业时间周描述 - 无效字段
   * (处理得到)
   */
  invalidWeeklyIndexDescList?: string[]
  /**
   * 设施营业时间类型：OpenDay-开放时间；CloseDay-关闭时间
   */
  openDayType?: string
  /**
   * 设施营业时间开始时间 HH:mm
   */
  startTime?: string
  /**
   * 设施营业时间描述 - 有效字段
   * (处理得到)
   */
  validWeeklyIndexDescList?: string[]
  /**
   * 设施营业时间周有效，从周一到周日（如 1110110 表示周四、周日无效）
   */
  weeklyIndex?: string
  [property: string]: any
}

/**
 * 设施收费信息
 *
 * FeeInfo
 */
export interface FeeInfo {
  /**
   * 设施费用类型
   * Paid：收费；Free：免费；None：未知
   */
  feeChargeType?: string
  /**
   * 设施费用明细
   */
  feeDetail?: FeeDetail[]
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.FacilityType.FeeDetail
 *
 * FeeDetail
 */
export interface FeeDetail {
  /**
   * 设施费用金额
   */
  amount?: number
  /**
   * 设施费用币种
   */
  currency?: string
  /**
   * 设施费用类型
   * <ul>
   * <li>Time      – 按次计费</li>
   * <li>Minute    – 按分钟</li>
   * <li>Quarter   – 按 15 分钟</li>
   * <li>HalfHour  – 按半小时</li>
   * <li>Hour      – 按小时</li>
   * <li>Day       – 按天</li>
   * <li>Week      – 按周</li>
   * <li>Person    – 按人</li>
   * <li>Bed       – 按床</li>
   * <li>Car       – 按车</li>
   * <li>Bottle    – 按瓶</li>
   * </ul>
   */
  feeTimeType?: string
  [property: string]: any
}

/**
 * 设施预约信息
 *
 * ReservationInfo
 */
export interface ReservationInfo {
  /**
   * 设施预约限制：T-需要预约；F-无需预约
   */
  reserve?: string
  /**
   * 提前预约时间
   */
  time?: string
  /**
   * 提前预约时间单位：Dia-天；Hora-小时；Minuto-分钟
   */
  timeUnit?: string
  [property: string]: any
}

/**
 * HotelCloseTime
 */
export interface HotelCloseTime {
  /**
   * 结束时间
   */
  endDay?: string
  /**
   * 原因
   * 1=政府要求关停；2=短期装修/停业；
   * 3=季节性关停；4=酒店停水停电；
   * 5=酒店设施设备维修；6=不可抗力
   */
  reason?: string
  /**
   * 原因描述
   */
  reasonName?: string
  /**
   * 开始时间
   */
  startDay?: string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.enums.elong.vo.ELongHotelImage
 *
 * ELongHotelImage
 *
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.ELongHotelImage
 */
export interface ELongHotelImage {
  /**
   * 是否是酒店封面，字符串类型，为 "true" 时表示Location中都是该酒店封面图片，为空或为"false"表示非酒店封面图片
   */
  isCoverImage?: boolean
  /**
   * 是否为房型封面，字符串类型，为 "true" 时表示Location中都是RoomId对应房型的封面图片，为空或为"false"表示非房型封面图片
   */
  isRoomCoverImage?: boolean
  /**
   * 图片地址，参照Location节点
   */
  locations?: Location[]
  /**
   * 房型编号
   */
  roomId?: string
  /**
   * 1 - 餐厅 (Restaurant)
   * 2 - 休闲 (Recreation Facilities)
   * 3 - 会议室 (Meeting/Conference)
   * 5 - 外观 (Exterior)
   * 6 - 大堂/接待台   (Lobby/ Reception)
   * 8 - 客房 (Guest Room)
   * 10 - 其他 (Other Facilities)
   * 11 - 公共区域 (Public Area)
   * 12 - 周边景点 (Nearby Attractions)
   */
  type?: string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.enums.elong.ELongHotelImage.Location
 *
 * Location
 */
export interface Location {
  /**
   * 1：jpg图片，固定长边350，固定长边350缩放图片(用于详情页图片展示)
   * 7：png图片，固定长边640放缩图片
   * 8：1080x800规格的图片
   * 9：1140x640规格的图片
   * 10：800x600规格的图片
   * 11：960x640规格的图片
   * 12：375x200规格的图片
   */
  sizeType?: number
  /**
   * 图片地址
   */
  url?: string
  /**
   * 是否有水印，默认为有水印图片
   */
  waterMark?: boolean
  [property: string]: any
}

/**
 * Notice
 */
export interface Notice {
  /**
   * 分类
   */
  category?: string
  /**
   * 结束日期
   */
  end?: string
  /**
   * 开始日期
   */
  start?: string
  /**
   * 中文文本
   */
  text?: string
  textEn?: string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.enums.elong.vo.ParkInfos
 *
 * ParkInfos
 */
export interface ParkInfos {
  desc?: string[]
  title?: string
  type?: string
  [property: string]: any
}

/**
 * 住宿规定
 *
 * StayPolicy
 */
export interface StayPolicy {
  /**
   * 是否允许派对
   */
  partyAllowed?: string
  /**
   * 是否允许拍照
   */
  photoAllowed?: string
  /**
   * 安静时间
   */
  quietTime?: string[]
  [property: string]: any
}

/**
 * 增值服务
 *
 * ValueAdd
 */
export interface ValueAdd {
  /**
   * 包含的份数
   */
  amount?: number
  /**
   * 货币代码  RMB 人民币
   */
  currencyCode?: string
  /**
   * 描述
   */
  description?: string
  /**
   * 结束日期
   */
  endDate?: string
  /**
   * 单加单价默认选项
   * Money-金额，Percent-比例
   */
  extOption?: string
  /**
   * 单加单价
   */
  extPrice?: number
  /**
   * 是否单加
   */
  isExtAdd?: boolean
  /**
   * 是否包含在房费中
   */
  isInclude?: boolean
  /**
   * 单价
   */
  price?: number
  /**
   * 单价默认选项
   * Money-金额，Percent-比例，None-无效
   */
  priceOption?: string
  /**
   * 开始日期
   */
  startDate?: string
  /**
   * 01-早餐
   * 02-午餐
   * 03-晚餐
   * 04-宽带上网
   * 05-服务费
   * 06-政府税
   * 99-特殊早餐，有效日期内生效，优先级高于01早餐
   * 当99特殊早餐和01早餐同时存在时，需要根据特殊早餐的有效日期判断哪种早餐生效，即在特殊早餐有效日期内99特殊早餐生效，有效日期外01早餐生效。
   */
  typeCode?: string
  /**
   * 周有效设置
   */
  weekSet?: string
  [property: string]: any
}

/**
 * 房型静态信息, 不会包含rp及状态
 *
 * Room
 */
export interface Room {
  /**
   * 加床描述
   */
  addBed?: string
  /**
   * 面积，V1.14新增，入参Options传入2时返回
   */
  area?: string
  /**
   * 床型描述，入参Options传入2时返回
   */
  bedDesc?: string
  /**
   * 床型，详见附录的床型列表，入参Options传入2时返回
   */
  bedType?: string
  /**
   * 上网情况，0-无，1-免费宽带，2-收费宽带，3-免费WIFI，4-收费WIFI，入参Options传入2时返回
   */
  broadnet?: string
  /**
   * 可容纳人数，V1.17新增，床位房购买的为床位，与此处的入住人数无关
   */
  capacity?: string
  /**
   * 儿童政策
   * 儿童及加床政策请参考您所选择的客房政策，若超过房型限定人数，可能需要收取额外费用。提出的任何请求均需要获得酒店的确认，所有服务详情以酒店告知为准。
   */
  childPolicy?: ChildPolicy
  /**
   * 房间备注，V1.04新增，入参Options传入2时返回
   */
  comments?: string
  /**
   * 房间描述
   */
  description?: string
  /**
   * 新V2设施节点
   * V2设施节点相较Facilities节点拓展了设施的分类、是否收费、使用限制等其他信息。
   */
  facilityV2?: FacilityType[]
  /**
   * 楼层，入参Options传入2时返回
   */
  floor?: string
  /**
   * 是否钟点房
   */
  hourlyRoom?: boolean
  /**
   * 房间图片列表
   */
  imageList?: ELongHotelImage[]
  /**
   * 图片地址，有水印图片，入参Options传入2时返回多种规格图片
   */
  imageUrl?: string
  /**
   * 最大佣金, 额外字段
   */
  maxCommission?: number
  /**
   * 最低价格对应的rp
   */
  minHixRatePlan?: HixRatePlan
  name?: string
  ratePlans?: HixRatePlan[]
  /**
   * 新床型信息
   */
  roomBed?: RoomBed
  roomId?: string
  /**
   * 房型标签
   */
  roomTags?: string[]
  /**
   * 户型
   * 几室几厅几卫
   */
  roomTypeSummary?: string
  /**
   * 户型类型, 民宿特有
   * bed:床位
   * true:独立单间
   * false:整套
   */
  sharing?: string
  /**
   * 补充字段 库存状态
   * false--库存不足
   * true--可销售
   */
  status?: boolean
  /**
   * 窗户类型描述，窗户类型的名称
   */
  windowType?: string
  /**
   * 窗户类型ID
   */
  windowTypeId?: number
  [property: string]: any
}

/**
 * 最低价格对应的rp
 *
 * HixRatePlan
 *
 * com.hixtrip.bikecat.system.common.enums.elong.vo.RatePlan
 */
export interface HixRatePlan {
  /**
   * 平均原价
   * 嗨行: 询价结果-优惠前平均价
   * 享梦游: 询价结果-优惠后平均价
   */
  averageBasePrice?: number
  /**
   * 平均展示价
   * 嗨行: 询价结果-优惠后平均价
   * 享梦游: 重新计算后的平均价
   */
  averageShowPrice: number
  /**
   * 早餐数量
   */
  breakfastCount?: number
  /**
   * 询价账号
   */
  inquiryAccount?: string
  /**
   * 立即确认
   */
  instantConfirmation?: boolean
  /**
   * 多日期下最少库存, 额外字段
   */
  inv?: number
  /**
   * 多日期下最大佣金
   */
  maxCommission?: number
  /**
   * 每天价格数组
   */
  nightlyRates: HixNightlyRates[]
  /**
   * 询价相关原始信息
   */
  otherDetail?: OtherDetail
  /**
   * 平台
   */
  platform: string
  /**
   * 平台酒店id
   */
  platformHotelId: string
  /**
   * 预付取消规则
   */
  prepayCancelRule?: PrepayCancelRule
  /**
   * 价格体系
   */
  priceSystem: string
  /**
   * rpId - 标准rpCode
   */
  ratePlanId: string
  /**
   * 销售房型编号
   */
  roomTypeId: string
  /**
   * 销售房型编号
   */
  roomTypeName?: string
  /**
   * rpName
   * 即 每日价格里的 platformRpName-平台rp名称(只有钟点房有)
   */
  rpName?: string
  /**
   * selectedId
   */
  selectedId: string
  /**
   * 销售状态
   * false--不可销售（可能是产品无效、部分日期缺少价格）  补充: 库存不足时也是false
   * true--可销售
   */
  status?: boolean
  /**
   * 总的原价
   * 嗨行: 询价结果-优惠前总价
   * 享梦游: 询价结果-优惠后总价
   */
  totalBasePrice: number
  /**
   * 总佣金 (单间多夜), 额外字段
   */
  totalCommission?: number
  /**
   * 总的结算价
   * 享梦游才有
   */
  totalSettlementPrice?: number
  /**
   * 总的展示价
   * 嗨行: 询价结果-优惠后总价
   * 享梦游: 重新计算后的总价
   */
  totalShowPrice: number
  [property: string]: any
}

/**
 * 每天价格
 *
 * HixNightlyRates
 */
export interface HixNightlyRates {
  /**
   * 原始价
   * 嗨行: 询价的优惠前价格
   * 享梦游: 询价的优惠后价格
   */
  basePrice?: number
  /**
   * 可入住时间范围
   */
  checkTimeDetail?: DwhHourRule
  /**
   * 佣金
   */
  commission?: number
  /**
   * 当天日期
   */
  date: string
  /**
   * 库存
   */
  inv?: number
  /**
   * 询价相关原始信息
   */
  otherDetail?: OtherDetail
  /**
   * 优惠信息列表
   */
  promotions?: Promotion[]
  showPrice: number
  [property: string]: any
}

/**
 * 可入住时间范围
 *
 * DwhHourRule
 */
export interface DwhHourRule {
  earliestLiveTime?: string
  latestLiveTime?: string
  stayTime?: string
  [property: string]: any
}

/**
 * 询价相关原始信息
 *
 * OtherDetail
 */
export interface OtherDetail {
  /**
   * 询价的原价
   */
  baseRate?: number
  /**
   * 早餐数量 (页面及状态判断用的是rp上的早餐数量，这里只有特殊场景用)
   */
  breakfastCount?: number
  /**
   * 询价的成本价格字段
   */
  costPrice?: number
  /**
   * 平台酒店id
   */
  platformHotelId?: string
  /**
   * 平台房型id
   */
  platformRoomTypeId?: string
  /**
   * 平台rpId
   */
  platformRpId?: string
  /**
   * 平台rp名称(只有钟点房有)
   */
  platformRpName?: string
  /**
   * 询价的价格字段
   */
  price?: number
  /**
   * 询价的销售价字段 - bikecat系统加价前的价格  (原 platformPrice 字段)
   */
  salePrice?: number
  [property: string]: any
}

/**
 * Promotion
 */
export interface Promotion {
  /**
   * 优惠券名称
   */
  promotionTypeName?: string
  [property: string]: any
}

/**
 * 预付取消规则
 *
 * PrepayCancelRule
 */
export interface PrepayCancelRule {
  /**
   * 取消规则标签
   */
  cancelTag?: string
  /**
   * 0不可取消，1限时免费，2付费取消，3免费取消
   */
  cancelType?: number
  hotelCancellation?: HotelCancellation
  /**
   * 短文案
   */
  shortDesc?: string[]
  /**
   * 短文案
   */
  shortDesc2?: ShortDesc[]
  [property: string]: any
}

/**
 * HotelCancellation
 */
export interface HotelCancellation {
  cancelRules?: Rule[]
  noShowRules?: Rule[]
  [property: string]: any
}

/**
 * com.hixtrip.common.dp.hotel.cancel.Rule
 *
 * Rule
 */
export interface Rule {
  /**
   * 取消时间点
   */
  cancelBefore?: string
  penalty?: Penalty
  /**
   * 取消类型
   */
  type?: CancelRuleType
  [property: string]: any
}

/**
 * Penalty
 */
export interface Penalty {
  /**
   * 罚金金额, 若是百分比，金额则为0-1之间的小数
   */
  amount?: number
  /**
   * 罚金类型
   */
  type?: PenaltyType
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.PrepayCancelRule.ShortDesc
 *
 * ShortDesc
 */
export interface ShortDesc {
  desc?: string
  highlight?: boolean
  time?: string
  [property: string]: any
}

/**
 * 新床型信息
 *
 * RoomBed
 */
export interface RoomBed {
  /**
   * 床型信息
   */
  roomBedInfo?: RoomBedInfo[]
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.RoomBed.RoomBedInfo
 *
 * RoomBedInfo
 */
export interface RoomBedInfo {
  /**
   * 客厅床信息
   */
  livingRoomBeds?: RoomBedDetail[]
  /**
   * 卧室床信息
   */
  roomDetailBeds?: RoomBedDetail[]
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.RoomBed.RoomBedDetail
 *
 * RoomBedDetail
 */
export interface RoomBedDetail {
  /**
   * 或分组
   */
  bedGroups?: BedGroup[]
  /**
   * 房间号
   */
  roomIndex?: number
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.RoomBed.BedGroup
 *
 * BedGroup
 */
export interface BedGroup {
  /**
   * 床型信息
   */
  bedInfos?: BedInfo[]
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.primitive.hotel.elong.RoomBed.BedInfo
 *
 * BedInfo
 */
export interface BedInfo {
  /**
   * 床的数量
   */
  bedCount?: null
  /**
   * 床的名称
   */
  bedName?: null
  /**
   * 床型id
   */
  bedTypeId?: null
  /**
   * 床宽，单位：m
   */
  bedWidth?: null
  /**
   * 备注
   */
  remark?: null
  [property: string]: any
}

/**
 * GlobalOrderNotificationDTO
 */
export interface GlobalOrderNotificationDTO {
  /**
   * 取消通知
   */
  cancelMessageList?: OrderCancelMessage[]
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.client.notice.dto.GlobalOrderNotificationDTO.CancelMessage
 *
 * OrderCancelMessage
 */
export interface OrderCancelMessage {
  arrivalDate?: string
  departureDate?: string
  hotelImageUrl?: string
  hotelName?: string
  hourlyRoom?: boolean
  numberOfNights?: number
  numberOfRooms?: number
  /**
   * 订单id
   */
  orderId?: string
  /**
   * 订单类型
   */
  orderType?: OrderType
  /**
   * 预定时间(订单创建时间)
   */
  reservationTime?: string
  showRoomName?: string
  stayTime?: string
  /**
   * 标题
   */
  title?: string
  [property: string]: any
}
