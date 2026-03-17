/*
 * @Author: Czy
 * @Date: 2024-10-22 14:20:04
 * @FilePath: /bikecat/src/service/hotel/hotel.d.ts
 *
 */
/**
 * ELongHotelModelDTOReq
 */
export interface ELongHotelModelDTOReq {
  /**
   * 入住日期，格式：yyyy-MM-dd，大于等于昨天
   */
  arrivalDate: string
  /**
   * 城市编码，可以从GEO数据静态文件中获取，不可为空
   */
  cityId: string
  /**
   * 离店日期，格式：yyyy-MM-dd，至少晚于到店时间1天，不多于30天
   */
  departureDate: string
  pageNum?: number
  pageSize?: number
  /**
   * 位置查询
   */
  position?: Position
  /**
   * 查询关键词，全文检索，可以是酒店名、位置或品牌等
   */
  queryText?: string
  /**
   * 查询类型，可选值：Intelligent（默认）、HotelName、LocationName
   */
  queryType?: string
  /**
   * 酒店星级
   */
  starRate?: string
  sort?: string
  filterList?: FilterList[]
  filterHotelIdList?: string[]
  [property: string]: any
}

/**
 * 位置查询
 *
 * Position
 */
export interface Position {
  /**
   * 经纬度，百度坐标系
   */
  latitude?: number
  longitude?: number
  /**
   * 半径，单位：米,最大20000m
   */
  radius?: number
  [property: string]: any
}
export interface FilterList {
  /**
   * 通过hotel.filter接口获取到的最小子节点的typeId
   */
  filterId: string
  /**
   * 通过hotel.filter接口获取到的最小子节点的Id
   */
  filterType: string
  filterName?: string
  [property: string]: any
}
/**
 * com.hixtrip.bikecat.system.client.elonghotel.dto.ELongHotelDTO
 *
 * ELongHotelDTO
 */
export interface ELongHotelDTO {
  /**
   * 酒店地址
   */
  address?: string
  /**
   * 促销前的日均价
   */
  averageBaseRate?: number
  /**
   * 日均价
   */
  averageRate?: number
  /**
   * 平台星级
   */
  category?: string
  /**
   * 城市id  adCode
   */
  city?: string
  /**
   * 城市名称
   */
  cityName?: string
  /**
   * 距离
   */
  distance?: number
  /**
   * 酒店设施关键字
   */
  facilities?: string
  /**
   * 设施服务
   */
  generalAmenities?: string
  /**
   * 酒店id
   */
  hotelId?: string
  /**
   * 酒店名称
   */
  hotelName?: string
  /**
   * 纬度
   */
  latitude?: string
  /**
   * 经度
   */
  longitude?: string
  /**
   * 最低价( 采集到的数据，非计算值 )
   */
  lowRate?: number
  /**
   * 每天价格数组
   */
  nightlyRates?: NightlyRates[]
  /**
   * 距离对应的参照物
   */
  poiName?: string
  /**
   * 评价
   */
  review?: Review
  /**
   * 酒店星级
   */
  starRate?: string
  /**
   * 酒店图片
   */
  thumbNailUrl?: string
  /**
   * 总价
   */
  totalRate?: number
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
  count?: number
  /**
   * 好评数
   */
  good?: number
  /**
   * 差评数
   */
  poor?: number
  /**
   * 评论分数
   */
  score?: string
  [property: string]: any
}

/**
 * 每天价格 (Legacy)
 *
 * NightlyRates
 */
// eslint-disable-next-line import/export
export interface NightlyRates {
  /**
   * 加床价  -1表示不能加床
   */
  addBed?: number
  /**
   * 结算价   仅用于结算价模式下的预付产品可用，非结算价模式下返回-1
   */
  cost?: number
  /**
   * 每日优惠
   */
  coupon?: number
  /**
   * 当天日期
   */
  localDate?: string
  /**
   * 会员价
   * 已经通过DRR的计算可以直接显示给客人。价格为-1表示不能销售。
   */
  member?: number
  /**
   * 库存状态
   */
  status?: boolean
  [property: string]: any
}

/**
 * ELongHotelDetailModelDTOReq
 */
