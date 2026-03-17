<!--
 * @Author: Czy
 * @Date: 2025-01-06 16:24:30
 * @FilePath: /bikecat/src/pages-sub/hotel/hotel-list/components/hotel-list-item.vue
 *  
-->
<template>
  <view class="flex items-stretch" :style="newStyle" @click="goMuseumDetail()">
    <view class="w-[200rpx] rounded-[24rpx] relative shrink-0">
      <image
        :src="
          props.hotelItem?.thumbNailUrl
            ? props.hotelItem?.thumbNailUrl
            : `https://hx-mp-res.hitrips.cn/crowdsource-wechat/newLogo.png`
        "
        mode="aspectFill"
        class="w-full h-full rounded-[16rpx]"
      />
      <image
        src="https://hx-mp-res.hitrips.cn/bikecat/favorite-icon.png"
        mode="aspectFill"
        class="w-[24rpx] h-[24rpx] rounded-[16rpx] pos-absolute right-[12rpx] top-[12rpx]"
        v-if="props.hotelItem?.favorite || props.currentPageName == 'collection'"
      />
    </view>

    <view class="ml-[16rpx] flex-auto w-0 border-b-[2rpx] border-b-[#fff] border-b-solid">
      <view class="flex items-start font-bold mb-[10rpx]">
        <view class="flex line-clamp-2 text-[30rpx] leading-[45rpx] mr-[0rpx]">
          <view
            class="ellipsis-2 hm-medium break-all"
            :class="props?.hotelItem?.status ? 'text-[#222222]' : 'text-[#AAAAAA]'"
          >
            {{ props.hotelItem?.hotelName || '-' }}
            <template
              v-if="
                props.hotelItem?.starRate == '3' ||
                props.hotelItem?.starRate == '4' ||
                props.hotelItem?.starRate == '5'
              "
            >
              <image
                src="https://hx-mp-res.hitrips.cn/museum-wechat/three-star-tag.png"
                mode="scaleToFill"
                class="w-[86rpx] h-[36rpx] mt-[4rpx]"
                v-if="props.hotelItem?.starRate == '3'"
              />
              <image
                src="https://hx-mp-res.hitrips.cn/museum-wechat/four-star-tag.png"
                mode="scaleToFill"
                class="w-[122rpx] h-[36rpx] mt-[4rpx]"
                v-if="props.hotelItem?.starRate == '4'"
              />
              <image
                src="https://hx-mp-res.hitrips.cn/museum-wechat/five-star-tag.png"
                mode="scaleToFill"
                class="w-[122rpx] h-[36rpx] mt-[4rpx]"
                v-if="props.hotelItem?.starRate == '5'"
              />
            </template>
            <template v-else-if="props.hotelItem?.category">
              <image
                src="https://hx-mp-res.hitrips.cn/museum-wechat/star1-tag.png"
                mode="scaleToFill"
                class="w-[62rpx] h-[32rpx] flex-shrink-0 ml-[4rpx]"
                v-if="props.hotelItem?.category == '3'"
              />
              <image
                src="https://hx-mp-res.hitrips.cn/museum-wechat/star2-tag.png"
                mode="scaleToFill"
                class="w-[62rpx] h-[32rpx] flex-shrink-0 ml-[4rpx]"
                v-if="props.hotelItem?.category == '4'"
              />
              <image
                src="https://hx-mp-res.hitrips.cn/museum-wechat/star3-tag.png"
                mode="scaleToFill"
                class="w-[62rpx] h-[32rpx] flex-shrink-0 ml-[4rpx]"
                v-if="props.hotelItem?.category == '5'"
              />
            </template>
          </view>
        </view>
      </view>
      <view
        v-if="props.hotelItem?.score || (props.hotelItem?.review && props.hotelItem?.review?.score)"
        class="text-[#2F2F2F] relative inline-block mb-[10rpx]"
      >
        <text
          class="font-bold text-[36rpx] mr-[-4rpx] leading-[42rpx] z-1 relative"
          :class="props?.hotelItem?.status ? 'text-[#222222]' : 'text-[#AAAAAA]'"
        >
          {{
            props.hotelItem?.score || ((props.hotelItem?.review?.score as any) * 1 || 0)?.toFixed(1)
          }}
        </text>
        <text
          class="z-1 relative text-[20rpx]"
          :class="props?.hotelItem?.status ? 'text-[#222222]' : 'text-[#AAAAAA]'"
        >
          分
        </text>
        <view
          class="absolute left-0 bottom-[8rpx] right-0 h-[8rpx] bg-gradient-to-r to-[#FFFFFF] from-[#19D4E0] rounded-full z-0"
          :class="
            props?.hotelItem?.status
              ? 'text-[#222222] '
              : 'text-[#AAAAAA] bg-gradient-to-r to-[#AAAAAA]  from-[FFFFFF] '
          "
        ></view>
      </view>
      <view
        class="ellipsis text-[24rpx] leading-[36rpx]"
        v-if="props.hotelItem?.businessZoneName"
        :class="props?.hotelItem?.status ? 'text-[#767675]' : 'text-[#AAAAAA]'"
      >
        近{{ props.hotelItem?.businessZoneName }}
        <!-- {{ props.hotelItem?.address }} -->
        <!-- `距您${props.hotelItem?.distance}m ${props.hotelItem?.poiName ? `·近${props.hotelItem?.poiName}` : ''}` -->
      </view>

      <view
        class="text-[24rpx] leading-[36rpx] ellipsis-2"
        v-else
        :class="props?.hotelItem?.status ? 'text-[#767675]' : 'text-[#AAAAAA]'"
      >
        {{ props.hotelItem?.businessZoneName || props.hotelItem?.address }}
      </view>
      <view class="mt-[16rpx] flex items-center gap-[12rpx]">
        <view
          class="text-center px-[8rpx] h-[38rpx] text-[20rpx] leading-[38rpx] rounded-[6rpx] bg-[#fff] border-[2rpx] border-[#EAEAEA] border-solid"
          v-for="(tag, index) in getFieldsByCode(props.hotelItem?.facilities)?.slice(0, 2)"
          :key="index"
          :class="props?.hotelItem?.status ? 'text-[#767675]' : 'text-[#AAAAAA]'"
        >
          {{ tag }}
        </view>
      </view>

      <view class="flex flex-col w-full items-end justify-end mt-[4rpx]">
        <template v-if="props.hotelItem?.status">
          <view class="color-[#FF4222]" v-if="isLogined">
            <text class="text-[28rpx]">￥</text>
            <text class="text-[40rpx] hm-medium-500">
              {{ props.hotelItem?.lowRate ?? '0' }}
            </text>
            <text class="text-[20rpx] text-[#888888]">起</text>
          </view>

          <view v-else class="text-[#00D7E5] text-[26rpx]" @tap.prevent.stop="goLoginPage">
            登录查看低价
          </view>

          <view class="flex center" v-if="props.priceRedNum && props.priceRedNum != '0'">
            <text class="text-[#FF4222] mt-[-2rpx] text-[24rpx]">
              比收藏时降¥{{ props.priceRedNum }}
            </text>
          </view>

          <view
            v-if="
              useUserStore()?.travelCatInfo?.betaTester &&
              props.hotelItem?.promotions?.length > 0 &&
              props.currentPageName != 'collection'
            "
            class="bg-[rgba(255,93,21,0.06)] text-[#FF5D15] text-[20rpx] px-[12rpx] py-[8rpx] ellipsis-3 max-w-[94%]"
          >
            {{ props.hotelItem?.promotions.map((item) => item.promotionTypeName)?.join(' | ') }}
          </view>
        </template>
        <template v-else>
          <image
            src="https://hx-mp-res.hitrips.cn/bikecat/sold-out-icon.png"
            mode="scaleToFill"
            class="w-[100rpx] h-[100rpx] mr-[-30rpx]"
          />
          <!-- <view class="pt-[22rpx] text-[28rpx] text-[#999A9F] leading-[34rpx]">该酒店已售罄</view> -->
        </template>
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { useSysStore, useUserStore } from '@/store'
import { CSSProperties } from 'vue'
import { ELongHotelDTO } from '@/service/hotel/hotel.d'
import { getFieldsByCode } from '@/utils'

