/*
 * @Author: Czy
 * @Date: 2024-10-23 17:56:38
 * @FilePath: /bikecat/src/service/details/details.ts
 *
 */
import { http } from '@/utils/http'
import {
  ScenicDetail,
  ProductList,
  ScenicInfo,
  QueryBikecatTravelScenicCommodityDTO,
  QueryCategoryDTO,
} from './details.d'

// 景点详情 1/2
export const GetScenicInfo = (params: { id: string }) => {
  return http.post<Result<ScenicDetail>>('/query/bikecat/travel/scenic/info', params)
}

// 激活码激活
export const ActivateCode = (params: { activationCode: string }) => {
  return http.post<Result<any>>('/command/bikecat/activation/activate', params)
}

// 商品列表 2/2
export const GetScenicCommodityList = (params: {
  id: string
  categoryId?: string
  categoryIdList?: string[]
}) => {
  return http.post<PageResult<QueryBikecatTravelScenicCommodityDTO>>(
    '/query/bikecat/travel/scenic/commodity/list',
    params,
  )
}
// 查询所有上级类目列表
export const GetCategoryFather = () => {
  return http.get<PageResult<QueryCategoryDTO>>(`/query/bikecat/travel/scenic/tag/list`)
}

// 根据上级类目查询下级类目列表
export const GetCategoryList = (parentId: string) => {
  return http.get<PageResult<QueryCategoryDTO>>(`/query/bikecat/travel/category/${parentId}/list`)
}
