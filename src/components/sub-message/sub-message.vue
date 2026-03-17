<!--
 * @Author: Czy
 * @Date: 2024-12-23 09:55:32
 * @FilePath: /bikecat/src/components/sub-message/sub-message.vue
 *  
-->
<template>
  <wd-overlay :show="show" @click="closeModal" lockScroll>
    <view class="h-full flex justify-center items-center w-full">
      <view
        class="flex !bg-[#fff] flex-col w-auto rounded-[36rpx] justify-center items-center relative text-[28rpx] leading-[39rpx] px-[40rpx] py-[64rpx] box-border mx-[63rpx]"
      >
        <view class="text-[36rpx] leading-[42rpx] mb-[47rpx]">订单取消通知</view>

        <!-- 消息列表 -->
        <scroll-view scroll-y class="max-h-[560rpx] w-full">
          <view
            v-for="(item, index) in cancelMessageList"
            :key="index"
            class="bg-[#F4F6FC] w-full box-border flex p-[24rpx] rounded-[24rpx] border-solid border-[#D8D8D8] border-[2rpx]"
            :class="{ 'mt-[20rpx]': index > 0 }"
          >
            <image
              :src="item?.hotelImageUrl"
              mode="aspectFill"
              class="w-[160rpx] h-[204rpx] rounded-[9rpx]"
            />

            <view class="ml-[20rpx] text-[#555555] lh-[34rpx] text-[24rpx]">
              <view class="text-[30rpx] ellipsis-2 text-[#222222] text-[30rpx]">
                {{ item?.hotelName || '-' }}
              </view>

              <view class="mt-[8rpx] ellipsis-1">{{ item?.showRoomName || '-' }}</view>
              <view class="mt-[8rpx]">
                {{ item?.arrivalDate || '-' }} ~
                {{ item?.hourlyRoom ? item?.arrivalDate : item?.departureDate || '-' }}
              </view>

              <view class="mt-[8rpx]" v-if="item?.hourlyRoom">
                {{ item?.numberOfRooms || '-' }}间 共{{ item?.stayTime || '-' }}小时
              </view>
              <view class="mt-[8rpx]" v-else>
                {{ item?.numberOfRooms || '-' }}间{{ item?.numberOfNights || '-' }}晚
              </view>
            </view>
          </view>
        </scroll-view>

        <view class="flex justify-between items-center mt-[40rpx]" @click.stop="">
          <wd-button
            block
            plain
            hairline
            custom-class="!h-[96rpx] !border-[2rpx] !text-lg !w-[254rpx] !bg-[#fff] !text-[#767675]"
            type="info"
            @click="closeModal"
          >
            返回
          </wd-button>

          <wd-button
            block
            custom-class="!h-96rpx !text-lg !w-[254rpx] ml-[36rpx]"
            @click="goDetail"
            custom-style="box-shadow: 0rpx 18rpx 45rpx -13rpx rgba(0,215,229,0.5);"
          >
            去查看
          </wd-button>
        </view>
      </view>
    </view>
  </wd-overlay>
</template>

<script lang="ts" setup>
import { useOrderStore } from '@/store/index'
import { navigateTo } from '@/utils/navigateTo'

const orderStore = useOrderStore()

const show = ref(false)

const cancelMessageList = computed(() => {
  return orderStore.subMessageData?.cancelMessageList || []
})

const openMessage = () => {
  show.value = true
}

const goDetail = () => {
  closeModal()
  navigateTo('/pages-sub/my-order/index', { type: 4 }, 'reLaunch')
}

const closeModal = () => {
  orderStore.showSubMessage = false
  show.value = false
}

watch(
  () => orderStore.showSubMessage,
  () => {
    if (orderStore.showSubMessage) {
      openMessage()
    } else {
      closeModal()
    }
  },
  { deep: true },
)
</script>

<style lang="scss" scoped>
:deep(.wd-message-box__body) {
  color: red;
  background: red !important;
}
</style>
