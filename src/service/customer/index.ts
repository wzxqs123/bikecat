/*
 * @Author: Czy
 * @Date: 2024-09-22 15:58:31
 * @FilePath: /museum-wechat/src/service/customer/index.ts
 *
 */
import { http } from '@/utils/http'
import { CustomerRes } from './index.d'

// 获取客服详情
export const GetCustomerInfo = () => {
  return http.get<Result<CustomerRes>>('/query/kf/info')
}
