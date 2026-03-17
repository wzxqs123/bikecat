import { defineStore } from 'pinia'
import { ref } from 'vue'
import { Room, ELongHotelDetailDTO } from '@/service/hotel/hotel.d'

export const useHotelFillOrder = defineStore('hotelFillOrder', () => {
  const selHotelRoom = ref<Partial<Room>>({}) // 选中的酒店房型
  const rpIndex = ref(0) // 选中的酒店房型的RP的索引
  const hotelDetail = ref<ELongHotelDetailDTO>({}) // 酒店详情
  const isClickRoomTypeBut = ref(false) // 是否点击查看房型按钮

  const setSelHotelRoom = (val: Partial<Room>) => {
    Object.assign(selHotelRoom.value, val)
  }
  const setRpIndex = (val: number) => {
    rpIndex.value = val
  }
  const setHotelDetail = (val: ELongHotelDetailDTO) => {
    hotelDetail.value = val
  }
  const setIsClickRoomTypeBut = (val: boolean) => {
    isClickRoomTypeBut.value = val
  }

  return {
    selHotelRoom,
    rpIndex,
    hotelDetail,
    isClickRoomTypeBut,
    setSelHotelRoom,
    setRpIndex,
    setHotelDetail,
    setIsClickRoomTypeBut,
  }
})
