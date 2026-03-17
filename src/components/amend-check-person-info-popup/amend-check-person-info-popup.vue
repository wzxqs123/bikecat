<!--
 * @Author: Czy
 * @Date: 2024-10-22 18:12:59
 * @FilePath: /museum-wechat/src/components/amend-check-person-info-popup/amend-check-person-info-popup.vue
 *  
-->
<!-- 修改入住人弹窗 -->
<template>
  <wd-popup
    v-model="amendOrderInfoPopupShow"
    closable
    position="bottom"
    custom-class="w-[full] min-h-[600rpx] rounded-tl-[40rpx] rounded-tr-[40rpx] line-height-[44rpx] relative flex flex-col justify-between"
  >
    <view class="px-[32rpx]">
      <view class="text-[#333333] text-[30rpx] font-bold text-center mt-[48rpx] mb-[30rpx]">
        修改信息
      </view>
      <text class="text-[26rpx] font-600 leading-[38rpx] my-[32rpx] inline-block">入住人信息</text>
      <wd-form ref="form" :model="travelersList">
        <wd-cell-group border v-for="(model, idx) in travelersList" :key="idx">
          <wd-input
            label="住客姓名"
            label-width="100px"
            prop="fullName"
            clearable
            v-model="model.fullName"
            custom-class="!px-[0]"
            placeholder="请输入住客姓名"
          />
          <wd-input
            label="联系方式"
            label-width="100px"
            prop="phone"
            clearable
            v-model="model.phone"
            custom-class="!px-[0]"
            placeholder="请输入联系方式"
            v-if="idx == travelersList.length - 1"
          />
        </wd-cell-group>
        <view class="my-[30rpx]">
          <wd-button type="primary" size="large" @click="handleSubmit" block>
            确认修改入住信息
          </wd-button>
        </view>
      </wd-form>
      <!-- 底部安全区 -->
      <wd-gap safe-area-bottom height="0"></wd-gap>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
// defineProps<{
//   refundStatus: string

// }>()
import { UpdateTravelers } from '@/service/hotel/hotel'
// const model = reactive<{
//   value1: string
//   value2: string
// }>({
//   value1: '',
//   value2: '',
// })

const form = ref()
const emit = defineEmits(['refuseOrder'])

const amendOrderInfoPopupShow = ref(false)
const travelersList = ref<any>([])
const showPopup = (e) => {
  travelersList.value = e
  amendOrderInfoPopupShow.value = true
}

const handleSubmit = () => {
  // 确认修改入住信息

  let phone = travelersList.value[travelersList.value.length - 1].phone
  travelersList.value.map((item) => (item.phone = phone))
  UpdateTravelers({ orderId: query.id, travelersList: travelersList.value }).then((res) => {
    // uni.navigateBack()
    amendOrderInfoPopupShow.value = false
    emit('refuseOrder')
  })
}
const query = defineProps<{
  id?: string
}>()

defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped></style>
