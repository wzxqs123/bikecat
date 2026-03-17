<!--
 * @Author: Czy 1162306744@qq.com
 * @Date: 2026-01-16 09:39:07
 * @LastEditors: Czy 1162306744@qq.com
 * @LastEditTime: 2026-01-19 15:59:03
 * @FilePath: /bikecat/src/pages/login/components/flag-message-box.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <view>
    <wd-popup
      transition="zoom-in"
      v-model="show"
      :close-on-click-modal="true"
      :lazy-render="true"
      custom-class="rounded-[36rpx]"
      :z-index="99"
      :duration="200"
    >
      <view class="box-border w-[624rpx] px-[40rpx] pt-[60rpx] pb-[64rpx]">
        <view>
          <view class="mb-[46rpx] text-center text-[36rpx] hm-medium-500">平台服务协议</view>
          <view class="text-center">
            <text class="text-[#767675] text-[26rpx] text-[28rpx]">
              请阅读并同意嗨行平台的
              <text class="text-[#2F2F2F]" @tap="onPrivacy">《平台服务协议》</text>
            </text>
          </view>
        </view>
        <view class="flex items-center justify-between gap-[36rpx] pt-[48rpx]">
          <wd-button
            type="info"
            :plain="true"
            :hairline="true"
            customClass="!h-[86rpx] !text-[28rpx]"
            @tap="overOperation(false)"
          >
            不同意
          </wd-button>
          <wd-button
            v-if="isDirectLogin"
            customClass="!h-[86rpx] !text-[28rpx]"
            @tap="overOperation(true)"
          >
            同意
          </wd-button>
          <wd-button
            v-else
            customClass="!h-[86rpx] !text-[28rpx]"
            open-type="getPhoneNumber"
            @getphonenumber="getPhoneCode"
            @click="onAgreeAgreement"
          >
            同意
          </wd-button>
        </view>
      </view>
    </wd-popup>
  </view>
</template>
<script lang="ts" setup>
const emit = defineEmits(['onAgreeAgreement', 'onNoAgreeAgreement', 'getPhoneCode'])
const show = ref(false)
const isDirectLogin = ref(true)
const onOpen = (val: boolean = true) => {
  isDirectLogin.value = val
  show.value = true
}
const onClose = () => {
  show.value = false
}
const onPrivacy = () => {
  uni.navigateTo({
    url: '/pages-sub/user-agreement/index',
  })
}
const overOperation = (val: boolean) => {
  if (val) {
    emit('onAgreeAgreement', isDirectLogin.value)
  } else {
    emit('onNoAgreeAgreement')
  }
  onClose()
}
const getPhoneCode = (e) => {
  onClose()
  emit('getPhoneCode', e)
}
defineExpose({
  onOpen,
  onClose,
})
const onAgreeAgreement = () => {
  emit('onAgreeAgreement', isDirectLogin.value)
}
</script>

<style lang="scss" scoped></style>
