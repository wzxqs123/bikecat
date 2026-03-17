/*
 * @Author: Czy
 * @Date: 2024-09-19 16:56:14
 * @FilePath: /museum-wechat/src/service/collect/collect.ts
 *
 */
import { http } from '@/utils/http'
import { ProductCollectReq, IProductCollectRes, IScenicCollectRes } from './collect.d'

// 产品(收藏/取消收藏)
export const ProductCollect = (params: ProductCollectReq) => {
  return http.post<Result<any>>('/command/bikecat/product/collect', params)
}

// 景点收藏-取消收藏
export const ScenicCollect = (params: { id: string; flag: boolean }) => {
  return http.post<Result<any>>('/command/bikecat/scenic/collect', params)
}

// 酒店收藏/取消收藏
export const hotelCollect = (params: ProductCollectReq) => {
  return http.post<Result<boolean>>('/command/bikecat/hotel/collect', params)
}

// 收藏分页
export const ScenicCollectList = (params: { type: string }) => {
  return http.post<PageResult<IScenicCollectRes>>('/query/bikecat/product/collect/list', params)
}

// 收藏分页
export const BatchCancel = (params: { ids: string[] }) => {
  return http.post<Result<boolean>>('/command/bikecat/collect/batchCancel', params)
}

// 根据id查询是否收藏
export const GetCollectInfo = (id: string) => {
  return http.get<Result<{ collectId: string; isCollect: boolean }>>(
    `/query/bikecat/product/collect/${id}`,
  )
}
