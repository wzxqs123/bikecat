/*
 * @Author: Czy
 * @Date: 2024-08-14 10:52:36
 * @FilePath: /bikecat/src/utils/http.ts
 *
 */
import { CustomRequestOptions } from '@/interceptors/request'
import { useUserStore } from '@/store'
// import { useSysStore, useUserStore } from '@/store'
// import qs from 'qs'

// 存储所有进行中的请求
// const pendingRequests = new Map()

// export const cancelRequest = (
//   option: { method: string; url: string; params?: any },
//   type?: 'noParams',
// ) => {
//   let key
//   if (type === 'noParams') {
//     const sortKey = `${option.method.toUpperCase()}:${option.url}`
//     const pageRequests = []
//     pendingRequests.forEach((requestCb, key) => {
//       if (key.includes(sortKey)) {
//         requestCb.abort()
//         pageRequests.push(key)
//       }
//     })
//     pageRequests.forEach((key) => {
//       pendingRequests.delete(key)
//     })
//   } else {
//     if (typeof option.params === 'undefined') {
//       key = `${option.method.toUpperCase()}:${option.url}`
//     } else {
//       key = `${option.method.toUpperCase()}:${option.url}?${qs.stringify(option.params)}`
//     }
//     if (pendingRequests.has(key)) {
//       pendingRequests.get(key).abort()
//       pendingRequests.delete(key)
//     }
//   }
// }

export const http = <T>(options: CustomRequestOptions) => {
  // 1. 返回 Promise 对象
  return new Promise<T>((resolve, reject) => {
    // const params = options.query || options.data

    // let key
    // if (typeof params === 'undefined') {
    //   key = `${options.method.toUpperCase()}:${options.url}`
    // } else {
    //   key = `${options.method.toUpperCase()}:${options.url}?${qs.stringify(params)}`
    // }

    // if (pendingRequests.has(key)) {
    //   cancelRequest({
    //     method: options.method,
    //     url: options.url,
    //     params,
    //   })
    // }

    // const requestTask = uni.request({
    uni.request({
      ...options,
      dataType: 'json',
      // #ifndef MP-WEIXIN
      responseType: 'json',
      // #endif
      // 响应成功
      success(res) {
        // 状态码 2xx，参考 axios 的设计
        if (res.statusCode >= 200 && res.statusCode < 300) {
          if ((res.data as { code: number }).code === 401) {
            const userStore = useUserStore()
            userStore.clearUserInfo()
            uni.showToast({
              icon: 'none',
              title: '请先登录再操作',
            })
            uni.navigateTo({
              url: '/pages/login/index',
            })

            reject(res.data)
          }
          if (
            (res.data as { code: number }).code === 503 ||
            (res.data as { code: number }).code === 500
          ) {
            uni.showToast({
              icon: 'none',
              title: (res as any).data.errorMsg || '请求错误',
            })
            uni.reLaunch({ url: '/pages/error-page/index' })
          }

          // 2.1 提取核心数据 res.data
          resolve(res.data as T)
        } else if (res.statusCode === 401) {
          // 401错误  -> 清理用户信息，跳转到登录页
          const userStore = useUserStore()
          userStore.clearUserInfo()
          // uni.navigateTo({ url: '/pages/login/login' })
          uni.showToast({
            icon: 'none',
            title: '请重新登录再操作',
          })
          uni.navigateTo({
            url: '/pages/login/index',
          })

          reject(res)
        } else {
          // 其他错误 -> 根据后端错误信息轻提示

          // !options.hideErrorToast &&
          uni.showToast({
            icon: 'none',
            title: (res as any).data.errorMsg || '请求错误',
          })

          uni.reLaunch({ url: '/pages/error-page/index' })
          reject(res.data)
        }
      },
      // 响应失败
      fail(err) {
        // uni.showToast({
        //   icon: 'none',
        //   title: '网络错误，换个网络试试',
        // })

        if (err.errMsg !== 'request:fail abort') {
          reject(err)
        }
      },
      complete() {
        // if (pendingRequests.has(key)) {
        //   pendingRequests.delete(key)
        // }
      },
    })

    // pendingRequests.set(key, requestTask)
  })
}

/**
 * GET 请求
 * @param url 后台地址
 * @param query 请求query参数
 * @returns
 */
export const httpGet = <T>(url: string, query?: Record<string, any>) => {
  return http<T>({
    url,
    query,
    method: 'GET',
  })
}

/**
 * POST 请求
 * @param url 后台地址
 * @param data 请求body参数
 * @param query 请求query参数，post请求也支持query，很多微信接口都需要
 * @returns
 */
export const httpPost = <T>(
  url: string,
  data?: Record<string, any>,
  query?: Record<string, any>,
  hostType?: string,
) => {
  return http<T>({
    url,
    query,
    data,
    method: 'POST',
  })
}

http.get = httpGet
http.post = httpPost