export interface ELongHotelDetailModelDTOReq {
  /**
   * 入住日期，格式：yyyy-MM-dd
   */
  arrivalDate: string
  /**
   * 儿童年龄，仅用于国际及港澳台酒店
   */
  childAges?: number[]
  /**
   * 离店日期，格式：yyyy-MM-dd
   */
  departureDate: string
  /**
   * 酒店ID列表，最多10个，多个ID以逗号间隔
   */
  hotelIds: string
  /**
   * 预付发票模式，可选值：Elong, Hotel, NoSense
   */
  invoiceMode?: string
  /**
   * 最晚到店时间，格式：yyyy-MM-dd HH:mm:ss
   */
  latestArrivalTime?: string
  /**
   * 国籍，非中国大陆特有字段
   */
  nat?: string[]
  /**
   * 成人数，仅用于国际及港澳台酒店
   */
  numberOfAdults?: number
  /**
   * 房间数量，仅用于国际及港澳台酒店
   */
  numberOfRooms?: number
  /**
   * 其他条件，仅单酒店有效，可逗号分割
   */
  options?: string
  /**
   * 支付方式，默认为All，可选值：All, SelfPay, Prepay
   */
  paymentType?: PaymentType
  /**
   * 产品编码，默认请传0
   */
  ratePlanId?: number
  /**
   * 房型编号，当RatePlanId传值的时候不能为空
   */
  roomTypeId?: string
  /**
   * 是否保存Littlemajiaid，仅用于国际及港澳台酒店
   */
  saveMajiaId?: boolean
  [property: string]: any
}

/**
 * 支付方式，默认为All，可选值：All, SelfPay, Prepay
 */
export enum PaymentType {
  All = 'All',
  Prepay = 'Prepay',
  SelfPay = 'SelfPay',
}

/**
 * ELongHotelDetailModelDTO
 */
