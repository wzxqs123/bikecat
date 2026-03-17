/*
 * @Author: Czy
 * @Date: 2024-09-22 16:43:15
 * @FilePath: /bikecat/src/service/hotel/hotel.ts
 *
 */
import { http } from '@/utils/http'
import {
  ELongHotelModelDTOReq,
  ELongHotelDTO,
  UpdateTravelersRequest,
  ELongHotelDetailDTO,
  HotelOrderCreateQuery,
  HotelOrderCreate,
  HotelFilterListQuery,
  ELongHotelFilterDTO,
  Room,
  PlatformDTO,
} from './hotel.d'

// 获取酒店详情
export const GetHotelDetail = (params: any) => {
  return http.post<Result<ELongHotelDetailDTO>>(`/query/bikecat/hotel/static-detail`, params)
}

// 分页查询酒店列表
export const GetHotelList = (params: ELongHotelModelDTOReq) => {
  return http.post<PageResult<ELongHotelDTO>>('/query/bikecat/hotel/page', params)
}

export const GetRpDetail = (params: {
  arrivalDate: string
  departureDate: string
  hotelIds: string
  traceData?: string // 前端自定义时间戳，解决接口响应慢，获取数据不匹配得问题
}) => {
  return http.post<
    Result<{
      rooms: Room[] /**
       * 钟点房房型列表
       */
      hourlyRoomList?: Room[]
      minPrice: number
      traceData?: string
    }>
  >('/query/bikecat/quote/room-detail', params)
}

// 查询推荐酒店列表
export const GetHotelRecommend = (params: ELongHotelModelDTOReq) => {
  return http.post<PageResult<ELongHotelDTO>>('/query/bikecat/hotel/recommend', params)
}

// 更新出行人信息
export const UpdateTravelers = (params: UpdateTravelersRequest) => {
  return http.post<Result<any>>('/command/bikecat/product/order/updateTravelers', params)
}

// 生成酒店订单
export const hotelOrderCreate = (params: Partial<HotelOrderCreateQuery>) => {
  return http.post<Result<HotelOrderCreate>>('/command/bikecat/product/hotelOrder/create', params)
}

// 酒店-筛选项信息列表
export const hotelFilterList = (params: HotelFilterListQuery) => {
  return http.post<PageResult<ELongHotelFilterDTO>>('/query/bikecat/hotel/filter', params)
}

// 获取平台信息
export const GetPlatformList = (params: { state: string }) => {
  return http.post<PageResult<PlatformDTO>>('/query/bikecat/hotel/platform/list', params)
}
