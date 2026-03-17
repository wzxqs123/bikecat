<!--
 * @Author: Czy
 * @Date: 2025-01-20 09:53:47
 * @FilePath: /bikecat/src/pages-sub/hotel/hotel-fill-order/components/name-fill-info-popup.vue
 *  
-->
<template>
  <wd-popup
    v-model="popupShow"
    position="bottom"
    :z-index="99"
    :close-on-click-modal="props.maskClosable"
    :safe-area-inset-bottom="true"
    custom-style="max-height: 60vh"
    custom-class="w-[full] rounded-t-[24rpx] bg-[#fff] px-[30rpx]"
  >
    <view class="pb-[40rpx]">
      <view
        class="flex items-center justify-center relative pt-[40rpx] mb-[50rpx] text-[36rpx] text-[#2F2F2F] hm-medium font-[500]"
      >
        <text>住客姓名填写说明</text>
        <view class="absolute right-[6rpx] top-[36rpx]" @tap="closePopup">
          <image
            class="w-[36rpx] h-[36rpx] block"
            src="https://hx-mp-res.hitrips.cn/museum-wechat/close-icon.png"
            mode="scaleToFill"
          />
        </view>
      </view>
      <view class="mb-[24rpx] text-26rpx text-[#767675] leading-[40rpx]">
        预订国内酒店需按住客办理入住时所持的身份证件，正确填写住客姓名。
      </view>
      <view
        v-for="(item, index) in textCon"
        :key="index"
        class="text-26rpx text-[#767675] leading-[40rpx]"
      >
        {{ item }}
      </view>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
const emit = defineEmits(['onSuccess'])
const props = withDefaults(
  defineProps<{
    maskClosable?: boolean
  }>(),
  {
    maskClosable: true,
  },
)
const popupShow = ref(false)
const textCon = ref([
  '1、中文姓名中不能包含英文字母;',
  '2、英文姓和名需用“/”隔开，如Jack/Lee;',
  '3、预订多个房间时请填写多个不同住客姓名。',
])

const showPopup = () => {
  popupShow.value = true
}
const closePopup = () => {
  popupShow.value = false
}

defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped>
// .show-dot {
//   position: relative;
//   display: inline-block;
//   padding-left: 16rpx;
//   margin-bottom: 12rpx;
//   font-size: 24rpx;
//   &::after {
//     position: absolute;
//     top: 15rpx;
//     left: 0;
//     width: 6rpx;
//     height: 6rpx;
//     content: '';
//     background: #333333;
//     border-radius: 6rpx;
//   }
// }
</style>
