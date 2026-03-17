/*
 * @Author: Czy
 * @Date: 2024-08-19 16:21:39
 * @FilePath: /bikecat/src/service/home/home.ts
 *
 */
import { http } from '@/utils/http'
import {
  IVagueScenic,
  IScenic,
  PosCityList,
  ELongHotelKeyWordDTO,
  ELongHotelDestinationDTOReq,
  ELongHotelDestinationDTO,
  ELongDestinationDTO,
  SearchHotelParams,
} from './home.d'
export type { IScenic }
// 首页搜索景点分页
export const GetScenicList = (params: {
  pageNum: number
  pageSize: number
  tagNameList?: string[]
  cityCode?: string
  name?: string
  tagName?: string
  excludeParams?: {
    name?: string
    tagName?: string
    tagNameList?: string[]
    star?: number
  }
  star?: number
}) => {
  return http.post<PageResult<IScenic>>('/query/bikecat/travel/scenic/page', params)
}

// 模糊查询景点
export const SearchScenicList = (params: { name: string; cityCode: string }) => {
  return http.post<PageResult<IVagueScenic>>('/query/bikecat/travel/scenic/search', params)
}

// 精选城市
export const GetCityPosList = (params?: { sourcePlatformCode: string; type: number }) => {
  return http.get<PageResult<PosCityList>>('/query/bikecat/travel/city/hot', params)
}
// 酒店关键词补全
// export const SearchKeyWordHotel = (params: ELongHotelKeyWordDTOReq) => {
//   return http.post<PageResult<ELongHotelKeyWordDTO>>('/query/bikecat/hotel/keywordPage', params)
// }
// 酒店关键词补全（2）- 新的酒店搜索
export const SearchKeyWordHotel = (params: SearchHotelParams) => {
  return http.post<Result<ELongHotelKeyWordDTO>>('/query/bikecat/hotel/keyWord', params)
}

// 酒店目的地补全
export const SearchDestinationHotel = (params: ELongHotelDestinationDTOReq) => {
  return http.post<Result<ELongDestinationDTO>>('/query/bikecat/hotel/destination', params)
}
