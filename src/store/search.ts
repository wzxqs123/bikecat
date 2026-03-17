/*
 * @Author: Czy
 * @Date: 2024-09-19 18:29:18
 * @FilePath: /bikecat/src/store/search.ts
 *
 */
import { defineStore } from 'pinia'
import { ref, watch, Ref } from 'vue'
import { PosCityList } from '@/service/home/home.d'
import dayjs from 'dayjs'

export const useSearchStore = defineStore(
  'search',
  () => {
    // 酒店城市
    const hotelHistoryCity = ref<Partial<PosCityList[]>>([])
    const hotelCityInfo = ref<Partial<PosCityList>>({
      cityCode: '0101',
      cityName: '北京市',
      longAddress: '北京市',
      address: '北京市',
      longitude: 116.724502, // 经度
      latitude: 39.905023, // 纬度
    })
    const trimKeyword = ref<string>('')
    const isHotelCityNull = ref<boolean>(false)
    const isClearPriceObj = ref<boolean>(false)
    const updateHotelHistory = (item: PosCityList) => {
      updateHistoryCity(item, hotelHistoryCity)
    }

    const updateHistoryCity = (cityInfo: PosCityList, data: Ref<Partial<PosCityList[]>>) => {
      let currentIndex

      if (cityInfo.type == 'city') {
        currentIndex = data.value.findIndex((item) => {
          if (item.type === 'city') {
            return item.cityName === cityInfo.cityName
          } else {
            return item.keyword === cityInfo.cityName
          }
        })
      } else {
        currentIndex = data.value.findIndex((item) => {
          if (item.type === 'city') {
            return item.cityName === cityInfo.keyword
          } else {
            return item.keyword === cityInfo.keyword
          }
        })
      }

      if (currentIndex === -1) {
        data.value.unshift(cityInfo)

        if (data.value.length > 30) {
          data.value.pop()
        }
      } else {
        // 已存在的换位置

        if (cityInfo.type !== 'onlyKeyword') {
          // 当前不是关键字，就直接删除旧数据，头部新增数据
          data.value.splice(currentIndex, 1)
          data.value.unshift(cityInfo)
        } else {
          // 当前是关键字，判断原有记录是否是关键字，如果是就直接删除旧数据，头部新增数据，如果不是就将旧数据放到头部
          if (data.value[currentIndex].type === 'onlyKeyword') {
            data.value.splice(currentIndex, 1)
            data.value.unshift(cityInfo)
          } else {
            const currentCityInfo = data.value[currentIndex]
            data.value.splice(currentIndex, 1)
            data.value.unshift(currentCityInfo)
          }
        }
      }
    }
    const resetHotelCityInfo = () => {
      hotelCityInfo.value = {
        cityCode: '0101',
        cityName: '北京市',
        longAddress: '北京市',
        address: '北京市',
        longitude: 116.724502, // 经度
        latitude: 39.905023, // 纬度
      }
    }

    const hotelDateRange = ref({
      arrivalDate: dayjs().format('YYYY-MM-DD'),
      departureDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
    })
    const setHotelDateRange = (val: { arrivalDate: string; departureDate: string }) => {
      Object.assign(hotelDateRange.value, val)
    }
    return {
      // cityInfo,
      hotelHistoryCity,
      hotelCityInfo,
      updateHotelHistory,
      hotelDateRange,
      setHotelDateRange,
      resetHotelCityInfo,
      isHotelCityNull,
      trimKeyword,
      isClearPriceObj,
      // hideCityAdCodeList,
      // hideCityCityCodeList,
    }
  },
  {
    persist: {
      pick: ['hotelHistoryCity'],
    },
  },
)