const isLogined = computed(() => useUserStore().isLogined ?? false)

const props = defineProps<{
  hotelItem?: ELongHotelDTO
  isEdit?: boolean
  customStyle?: CSSProperties
  selectIdx?: number
  priceRedNum?: string
  currentPageName?: string
}>()
import { navigateTo } from '@/utils/navigateTo'
const newStyle = computed(() => {
  const style = {
    padding: '24rpx 30rpx 24rpx 24rpx',
    marginBottom: '30rpx',
    backgroundColor: 'white',
    borderRadius: '30rpx',
  }
  if (props.customStyle) {
    Object.assign(style, props.customStyle)
  }
  return style
})
const goMuseumDetail = () => {
  if (props.isEdit) return
  // if (isLogined.value) {

  // 🔥 总是设置 refreshObj，确保 hotelId 被记录（用于回显时查找）
  useSysStore().refreshObj = {
    idx: props.selectIdx !== undefined ? props.selectIdx : undefined,
    hotelId: props.hotelItem?.hotelId,
    lowRate: undefined,
    status: undefined,
    requestStatus: undefined,
    favorite: undefined,
  }

  useSysStore().isRefreshRp = true
  navigateTo(
    '/pages-sub/hotel/hotel-detail/index',
    {
      lowRate: props.hotelItem?.lowRate,
      hotelId: props.hotelItem?.hotelId,
      parentPageName: props.currentPageName,
    },
    props.currentPageName === 'hotelDetail' ? 'redirectTo' : 'navigateTo',
  )
  // } else {
  //   goLoginPage()
  // }
}

// 登录页
const goLoginPage = () => {
  uni.navigateTo({ url: '/pages/login/index' })
}
</script>
<style lang="scss" scoped>
.bg-tag {
  height: 44rpx;
  background-image: url('https://hx-mp-res.hitrips.cn/bikecat/price-reduction-tag.png');
  background-repeat: no-repeat;
  background-position: 0 0;
  background-size: 100% 42rpx;
}
</style>
