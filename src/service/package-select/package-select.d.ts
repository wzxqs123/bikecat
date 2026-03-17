export interface DateListQuery {
  /**
   * 开始日期
   */
  beginDate: string
  /**
   * 结束日期
   */
  endDate: string
  /**
   * 产品id
   */
  id: string
  /**
   * 类目id
   */
  categoryId?: string
  /**
   * 类目Code
   */
  categoryCode: string
}
export enum CategoryCode {
  TALK_SERVICE = 'TALK_SERVICE',
  SCENIC_TICKET = 'SCENIC_TICKET',
  TALK_MANUAL = 'TALK_MANUAL',
  TALK_PHONE = 'TALK_PHONE',
}
export enum CategoryCodeName {
  TALK_SERVICE = '精讲服务',
  SCENIC_TICKET = '景点门票',
  TALK_MANUAL = '人工讲解',
  TALK_PHONE = '手机讲解',
}
export interface DateList {
  /**
   * 日期
   */
  date: string
  /**
   * 价格
   */
  price: number
  /**
   * 库存数量
   */
  quantity: number
  /**
   * 预约状态，库存充足时显示价格
   */
  status: number
}
export interface TeacherLevelSel {
  /**
   * 选择日期
   */
  date: string
  /**
   * 产品id
   */
  id: string
  sessionId: string
}
export interface ProductTeamSel {
  /**
   * 选择日期
   */
  date: string
  /**
   * 产品id
   */
  id: string
  /**
   * 讲师id
   */
  teacherLevelId: string
  sessionId: string
}
export interface ProductSeesionSel extends ProductTeamSel {
  /**
   * 团型
   */
  teamId: string
}
export interface ProductSkuSel extends ProductSeesionSel {
  /**
   * 场次id
   */
  sessionId: string
  price: number
  reservationType: string
  explanationType: string
  categoryId: string
}
export interface AttrInfoListItem {
  /**
   * id
   */
  id: string
  /**
   * 星级
   */
  star?: number
  /**
   * 值
   */
  value: string
  isDisabled?: boolean
}
export interface PackageInfo {
  skuId: string
  date: string
  price: number
  ticketSkuId?: string
  teacher: {
    id: string
    name: string
  }
  team: {
    id: string
    name: string
  }
  seasion: {
    id: string
    name: string
  }
  reservationType: string
  explanationType: string
}

export interface ProductAttrInfo {
  /**
   * 场次
   */
  seasionList: AttrInfoListItem[]
  /**
   * 讲师
   */
  teacherList: AttrInfoListItem[]
  /**
   * 团型
   */
  teamList: AttrInfoListItem[]
}
export enum ReservationType {
  /**
   * 自行预定门票
   */
  SELF = 'SELF',
  /**
   * 需要门票代订服务
   */
  ENTRUST = 'ENTRUST',
}

export enum ExplanationType {
  /**
   * 人工讲解
   */
  TALK_MANUAL = 'TALK_MANUAL',
  /**
   * 手机讲解
   */
  TALK_PHONE = 'TALK_PHONE',
}
