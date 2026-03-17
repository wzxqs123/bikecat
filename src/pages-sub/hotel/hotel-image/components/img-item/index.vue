<template>
  <view class="relative w-full" @tap="lookImgList(props.listItem.id)">
    <image
      :src="props.listItem.url"
      mode="aspectFill"
      class="box-border block w-full border border-solid border-[#000]"
      :style="{
        height: props.heightValue + 'rpx',
      }"
    />
    <view
      class="absolute top-[30rpx] left-[30rpx] h-[42rpx] px-[12rpx] leading-[42rpx] bg-[rgba(0,0,0,0.4)] text-[24rpx] text-[#fff] rounded-[10rpx]"
    >
      {{ props.listItem.name }}
    </view>
  </view>
</template>

<script lang="ts" setup>
import { HotelImagesListDTO } from '@/service/hotel/hotel.d'
const props = defineProps<{
  listItem: HotelImagesListDTO
  heightValue: number
}>()
const emit = defineEmits<{
  (e: 'lookImgList', id: string): void
}>()
const lookImgList = (id: string) => {
  emit('lookImgList', id)
}
</script>

<style lang="scss" scoped>
//
</style>
