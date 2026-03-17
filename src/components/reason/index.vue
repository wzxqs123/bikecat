<!--
 * @Author: Czy
 * @Date: 2024-09-29 16:16:19
 * @FilePath: /museum-wechat/src/components/reason/index.vue
 *  
-->
<template>
  <view class="pt-[32rpx] pb-[4rpx] px-[24rpx] bg-white rounded-[20rpx] mb-[24rpx]">
    <view class="mb-[32rpx] font-bold text-[30rpx] flex items-center">
      <view class="mr-[6rpx]">取消原因</view>
      <view class="text-[#F05656]">*</view>
    </view>
    <wd-radio-group v-model="reasonCheck" shape="dot" inline>
      <wd-radio
        v-for="item in reasonOptions"
        :key="item.value"
        :value="item.value"
        custom-class="!w-full !text-left mb-[28rpx] pl-[16rpx]"
      >
        {{ item.label }}
      </wd-radio>
    </wd-radio-group>
  </view>
  <view class="rounded-[20rpx] bg-white py-[32rpx] px-[24rpx]">
    <view class="text-[30rpx] font-bold mb-[32rpx]">补充描述</view>
    <wd-textarea
      v-model="desc"
      :maxlength="200"
      clearable
      show-word-limit
      placeholder="请输入问题描述~"
      custom-textarea-container-class="custom-textarea !bg-[#F7F7F7]"
      custom-class=" !bg-[#F7F7F7] rounded-[20rpx]"
    />
  </view>
  <wd-toast />
</template>

<script setup lang="ts">
import { useToast } from 'wot-design-uni'
const toast = useToast()

const reasonCheck = ref('')
const desc = ref('')
const emit = defineEmits(['submit'])

onMounted(() => {
  reasonCheck.value = ''
  desc.value = ''
})

const reasonOptions = [
  {
    label: '我不想去了、个人原因无法出行',
    value: '我不想去了、个人原因无法出行',
  },
  {
    label: '需更改出行日期',
    value: '需更改出行日期',
  },
  {
    label: '计划有变不去了',
    value: '计划有变不去了',
  },
  {
    label: '其他原因',
    value: '其他原因',
  },
]

const handleSubmit = () => {
  if (!reasonCheck.value) {
    toast.show('取消原因不能为空')
    return
  }
  emit('submit', { cancelReasonType: reasonCheck.value, cancelReasonContent: desc.value })
}

defineExpose({
  handleSubmit,
})
</script>

<script lang="ts">
export default {
  options: {
    styleIsolation: 'shared',
  },
}
</script>

<style lang="scss">
//
:deep(.custom-textarea) {
  .wd-textarea__count {
    background: #f7f7f7 !important;
  }
}
</style>
