/*
 * @Author: Czy
 * @Date: 2024-08-22 10:23:17
 * @FilePath: /bikecat/src/service/home/home.d.ts
 *
 */

import { Review } from '../hotel/hotel.d'

export interface IScenic {
  /**
   * 景点地址
   */
  address: string
  /**
   * 景点定位的城市
   */
  cityName: string
  /**
   * 景点id
   */
  id: string
  /**
   * 景点名称
   */
  name: string
  /**
   * 景点图片
   */
  picture: string
  /**
   * 景点标签
   */
  tags: string[]
  /**
   * 综合评分
   */
  genericGrade: number
  /**
   * 星级
   */
  star: number
  [property: string]: any
}

// 模糊查询景点
export interface IVagueScenic {
  /**
   * 景点id
   */
  id: string
  /**
   * 景点名称
   */
  name: string
  cityName: string
  /**
   * 综合评分
   */
  genericGrade: number
  lowPrice: number
  /**
   * 景点图片
   */
  picture: string
  categoryId: string
  address: string
}

// 精选城市
export interface PosCityList {
  /**
   * 城市编码
   */
  cityCode?: string
  /**
   * 城市名
   */
  cityName?: string
  /**
   * 城市图片
   */
  address?: string
  longAddress?: string
  // 经度
  longitude?: number
  // 纬度
  latitude?: number
  cityId?: string
  /**
   * 类型：city-城市，keyword-搜索关键字列表选中-带城市，filter-filterType大于0的选中，onlyKeyword-不带城市-只有关键字
   */
  type?: 'city' | 'keyword' | 'filter' | 'onlyKeyword' // 手动判断
  filterId?: string // 非城市扩展filterId
  filterType?: string // 非城市扩展filterType
  keyword?: string // 非城市扩展keyword
  [property: string]: any
}

/**
 * ELongHotelKeyWordDTOReq
 */
export interface ELongHotelKeyWordDTOReq {
  /**
   * 城市ID，可以从hotel.destination接口或者GEO静态数据中获取
   */
  cityId?: null | string
  /**
   * 用户设备ID，用户设备的唯一识别号，可以是mac地址，手机也可以是IMEI，一般不需要传入
   */
  deviceId?: null | string
  /**
   * 是否返回酒店集团，是否获取酒店集团、品牌，默认为false
   */
  isNeedBrandGroup?: boolean | null
  /**
   * 是否返回更多类型，是否获取更多类型，默认为false
   */
  isNeedMoreType?: boolean | null
  /**
   * 是否同一城市，传入的经纬度坐标是否在CityId指定的城市范围内
   */
  isSameCity?: boolean | null
  /**
   * 纬度，IsSameCity为true时不可为空，百度坐标系
   */
  latitude?: number | null
  /**
   * 经度，IsSameCity为true时不可为空，百度坐标系
   */
  longitude?: number | null
  /**
   * 用户系统类型，可传入Android、IOS、PC、Other中的任意一个
   */
  osType?: null | string
  /**
   * 用户输入的关键字
   */
  queryText?: null | string
  [property: string]: any
}