export interface ELongHotelDetailModelDTO {
  /**
   * 预订规则
   */
  bookingRules?: BookingRule[]
  /**
   * 到店时间
   */
  checkInTime?: string
  /**
   * 离店时间
   */
  checkOutTime?: string
  /**
   * 酒店简介描述
   */
  description?: string
  /**
   * 距离（米）
   */
  distance?: number
  /**
   * 酒店设施关键字
   */
  facilities?: string
  /**
   * 设施服务
   */
  generalAmenities?: string
  /**
   * hotel.id
   */
  hotelId?: string
  /**
   * 酒店名称
   */
  hotelName?: string
  /**
   * 酒店图片
   */
  images?: ELongHotelImage[]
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
   * 开业时间
   */
  openingTime?: string
  /**
   * 宠物政策
   */
  petPolicy?: string
  /**
   * 酒店电话
   */
  phone?: string
  /**
   * 房型列表
   */
  rooms?: Room[]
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
 * com.hixtrip.bikecat.system.common.enums.elong.vo.ELongHotelImage
 *
 * ELongHotelImage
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
 * 房型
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
   * 房间备注，V1.04新增，入参Options传入2时返回
   */
  comments?: string
  /**
   * 房间描述
   */
  description?: string
  /**
   * 楼层，入参Options传入2时返回
   */
  floor?: string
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
   * 多天总和最小价格
   */
  minMultiDayPrice?: number
  /**
   * 单天最低价
   */
  minSingleDayPrice?: number
  name?: string
  ratePlans?: HixRatePlan[]
  selectCheckTimeDetail?: HourRoomDetail
  roomId?: string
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
export interface MinRate {
  /**
   * 原始价，未经过DRR计算过的原始价格
   */
  basis?: number
  /**
   * 结算价
   */
  cost?: number
  /**
   * 币种
   */
  currencyCode?: string
  /**
   * 会员价
   */
  member?: number
  /**
   * 关联房型编号集合
   */
  roomIds?: RoomId[]
  /**
   * 最小价类型
   */
  type?: number
  [property: string]: any
}
export interface RoomId {
  goodsUniqIds?: string[]
  roomId?: string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.enums.elong.vo.RatePlan (Legacy)
 *
 * RatePlan
 */
export interface RatePlan {
  /**
   * 促销前的日均价
   */
  averageBaseRate?: number
  /**
   * 日均价
   */
  averageRate?: number
  /**
   * 产品可以展示销售的渠道
   * 逗号分隔的数字列表(如果仅出现3表示仅在手机端销售)：
   * 1---线上(普通的PC访问的Web)
   * 2---线下(呼叫中心、门店)
   * 3---手机(Mobile App、H5)
   */
  bookingChannels?: string
  /**
   * 对应的预定规则编号
   */
  bookingRuleIds?: string
  /**
   * 酒店签约类型
   * 1为直签，2为非直签，0为未知
   */
  cooperationType?: number
  /**
   * Coupon信息
   */
  coupon?: number
  currencyCode?: string
  /**
   * 房量限额  入住时间内不能超售的最小值。当大于0小于5时，表示目前仅剩的房量;0表示房量充足
   */
  currentAlloment?: number
  /**
   * 可售会员等级
   */
  customerLevel?: number[]
  /**
   * 宾客类型
   */
  customerType?: CustomerType
  /**
   * 促销规则
   */
  drrRules?: DrrRule[]
  /**
   * 可住开始时间
   */
  earliestToliveTime?: string
  /**
   * 尾房每天预订结束时间
   */
  endTime?: string
  /**
   * 新担保规则
   */
  guaranteeRuleExtends?: GuaranteeRuleExtend[]
  /**
   * 担保规则
   */
  guaranteeRules?: GuaranteeRule[]
  /**
   * 适用人群
   */
  guestType?: string
  /**
   * 其他适用人群内容
   */
  guestTypeExtendCh?: string
  /**
   * 供应商酒店编码
   */
  hotelCode?: string
  /**
   * 身份信息验证类型
   */
  identification?: number
  /**
   * 是否支持及时确认
   */
  instantConfirmation?: boolean
  /**
   * 预付发票模式
   * Elong-艺龙开发票、Hotel-酒店开发票
   * 不传该字段表示不限制发票类型
   * 前台自付产品都是酒店开发票，这里的过滤是针对预付产品。
   */
  invoiceMode?: string
  /**
   * 是否今日特价
   * IsLastMinuteSale   == true的时候再判断StartTime和EndTime
   */
  isLastMinuteSale?: boolean
  /**
   * 是否是今日特价(尾房)
   */
  isLimitTimeSale?: boolean
  /**
   * 是否为限价产品
   */
  isPriceLimitProduct?: boolean
  /**
   * 可住结束时间
   */
  latestToliveTime?: string
  /**
   * 最多提前预订小时数
   */
  maxAdvHours?: number
  /**
   * 最多预订间数
   */
  maxCheckinRooms?: number
  /**
   * 最大入住天数 365
   */
  maxDays?: number
  /**
   * 新餐食节点
   */
  meals?: Meal[]
  /**
   * 最少提前预订小时数
   */
  minAdvHours?: number
  /**
   * 最小预订数量  1
   */
  minAmount?: number
  /**
   * 最少入住天数 1
   */
  minDays?: number
  /**
   * 是否需要提供身份证号
   */
  needIdNo?: boolean
  /**
   * 每天价格数组
   */
  nightlyRates?: NightlyRates[]
  /**
   * 付款类型
   */
  paymentType?: PaymentType
  /**
   * 新预付规则
   */
  prepayRuleExtends?: PrepayRuleExtend[]
  /**
   * 对应的预付规则编号
   */
  prepayRuleIds?: string
  /**
   * 预付规则
   */
  prepayRules?: PrepayRule[]
  /**
   * 限价类型
   */
  priceLimitedType?: number
  /**
   * 产品特性类型
   */
  productTypes?: string
  /**
   * 产品ID
   */
  ratePlanId?: number
  /**
   * 产品名称
   */
  ratePlanName?: string
  /**
   * 销售房型编号
   */
  roomTypeId?: string
  /**
   * 关联的房型编码
   */
  roomTypeIds?: string
  /**
   * 分销渠道
   */
  sellChannels?: string
  /**
   * 产品提供服务的时间
   */
  serviceTimePolicyInfo?: ServiceTimePolicyInfo
  /**
   * 尾房每天预订开始时间
   */
  startTime?: string
  /**
   * 销售状态
   * false--不可销售（可能是产品无效、部分日期缺少价格）
   * true--可销售
   */
  status?: boolean
  /**
   * 可住时长
   */
  stayTime?: string
  /**
   * 是否支持专票
   */
  supportSpecialInvoice?: boolean
  /**
   * 限时抢规则
   */
  timeRushRuleList?: TimeRushRule[]
  /**
   * 总价
   */
  totalRate?: number
  /**
   * 对应的增值服务编号
   */
  valueAddIds?: string
  /**
   * 增值服务
   */
  valueAdds?: ValueAdd[]
  /**
   * 床型
   */
  xBedType?: string
  /**
   * 楼层
   */
  xFloor?: string
  /**
   * 朝向
   */
  xOrientation?: string
  /**
   * 可入住人数
   */
  xStayPeopleNum?: string
  /**
   * 可入住性别
   */
  xStaySex?: string
  /**
   * 自定义说明
   */
  xUserDefined?: string
  [property: string]: any
}

/**
 * 宾客类型
 */
export enum CustomerType {
  All = 'All',
  ChinaGuest = 'ChinaGuest',
  Chinese = 'Chinese',
  HongKong = 'HongKong',
  None = 'None',
  OtherForeign = 'OtherForeign',
}

/**
 * com.hixtrip.bikecat.system.common.enums.elong.vo.DrrRule
 *
 * DrrRule
 */
export interface DrrRule {
  /**
   * 按金额或按比例来优惠
   */
  cashScale?: CashScale
  /**
   * 连住几天
   */
  checkInNum?: number
  /**
   * 日期类型
   */
  dateType?: DateType
  /**
   * 提前几天
   */
  dayNum?: number
  /**
   * 按金额或比例优惠的数值
   */
  deductNum?: number
  /**
   * 描述
   */
  description?: string
  /**
   * 促销生效结束日期
   */
  endDate?: string
  /**
   * 每连住几晚
   */
  everyCheckInNum?: number
  /**
   * 价格类型
   */
  feeType?: FeeType
  /**
   * 最后几天
   */
  lastDayNum?: number
  /**
   * 关联的房型
   */
  roomTypeIds?: string
  /**
   * 促销生效开始日期
   */
  startDate?: string
  /**
   * 产品促销规则类型代码
   */
  typeCode?: DrrRuleTypeCode
  /**
   * 星期有效设置
   */
  weekSet?: string
  /**
   * 第几晚及以后优惠
   */
  whichDayNum?: number
  [property: string]: any
}

/**
 * 按金额或按比例来优惠
 *
 * 时间点后扣款类型
 *
 * 时间点前扣款类型
 */
export enum CashScale {
  FristNight = 'FristNight',
  Money = 'Money',
  Percent = 'Percent',
}

/**
 * 价格类型
 */
export enum FeeType {
  WeekdayFee = 'WeekdayFee',
  WeekendFee = 'WeekendFee',
}

/**
 * 产品促销规则类型代码
 */
export enum DrrRuleTypeCode {
  DRRBookAhead = 'DRRBookAhead',
  DRRCheckInWeekDay = 'DRRCheckInWeekDay',
  DRRStayLastNight = 'DRRStayLastNight',
  DRRStayPerLastNight = 'DRRStayPerLastNight',
  DRRStayPerRoomPerNight = 'DRRStayPerRoomPerNight',
  DRRStayTheNightAndAfter = 'DRRStayTheNightAndAfter',
  DRRStayWeekDay = 'DRRStayWeekDay',
}

/**
 * 新担保规则
 *
 * GuaranteeRuleExtend
 */
export interface GuaranteeRuleExtend {
  /**
   * 结束时间
   */
  endDate?: string
  /**
   * 超时担保时间
   */
  grtLatestCheckTime?: number
  /**
   * 担保类型
   */
  guaranteeType?: number
  /**
   * 取消费用类型
   */
  noshowPenalty?: number
  /**
   * 取消规则列表
   */
  penaltyRuleList?: PenaltyWindowType[]
  /**
   * 开始时间
   */
  startDate?: string
  /**
   * 规则类型
   */
  subId?: number
  /**
   * 周有效设置
   */
  weekSet?: string
  [property: string]: any
}

/**
 * 取消规则
 *
 * PenaltyWindowType
 */
export interface PenaltyWindowType {
  /**
   * 规则时间分割起始点 单位分钟，第一个点为1439280
   */
  deadline?: string
  /**
   * 扣款类型  0:百分比 1:晚数  2:首晚百分比
   */
  penaltyType?: number
  /**
   * 罚金  PenaltyType 为 0,2时，此值为两位小数。PenaltyType  为1是，此值使用时会取整，按整数处理。
   */
  penaltyValue?: number
  [property: string]: any
}

/**
 * 担保规则
 *
 * GuaranteeRule
 */
export interface GuaranteeRule {
  /**
   * 担保的房间数
   */
  amount?: number
  /**
   * 变更规则
   */
  changeRule?: GuaranteeRuleChangeRule
  /**
   * 日期类型
   */
  dateType?: DateType
  /**
   * 日期参数
   */
  day?: string
  /**
   * 描述
   */
  description?: string
  /**
   * 结束日期
   */
  endDate?: string
  /**
   * 到店担保结束时间
   */
  endTime?: string
  /**
   * 担保规则编号
   */
  guaranteeRuleId?: number
  /**
   * 担保类型
   */
  guaranteeType?: string
  /**
   * 小时参数
   */
  hour?: number
  /**
   * 是否房量担保
   */
  isAmountGuarantee?: boolean
  /**
   * 是否到店时间担保
   */
  isTimeGuarantee?: boolean
  /**
   * 到店担保的结束时间是否为第二天
   */
  isTomorrow?: boolean
  /**
   * 开始日期
   */
  startDate?: string
  /**
   * 到店担保开始时间
   */
  startTime?: string
  /**
   * 时间参数
   */
  time?: string
  /**
   * 周有效天数
   */
  weekSet?: string
  [property: string]: any
}

/**
 * 变更规则
 */
export enum GuaranteeRuleChangeRule {
  NeedCheckin24Hour = 'NeedCheckin24hour',
  NeedCheckinTime = 'NeedCheckinTime',
  NeedSomeDay = 'NeedSomeDay',
  NoChange = 'NoChange',
}

/**
 * com.hixtrip.bikecat.system.common.enums.elong.vo.Meal
 *
 * Meal
 */
export interface Meal {
  /**
   * 早餐描述
   */
  describeOfBreakfast?: string
  /**
   * 晚餐描述
   */
  describeOfDinner?: string
  /**
   * 午餐描述
   */
  describeOfLunch?: string
  /**
   * 餐食描述
   */
  description?: string
  /**
   * 结束日期
   */
  endDate?: string
  /**
   * 是否包含在房费中
   */
  isInclude?: boolean
  /**
   * 早餐份数
   */
  numberOfBreakfast?: number
  /**
   * 晚餐份数
   */
  numberOfDinner?: number
  /**
   * 午餐份数
   */
  numberOfLunch?: number
  /**
   * 可选餐食种类数量
   */
  numberOfOptionalMeal?: number
  /**
   * 餐食种类数量
   */
  numberOfTypeMeal?: number
  /**
   * 可选餐食类型
   */
  optionalMeals?: string
  /**
   * 开始日期
   */
  startDate?: string
  /**
   * 餐食类型
   */
  type?: string
  /**
   * 周有效设置
   */
  weekSet?: string
  [property: string]: any
}

/**
 * 新预付规则
 *
 * PrepayRuleExtend
 */
export interface PrepayRuleExtend {
  /**
   * 结束时间
   */
  endDate?: string
  /**
   * 取消费用类型
   */
  noshowPenalty?: number
  /**
   * 取消规则列表
   */
  penaltyRuleList?: PenaltyWindowType[]
  /**
   * 开始时间
   */
  startDate?: string
  /**
   * 规则类型
   */
  subId?: number
  /**
   * 周有效设置
   */
  weekSet?: string
  [property: string]: any
}

/**
 * 预付规则
 *
 * PrepayRule
 */
export interface PrepayRule {
  /**
   * 时间点后扣款类型
   */
  cashScaleFirstAfter?: CashScale
  /**
   * 时间点前扣款类型
   */
  cashScaleFirstBefore?: CashScale
  /**
   * 变更规则
   */
  changeRule?: PrepayRuleChangeRule
  /**
   * 具体取消时间日期部分
   */
  dateNum?: string
  /**
   * 日期类型
   */
  dateType?: DateType
  /**
   * 在变更时间点后是否扣费
   */
  deductFeesAfter?: number
  /**
   * 在变更时间点前是否扣费
   */
  deductFeesBefore?: number
  /**
   * 时间点后扣费的金额或比例
   */
  deductNumAfter?: number
  /**
   * 时间点前扣费的金额或比例
   */
  deductNumBefore?: number
  /**
   * 描述
   */
  description?: string
  /**
   * 结束日期
   */
  endDate?: string
  /**
   * 第一阶段提前的几小时
   */
  hour?: number
  /**
   * 第二阶段提前的几小时
   */
  hour2?: number
  /**
   * 规则编号
   */
  prepayRuleId?: number
  /**
   * 开始日期
   */
  startDate?: string
  /**
   * 具体取消时间小时部分
   */
  time?: string
  /**
   * 周有效设置
   */
  weekSet?: string
  [property: string]: any
}

/**
 * 变更规则
 */
export enum PrepayRuleChangeRule {
  PrepayNeedOneTime = 'PrepayNeedOneTime',
  PrepayNeedSomeDay = 'PrepayNeedSomeDay',
  PrepayNoChange = 'PrepayNoChange',
}

/**
 * 产品提供服务的时间
 *
 * ServiceTimePolicyInfo
 */
export interface ServiceTimePolicyInfo {
  /**
   * 服务结束日期
   */
  endDate?: string
  /**
   * 服务结束时间
   */
  endTime?: string
  /**
   * 服务开始日期
   */
  startDate?: string
  /**
   * 服务开始时间
   */
  startTime?: string
  /**
   * 服务周有效
   */
  weekEffective?: number[]
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.enums.elong.vo.TimeRushRule
 *
 * TimeRushRule
 */
export interface TimeRushRule {
  /**
   * 规则生效结束时间
   */
  bookingEndTime?: string
  /**
   * 规则生效开始时间
   */
  bookingStartTime?: string
  /**
   * 规则生效结束日期
   */
  endDate?: string
  /**
   * 限时抢结束时间
   */
  endTime?: string
  /**
   * 规则生效开始日期
   */
  startDate?: string
  /**
   * 限时抢开始时间
   */
  startTime?: string
  [property: string]: any
}

export interface UpdateTravelersRequest {
  /**
   * 订单id
   */
  orderId: null | string
  /**
   * 出行人信息列表
   */
  travelersList: TravelerReq[] | null
  [property: string]: any
}

export interface TravelerReq {
  /**
   * 证件号
   */
  certificateNumber: null | string
  /**
   * 证件类型 身份证IDENTITY_CARD 中国护照CHINESE_PASSPORT 学生证STUDENT_CARD 军人证SOLDIERS_CARD
   */
  certificateType: CertificateType
  /**
   * 姓名
   */
  fullName: null | string
  /**
   * 身份 成人ADULT 儿童CHILD 军人SOLDIER
   */
  identity: Identity
  /**
   * 手机号
   */
  phone: null | string
  [property: string]: any
}

/**
 * 证件类型 身份证IDENTITY_CARD 中国护照CHINESE_PASSPORT 学生证STUDENT_CARD 军人证SOLDIERS_CARD
 */
export enum CertificateType {
  ChinesePassport = 'CHINESE_PASSPORT',
  IdentityCard = 'IDENTITY_CARD',
  SoldiersCard = 'SOLDIERS_CARD',
  StudentCard = 'STUDENT_CARD',
}

/**
 * 身份 成人ADULT 儿童CHILD 军人SOLDIER
 */
export enum Identity {
  Adult = 'ADULT',
  Child = 'CHILD',
  OldPeople = 'OLD_PEOPLE',
}
export interface GetHotelDetailQuery {
  arrivalDate: string
  departureDate: string
  hotelIds: string
  roomTypeId: string
  ratePlanId: number
  paymentType: string
  invoiceMode: string
  latestArrivalTime: string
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

export interface HotelOrderCreateQuery {
  travelersList: Partial<TravelersList>[]
  forced: boolean
  traceId: string
  hotelOrderBizInfo: Partial<HotelOrderBizInfo>
}

export interface HotelOrderBizInfo {
  /**
   * 酒店地址
   */
  address?: string
  /**
   * 预定入住日期
   */
  arrivalDate: string
  /**
   * 床型
   */
  bedType?: string
  /**
   * 房间最大入住人数
   */
  capacity?: string
  /**
   * 到店时间
   */
  checkInTime?: string
  /**
   * 可离店时间
   */
  checkOutTime?: string
  /**
   * 城市id  cityId
   */
  city?: string
  /**
   * 城市名称
   */
  cityName?: string
  /**
   * 预定离店日期
   */
  departureDate: string
  /**
   * 所选rp
   */
  hixRatePlan: HixRatePlan
  /**
   * 酒店编号
   */
  hotelId: string
  /**
   * 酒店图片地址
   */
  hotelImageUrl: string
  /**
   * 酒店名称
   */
  hotelName: string
  lat?: string
  /**
   * 酒店列表的评价对象
   */
  listReview?: Review
  lng?: string
  /**
   * 房间数量
   */
  numberOfRooms: number
  /**
   * 酒店手机号
   */
  phone?: string
  /**
   * 评价对象
   */
  review?: Review
  /**
   * 房型面积
   */
  roomArea?: string
  /**
   * room描述
   */
  roomDescription?: string
  /**
   * 可入住时间范围
   */
  selectCheckTimeDetail?: DwhHourRule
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
 * 取消规则
 *
 * CancelPolicy
 */
export interface CancelPolicy {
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
  [property: string]: any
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
  [property: string]: any
}

export interface HotelOrderInfo {
  /**
   * 评价
   */
  review?: Review
  ratePlanName: string
  bedType?: string
  roomArea?: string
  roomDescription?: string
  hotelName: string
  hotelImageUrl: string
  address: string
  roomName: string
  description: string
  nightlyRates: Partial<NightlyRate>[]
  phone: string
  lat: string
  lng: string
}

export interface NightlyRate {
  price: number
  date: string
}

export interface TravelersList {
  fullName: string
  phone: string
  identity: string
  certificateType: string
  certificateNumber: string
}
export interface HotelOrderCreate {
  orderId: string
  oldOrderId: string
  traceId: string
  hixRatePlan: HixRatePlan
}
export interface PhotoWallList {
  count: number
  name: string
  type: string
  urls: string[]
}
export interface HotelImagesListDTO {
  id: string
  count: number
  name: string
  type: string
  url: string
}
export interface HotelFilterListQuery {
  cityId: string
  hotFilter?: boolean
  filterType?: string
}
/**
 * com.hixtrip.bikecat.system.client.elonghotel.dto.ELongHotelFilterDTO
 *
 * ELongHotelFilterDTO
 */
export interface ELongHotelFilterDTO {
  /**
   * 是否含有非热门子节点，表示本筛选项是否包含非热门的子节点
   */
  hasExceptHotSubNode?: boolean
  /**
   * 是否含有子节点，表示本筛选项是否还有子筛选项
   */
  hasSubNode?: boolean
  /**
   * 筛选项内部排序
   */
  hotFilterWeightInSide?: number
  /**
   * 筛选项外部排序，表示本条筛选项在筛选项中的位置，数值越大越靠前，可以忽略，一般要求分销商自行排序
   */
  hotFilterWeightOutSide?: number
  /**
   * 本筛选项的唯一标识
   */
  id?: string
  /**
   * 城市ID，只有一级筛选项列表中的节点才可能有值，表示筛选项所属城市ID，可用于hotel.list接口CityId参数
   */
  idCityV4?: string
  /**
   * 筛选项V4ID，当TypeId为4时有值，可用于hotel.list接口DistrictId入参
   */
  idV4?: string
  /**
   * 简介
   */
  introduce?: string
  /**
   * 筛选项中文名
   */
  nameCn?: string
  /**
   * 筛选项英文名称
   */
  nameEn?: string
  /**
   * 父类型中文名称
   */
  parentTypeName?: string
  /**
   * 选择模式，表示本筛选项所在的列表中是否支持多选
   */
  selectMode?: boolean
  /**
   * HasSubNode为true时有值，表示本筛选项包含的子筛选项列表，节点类型与本节点一样
   */
  subHotelFilterInfos?: ELongHotelFilterDTO[]
  /**
   * 筛选项类型
   */
  typeId?: string
  /**
   * 用户分布信息，描述本筛选项有多少用户选择，只有(TypeId=5)商圈有值
   */
  userDistribution?: string
  [property: string]: any
}
export interface SortItemDTO {
  id: string
  name: string
}
export enum ELongHotelSortEnum {
  /**
   * 智能排序
   */
  Default = '',
  /**
   * 星级降序
   */
  StarRankDesc = 'StarRankDesc',
  /**
   * 低价优先
   */
  RateAsc = 'RateAsc',
  /**
   * 高价优先
   */
  RateDesc = 'RateDesc',
}
export enum ELongHotelSortEnumName {
  /**
   * 智能排序
   */
  Default = '智能排序',
  /**
   * 星级降序
   */
  StarRankDesc = '星级降序',
  /**
   * 低价优先
   */
  RateAsc = '低价优先',
  /**
   * 高价优先
   */
  RateDesc = '高价优先',
}

export enum StartEnumName {
  /**
   * 智能排序
   */
  Default = '5A',
  /**
   * 星级降序
   */
  StarRankDesc = '4A',
  /**
   * 低价优先
   */
  RateAsc = '星级景区',
}

export interface FilterNavList {
  title: string
  key: string
  isOpen: boolean
  colorIsChange: boolean
}
export interface SearchObj {
  hotRecommendSelectIds: SearchObjItem[]
  lodgingSelectIds: SearchObjItem[]
  facilitySelectIds: SearchObjItem[]
  topicSelectIds: SearchObjItem[]
  commentsSelectIds: SearchObjItem[]
}
export interface SearchObjItem {
  typeId: string
  id: string
}

/**
 * PlatformDTO
 */
export interface PlatformDTO {
  /**
   * 平台编码
   */
  bizCode?: null | string
  channelList?: PlatformChannel[] | null
  commonList?: PlatformChannel[] | null
  createTime?: null | string
  /**
   * 主键ID
   */
  id?: null | string
  /**
   * 图片
   */
  logo?: null | string
  /**
   * 联系电话
   */
  phone?: null | string
  /**
   * 平台名称
   */
  platformName?: null | string
  /**
   * 平台类型(GROUP,OTHER,OTA)
   */
  platformType?: null | string
  /**
   * 备注
   */
  remark?: null | string
  /**
   * 经营类型
   */
  saleType?: null | string
  /**
   * 排序
   */
  sort?: number | null
  /**
   * 状态(ENABLE,DISABLE)
   */
  state?: null | string
  updateTime?: null | string
  /**
   * 平台网站
   */
  url?: null | string
  [property: string]: any
}

/**
 * com.hixtrip.collect.system.client.api.platform.dto.PlatformDTO.PlatformChannel
 *
 * PlatformChannel
 */
export interface PlatformChannel {
  bizCode?: null | string
  name?: null | string
  [property: string]: any
}

/**
 * com.hixtrip.bikecat.system.common.enums.elong.vo.RatePlan
 *
 * HixRatePlan
 */
export interface HixRatePlan {
  /**
   * 询价结果 - 优惠前每日均价
   */
  averageBaseRate?: number
  /**
   * 询价结果 - 优惠后每日均价
   */
  averageRate: number
  /**
   * 取消时间
   */
  cancelTime?: string
  /**
   * 取消类型
   */
  cancelType?: number
  /**
   * 询价的成本价格字段
   */
  costPrice?: number
  /**
   * 询价的价格字段
   */
  price?: number
  /**
   * 询价的销售价字段 - bikecat系统加价前的价格  (原 platformPrice 字段)
   */
  salePrice: number
  /**
   * 询价结果 - 优惠前总价
   */
  totalBaseRate?: number
  [property: string]: any
}

/**
 * 每天价格
 *
 * HixNightlyRates
 */
export interface HixNightlyRates {
  /**
   * 佣金
   */
  commission?: number
  /**
   * 当天日期
   */
  date: string
  /**
   * HourRoom
   */
  hourRoomDetail?: HourRoomDetail
  /**
   * 库存
   */
  inv?: number
  /**
   * 原始价
   * 嗨行: 询价的优惠前价格
   * 享梦游: 计算结算价前价格( 值等于询价的优惠后价格 )
   */
  originalPrice?: number
  /**
   * 询价相关原始信息
   */
  otherDetail: OtherDetail
  /**
   * 优惠信息列表
   */
  promotions?: Promotion[]
  /**
   * 结算价
   */
  settlementPrice?: number
  showPrice: number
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
  type?: Type
  [property: string]: any
}

/**
 * Penalty
 */
export interface Penalty {
  /**
   * 罚金金额, 若是百分比，金额则为0-1之间的小数
   */
  amount?: string
  /**
   * 罚金类型
   */
  type?: string
  [property: string]: any
}

/**
 * 取消类型
 */
export enum Type {
  Cancellable = 'CANCELLABLE',
  NoCancel = 'NO_CANCEL',
  Partial = 'PARTIAL',
}

/**
 * ELongHotelDetailDTO (Extended version with more fields)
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
   * 设施营业时间类型：OpenDay-开放时间；CloseDay-关闭时间
   */
  openDayType?: string
  /**
   * 设施营业时间开始时间 HH:mm
   */
  startTime?: string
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
  amount?: null
  /**
   * 设施费用币种
   */
  currency?: null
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
  feeTimeType?: null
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
