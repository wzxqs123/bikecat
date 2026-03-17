/*
 * @Author: Czy
 * @Date: 2025-01-14 16:48:24
 * @FilePath: /museum-wechat/src/service/invoice/invoice.d.ts
 *
 */
export enum InvoiceType {
  /**
   * 企业
   */
  ENTERPRISE = 'ENTERPRISE',
  /**
   * 非企业性单位
   */
  NO_ENTERPRISE = 'NO_ENTERPRISE',
  /**
   * 个人
   */
  PERSONAL = 'PERSONAL',
}

export interface AddParams {
  id?: string
  /**
   * 字典 bikecat_head_type
   */
  type: InvoiceType
  /**
   * 抬头名
   */
  name: string
  /**
   * 税号
   */
  taxNo?: string
  needAddTaxInvoce?: number
  address?: string
  phone?: string
  /**
   * 银行名
   */
  bankName?: string
  /**
   * 银行账号
   */
  bankAccount?: string
}

export interface InvoiceListRes {
  id: string
  createTime: string
  updateTime: string
  userId: string
  type: InvoiceType
  name: string
  taxNo: string
  address: string
  phone: string
  bankName: string
  bankAccount: string
  needAddTaxInvoce: number
}
