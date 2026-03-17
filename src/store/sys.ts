/*
 * @Author: Czy
 * @Date: 2024-09-18 13:44:22
 * @FilePath: /bikecat/src/store/sys.ts
 *
 */
import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useSearchStore } from '@/store'
import { geocodeConvert } from '@/service/platform-city'
import { PosCityList } from '@/service/home/home.d'
import { useOrderStore } from '@/store/index'

export const useSysStore = defineStore(
  'sys',
  () => {
    const authorizationPopup = ref<boolean>(false)
    const searchKeyWord = ref<string>('北京故宫博物馆') // 搜索框文字
    const isRefreshRp = ref<boolean>(true)
    const refreshObj = ref<{
      idx: number | undefined
      hotelId: string | undefined
      lowRate: number | undefined
      status: boolean | undefined
      requestStatus: 'pending' | 'completed' | 'failed' | undefined
      favorite: boolean | undefined
    }>({
      idx: undefined,
      hotelId: undefined,
      lowRate: undefined,
      status: undefined,
      requestStatus: undefined,
      favorite: undefined,
    })

    // 重置 refreshObj 的辅助函数
    const resetRefreshObj = () => {
      refreshObj.value = {
        idx: undefined,
        hotelId: undefined,
        lowRate: undefined,
        status: undefined,
        requestStatus: undefined,
        favorite: undefined,
      }
    }

    const isOldPage = ref<string>('')
    const setKeyWord = (val?: string) => {
      searchKeyWord.value = val || '北京故宫博物馆'
    }
    const photoWallList = ref<any>([]) // 照片墙
    const roomImageList = ref<any>([]) // 房型图片
    let extUrl = ref<string>('')
    // 获取到的定位信息 默认北京
    const isShowTabbar = ref<boolean>(true) // 是否显示tabbar

    const scenicTypeArr = ref<any>([]) // 景点分类列表

    const fabPosition = ref<any>({ x: '1rpx', y: '360rpx', isLeftColl: false, isRightColl: false })

    const getFuzzyLocation = (onlyReturn?: boolean) => {
      return new Promise<PosCityList>((resolve, reject) => {
        uni.getLocation({
          type: 'wgs84',
          success: async (res) => {
            let location = { lon: res.longitude, lat: res.latitude, ver: 1 }

            const { data: hotelData } = await geocodeConvert({
              location: JSON.stringify(location),
            })

            // const amapKey = '8954b00d470c027251aeb0d7c58db47a' // 替换为你的高德地图API Key
            // const url = `https://restapi.amap.com/v3/geocode/regeo?key=${amapKey}&location=${res.longitude},${res.latitude}`

            // uni.request({
            //   url,
            //   success: async (response: any) => {
            //     if (response.data && response.data.regeocode) {
            //       const city = response.data.regeocode.addressComponent.city
            //       const address = city
            //         ? `${response.data.regeocode.addressComponent.city},${response.data.regeocode.addressComponent.township}`
            //         : response.data.regeocode.addressComponent?.country
            //       console.log('高德回来的数据', response.data.regeocode.addressComponent)

            //       const { data: hotelData } = await adCodeConvert({
            //         adCode: response.data.regeocode.addressComponent.adcode,
            //         platformCode: 'ELONG',
            //       })
            //       console.log('hotelData', hotelData)

            if (hotelData?.cityId) {
              const hotelItem = {
                cityCode: hotelData?.cityId || '',
                cityName: hotelData?.cityName || '',
                longitude: res.longitude,
                latitude: res.latitude,
                longAddress: hotelData?.longAddress,
                address: hotelData?.address,
                cityId: hotelData?.cityId || '',
              }
              if (!onlyReturn) {
                useSearchStore().hotelCityInfo = hotelItem
              }
              resolve(hotelItem)
            } else {
              reject(`获取位置失败 0`)
            }
            //     } else {
            //       reject(`高德返回${response?.data?.info}`)
            //     }
            //   },
            //   fail: (error) => {
            //     console.error('获取城市信息失败：', error)
            //     uni.showToast({
            //       icon: 'none',
            //       title: `获取城市信息失败`,
            //     })
            //     reject(error)
            //   },
            // })
          },
          fail: (err) => {
            console.error('获取位置失败：', err)
            // useSearchStore().resetHotelCityInfo()
            // uni.getLocation 失败，说明手机系统没给定位权限
            // authorizationPopup.value = true
            useOrderStore().showPostionModal = true
            reject(err)
          },
        })
      })
    }

    const fetchUserLocation = (onlyReturn?: boolean) => {
      // 检查授权状态
      return new Promise<PosCityList>((resolve, reject) => {
        uni.getSetting({
          success: (res) => {
            if (!res.authSetting['scope.userLocation']) {
              // 小程序未授权，请求授权
              uni.authorize({
                scope: 'scope.userLocation',
                success: () => {
                  // 授权成功，获取位置
                  getFuzzyLocation(onlyReturn)
                    .then((res) => {
                      resolve(res)
                    })
                    .catch(reject)
                },
                fail: () => {
                  // 小程序没给定位权限
                  // useSearchStore().resetHotelCityInfo()
                  useSysStore().authorizationPopup = true
                  // useOrderStore().showPostionModal = true
                  // uni.showToast({
                  //   icon: 'none',
                  //   title: '未授权定位,请手动选城市',
                  // })
                  reject(new Error('用户拒绝授权'))
                },
              })
            } else {
              // 已授权，直接获取位置
              getFuzzyLocation(onlyReturn)
                .then((res) => {
                  resolve(res)
                })
                .catch(reject)
            }
          },
          fail: (err) => {
            console.error('获取设置失败：', err)
            reject(new Error('获取设置失败'))
          },
        })
      })
    }
    return {
      searchKeyWord,
      setKeyWord,
      isShowTabbar,
      fetchUserLocation,
      scenicTypeArr,
      photoWallList,
      roomImageList,
      authorizationPopup,
      extUrl,
      fabPosition,
      isRefreshRp,
      refreshObj,
      resetRefreshObj,
      isOldPage,
    }
  },
  {
    persist: true,
  },
)
