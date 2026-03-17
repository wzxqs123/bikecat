<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '相册',
  },
}
</route>

<template>
  <view class="min-h-[100vh] bg-[#fff]">
    <view
      class="flex flex-wrap pl-[30rpx] bg-[#fff] pr-[14rpx] z-99 pb-[5rpx] pt-[24rpx] sticky top-0"
    >
      <view
        v-for="(tagItem, tagIndex) in tabs"
        :key="'tag' + tagIndex"
        class="h-[48rpx] leading-[48rpx] px-[16rpx] mr-[16rpx] mb-[26rpx] bg-[#F3F4F8] text-[26rpx] text-[#767675] rounded-[10rpx]"
        :class="selectTypeId === tagItem.type ? '!bg-[#19D4E0] !text-[#fff]' : ''"
        @tap="tapTag(tagItem.type)"
      >
        {{ tagItem.name }}
      </view>
    </view>

    <view class="">
      <template v-for="(imgItem, imgIndex) in showHandleList" :key="imgIndex">
        <!-- 1-3的图片 -->
        <view v-if="(imgIndex + 1) % 4 === 1" class="flex flex-wrap">
          <view v-for="item in imgItem" :key="item.id" class="w-full">
            <ImgItem :listItem="item" :heightValue="400" @lookImgList="lookImgList"></ImgItem>
          </view>
        </view>

        <!-- 4-6的图片 -->
        <view v-if="(imgIndex + 1) % 4 === 2 || (imgIndex + 1) % 4 === 0" class="flex flex-wrap">
          <view class="w-2/3">
            <ImgItem :listItem="imgItem[0]" :heightValue="400" @lookImgList="lookImgList"></ImgItem>
          </view>
          <view class="w-1/3">
            <template v-for="item in imgItem.slice(1)" :key="item.id">
              <ImgItem :listItem="item" :heightValue="200" @lookImgList="lookImgList"></ImgItem>
            </template>
          </view>
        </view>

        <!-- 7-9的图片 -->
        <view v-if="(imgIndex + 1) % 4 === 3" class="flex flex-wrap">
          <view v-for="item in imgItem" :key="item.id" class="w-1/3">
            <ImgItem :listItem="item" :heightValue="200" @lookImgList="lookImgList"></ImgItem>
          </view>
        </view>
      </template>
    </view>

    <!-- 底部安全区 -->
    <wd-gap safe-area-bottom height="0"></wd-gap>
  </view>
</template>

<script lang="ts" setup>
import { useSysStore } from '@/store'
import { PhotoWallList, HotelImagesListDTO } from '@/service/hotel/hotel.d'
import ImgItem from './components/img-item/index.vue'

const selectTypeId = ref('99')
const photoWallList = ref<PhotoWallList[]>([])
const initImgList = ref<HotelImagesListDTO[]>([])
const imgList = ref<HotelImagesListDTO[]>([])
const showHandleList = ref<HotelImagesListDTO[][]>([])

const initSet = (lists: HotelImagesListDTO[]) => {
  imgList.value = JSON.parse(JSON.stringify(lists))
  showHandleList.value = showHand(imgList.value)
}
const showHand = (arr: HotelImagesListDTO[]) => {
  const chunkSize = 3
  const result = []
  let i = 0

  while (i < arr.length) {
    result.push(arr.slice(i, i + chunkSize))
    i += chunkSize
  }
  return result
}

const lookImgList = (id: string) => {
  const imgArr = imgList.value.map((item) => item.url)
  const index = imgList.value.findIndex((item) => item.id === id)
  uni.previewImage({
    urls: imgArr,
    current: index,
  })
}

const tabs = computed(() => [
  { name: '全部', count: total.value, urls: '', type: '99' },
  ...photoWallList.value,
])
const total = computed(() => {
  let num = 0
  photoWallList.value.forEach((item) => (num += item.urls.length))
  return num
})

onMounted(() => {
  photoWallList.value = useSysStore().photoWallList
  initImgList.value = photoWallList.value.flatMap((item) => {
    return item.urls.map((url) => {
      return {
        id: url,
        count: item.count,
        type: item.type,
        name: item.name,
        url: url,
      }
    })
  })
  initSet(initImgList.value)
})

const tapTag = (val: string) => {
  if (selectTypeId.value !== val) {
    selectTypeId.value = val
    if (val === '99') {
      initSet(initImgList.value)
    } else {
      const filterList = initImgList.value.filter((item: HotelImagesListDTO) => item.type === val)
      initSet(filterList)
    }
  }
}
</script>

<style lang="scss" scoped>
//
</style>
