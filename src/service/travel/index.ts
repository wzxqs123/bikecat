import { http } from '@/utils/http'
import { TravelBaseInfo, Identity, CertificateType, IdentityNameType } from './index.d'
export type { TravelBaseInfo }
export { Identity, CertificateType, IdentityNameType }

// 立即预定-出行人列表
export const GetTravelerList = () => {
  return http.post<PageResult<TravelBaseInfo>>('/query/bikecat/product/traveler/list', {})
}
// 立即预定-新增出行人
export const CreateTraveler = (params: TravelBaseInfo) => {
  return http.post<Result<any>>('/command/bikecat/product/traveler/create', params)
}

// 立即预定-修改出行人
export const UpdateTraveler = (params: TravelBaseInfo) => {
  return http.post<Result<any>>('/command/bikecat/product/traveler/update', params)
}

// 立即预定-删除出行人
export const DeleteTraveler = (params: { travelerId: string }) => {
  return http.post<Result<any>>('/command/bikecat/product/traveler/delete', params)
}
