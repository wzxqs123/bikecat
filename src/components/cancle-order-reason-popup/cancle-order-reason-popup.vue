<template>
  <wd-popup
    v-model="cancleReasonPopupShow"
    closable
    position="bottom"
    custom-class="w-[full] h-[800rpx] rounded-tl-[40rpx] rounded-tr-[40rpx] line-height-[44rpx] relative flex flex-col justify-between"
  >
    <view class="px-[32rpx]">
      <view class="text-[#333333] text-[30rpx] font-bold text-center mt-[48rpx] mb-[30rpx]">
        取消原因
      </view>

      <view class="flex items-center mb-[32rpx]">
        <wd-icon color="#00D7E5" name="check-circle" size="32rpx"></wd-icon>
        <text class="text-[30rpx] pl-[8rpx] color-[#00D7E5] font-bold">取消成功</text>
      </view>
      <view class="flex justify-between items-center mb-[32rpx]">
        <text class="text-[26rpx] font-bold color-[#333333]">取消原因</text>
        <text class="text-[24rpx] font-bold color-[#666666]">{{ cancelCause ?? '-' }}</text>
      </view>
      <text class="text-[26rpx] font-bold color-[#333333]">备注</text>
      <wd-textarea
        v-model="desc"
        placeholder=""
        disabled
        custom-textarea-container-class="custom-textarea !bg-[#F7F7F7]"
        custom-class=" !bg-[#F7F7F7] rounded-[20rpx] !mt-[32rpx]"
      />
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
const props = defineProps<{
  cancelCause: string
  cancelDesc: string
}>()

const desc = ref('')

watchEffect(() => {
  desc.value = props.cancelDesc
})

const cancleReasonPopupShow = ref(false)

const showPopup = () => {
  cancleReasonPopupShow.value = true
}

defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped></style>