export interface KeyWordDTO {
  /**
   * poi地址信息，仅当关键字类型为POI时有效，其他时候返回为空
   */
  address?: string
  /**
   * 酒店距离用户的距离，仅当传入坐标且关键字类型为酒店时有效
   */
  distance?: string
  /**
   * 筛选项类型，在IsKeywordFilter为true时有效，作为hotel.filter接口入参
   */
  filterId?: number
  /**
   * 筛选项标识
   */
  FilterId?: number
  /**
   * 集团名称，仅当Type为13时有值
   */
  groupName?: string
  /**
   * 酒店ID，仅当关键字类型为酒店时有效，其他时候返回为空
   */
  hotelId?: string
  /**
   * 是否包含筛选项，即这个关键字是否更为细致的筛选项
   */
  isKeywordFilter?: boolean
  /**
   * 纬度，百度坐标系
   */
  lat?: string
  /**
   * 经度，百度坐标系
   */
  lng?: string
  /**
   * 最低价( 采集到的数据，非计算值 )
   */
  lowRate?: number
  /**
   * 酒店所属商圈，仅当关键字类型为酒店且艺龙维护了该酒店商圈后才会返回
   */
  mallName?: string
  /**
   * 关键字名称
   */
  name?: string
  /**
   * 评价
   */
  review?: Review
  /**
   * 酒店点评分，满分5分，仅当关键字类型是酒店时有效，其他类型返回为空
   */
  score?: string
  /**
   * 酒店星级，仅在关键字类型为酒店时使用，其他类型本字段均为0
   */
  starInfo?: number
  /**
   * 关键字类型
   * 0-酒店 3-品牌 4-行政区 5-商圈
   * 6-POI(大学、周边游[风景区]、汽车站、火车站、地铁等)，如果艺龙没有进行分类，那么就属于此项
   * 8-医院 9-学校 10-景点 11-地铁站 12-机场/车站 13-集团
   * 14-景区 16-设施 17-床型 18-主题 19-星级
   */
  type?: string
  /**
   * 酒店星级
   * 优先展示
   */
  starRate?: string
  /**
   * 平台星级
   * starRate 不存在就展示
   */
  category?: string
  [property: string]: any
}
export interface ELongHotelKeyWordDTO {
  /**
   * 当前城市 搜索结果( 关键字搜索 )
   */
  keyWordDTOList?: KeyWordDTO[]
  /**
   * 其他城市 搜索结果( 目的地搜索 )
   */
  destinationDTOList?: ELongHotelDestinationDTO[]
  hotelDTO?: ELongHotelDetailDTO
}
/**
 * 酒店信息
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
   * 到店时间
   */
  checkInTime?: string
  /**
   * 离店时间
   */
  checkOutTime?: string
  /**
   * 城市id  adCode
   */
  city?: string
  /**
   * 城市名称
   */
  cityName?: string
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
   * 特色介绍
   */
  features?: string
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
   * 停车信息列表
   */
  parkInfos?: ParkInfos[]
  /**
   * 酒店电话
   */
  phone?: string
  prepayRuleExtends?: PrepayRuleExtend[]
  prepayRules?: PrepayRule[]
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
   * 房间设施列表 Capacity
   */
  roomFacilities?: Facility[]
  /**
   * 房型列表
   */
  rooms?: Room[]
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
export interface HixRatePlan {
  /**
   * 优惠前每日均价
   */
  averageBaseRate?: number
  /**
   * 优惠后每日均价
   */
  averageRate: number
  /**
   * 早餐数量
   */
  breakfastCount?: number
  /**
   * 询价账号
   */
  inquiryAccount: string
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
   * 平台
   */
  platform: string
  /**
   * 预付取消规则
   */
  prepayCancelRule?: PrepayCancelResult
  /**
   * 价格体系
   */
  priceSystem: string
  /**
   * rpId - 标准rpCode
   */
  ratePlanId?: string
  /**
   * 销售房型编号
   */
  roomTypeId?: string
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
   * 总价 - 总的展示价 - 优惠后总价
   */
  salePrice: number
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
   * 询价tid，用于追溯
   */
  tid: string
  /**
   * 优惠前总价
   */
  totalBaseRate?: number
  /**
   * 总佣金 (单间多夜), 额外字段
   */
  totalCommission?: number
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
export interface ParkInfos {
  desc?: string[]
  title?: string
  type?: string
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
 * 关键字类型
 */
export enum Type {
  AdministrativeDivision = 'AdministrativeDivision',
  AirportOrStation = 'AirportOrStation',
  BedType = 'BedType',
  Brand = 'Brand',
  BusinessDistrict = 'BusinessDistrict',
  Facility = 'Facility',
  Group = 'Group',
  Hospital = 'Hospital',
  Hotel = 'Hotel',
  Poi = 'POI',
  ScenicSpot = 'ScenicSpot',
  School = 'School',
  StarRating = 'StarRating',
  SubwayStation = 'SubwayStation',
  Theme = 'Theme',
  TouristAttraction = 'TouristAttraction',
}

/**
 * ELongHotelDestinationDTOReq
 */
export interface ELongHotelDestinationDTOReq {
  /**
   * 用户设备的唯一识别号，可以是mac地址，手机也可以是IMEI，一般不需要传入
   */
  deviceId?: string
  /**
   * 可传入Android、IOS、PC、Other中的任意一个
   */
  oSType?: string
  /**
   * 用户输入的关键字
   */
  queryText: string
  /**
   * 在哪个范围进行目的地匹配检索。
   * 0-国内
   * 1-国际
   * 2-国内国际混排，国内优先
   * 3-国内国际混排，国际优先
   */
  sugOrientation?: number
  [property: string]: any
}

export interface ELongHotelDestinationDTO {
  /**
   * POI地址信息，目的地的地址信息描述
   */
  address?: string
  /**
   * 酒店基本属性，仅在RegionType为4时有效
   */
  baseAttr?: BaseAttr
  /**
   * 目的地名称，sug展示的目的地名称，一般是 RegionNameCn，ParentNameCn
   */
  composedName?: string
  /**
   * 对应筛选项的ID
   */
  filterId?: number
  /**
   * 对应筛选项的类型
   * 3-品牌
   * 4-行政区
   * 5-商圈
   * 6-POI(大学、周边游[风景区]、汽车站、火车站
   */
  filterType?: number
  /**
   * 父级目的地ID
   */
  parentId?: string
  /**
   * 父级目的地中文名
   */
  parentNameCn?: string
  /**
   * 目的地ID
   */
  regionId?: string
  /**
   * 目的地中文名
   */
  regionNameCn?: string
  /**
   * 目的地展示类型，含义和用法与RegionType相同，使用RegionType即可
   */
  regionShowType?: number
  /**
   * 目的地类型
   * 0-城市 1-行政区 2-景区 3-商圈
   * 4-酒店 5-地点 6-医院 7-学校
   * 8-景点 9-地铁站 10-机场/车站 12-品牌
   * 13-集团
   */
  regionType?: number
  /**
   * 目的地英文名
   */
  sugEn?: string
  /**
   * sug类型，搜索的范围
   * 搜索的范围
   * 0-国内
   * 1-国际
   */
  sugOrigin?: number | null
  /**
   * 酒店星级
   * 优先展示
   */
  starRate?: string
  /**
   * 平台星级
   * starRate 不存在就展示
   */
  category?: string
  [property: string]: any
}

export interface ELongDestinationDTO {
  hotelDTO?: ELongHotelDetailDTO
  destinationDTOList?: ELongHotelDestinationDTO[]
}

/**
 * 酒店基本属性，仅在RegionType为4时有效
 *
 * BaseAttr
 */
export interface BaseAttr {
  mallName?: string
  /**
   * 满分5分，与艺龙官网的评分相同
   */
  score?: string
  [property: string]: any
}

export interface SearchHotelParams {
  cityId: string
  /**
   * 用户输入的关键字
   */
  queryText: string
  /**
   * 是否返回更多类型，是否获取更多类型，默认为false
   */
  isNeedMoreType?: string
  /**
   * 是否返回酒店集团，是否获取酒店集团、品牌，默认为false
   */
  isNeedBrandGroup?: string
}
