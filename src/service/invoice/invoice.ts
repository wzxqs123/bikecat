import { http } from '@/utils/http'
import { AddParams, InvoiceListRes } from './invoice.d'

// 新增抬头
export const addInvoice = (params: AddParams) => {
  return http.post<Result<boolean>>(`/command/bikecat/order/invoce/head/add`, params)
}

// 更新抬头
export const updateInvoice = (params: AddParams) => {
  return http.post<Result<boolean>>(`/command/bikecat/order/invoce/head/update`, params)
}

// 删除抬头
export const deleteInvoice = (params: { id: string }) => {
  return http.post<Result<boolean>>(`/command/bikecat/order/invoce/head/delete`, params)
}

// 抬头列表
export const getListInvoice = (params: { pageNum?: number; pageSize?: number }) => {
  return http.post<PageResult<InvoiceListRes>>(`/query/bikecat/order/invoce/head/list`, params)
}
