<!--
 * @Author: Czy 1162306744@qq.com
 * @Date: 2025-12-26 18:41:59
 * @LastEditors: Czy 1162306744@qq.com
 * @LastEditTime: 2025-12-29 10:26:53
 * @FilePath: /bikecat/src/components/cancel-result-popup/index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<!--
 * @Description: 订单取消结果弹窗组件
-->
<template>
  <wd-popup
    v-model="visible"
    :close-on-click-modal="false"
    custom-style="background: transparent; width: 100%;"
    position="bottom"
  >
    <view
      class="relative mx-auto w-[686rpx] bg-white rounded-[24rpx] px-[40rpx] pt-[60rpx] pb-[40rpx] flex flex-col items-center"
    >
      <!-- 装饰图片 -->
      <image
        :src="
          type === 'success'
            ? 'https://hx-mp-res.hitrips.cn/bikecat/cancel-success.png'
            : 'https://hx-mp-res.hitrips.cn/bikecat/cancel-fail.png'
        "
        class="top-[80rpx] right-[80rpx] w-[262rpx] h-[168rpx]"
        mode="aspectFit"
      />

      <!-- 图标 -->
      <!-- <view
        class="w-[120rpx] h-[120rpx] rounded-full flex items-center justify-center mb-[40rpx]"
        :class="type === 'success' ? 'bg-[#00D7A3]' : 'bg-[#FF6A3B]'"
      >
        <wd-icon :name="type === 'success' ? 'check' : 'close'" size="60rpx" color="#fff"></wd-icon>
      </view> -->

      <!-- 标题 -->
      <view class="text-[36rpx] text-[#2F2F2F] font-600 mb-[20rpx] text-center">
        {{ type === 'success' ? '订单取消成功' : '订单取消失败' }}
      </view>

      <!-- 描述 -->
      <view class="text-[28rpx] text-[#767675] mb-[60rpx] text-center leading-[40rpx]">
        {{ description }}
      </view>

      <!-- 按钮组 -->
      <view class="w-full flex gap-[20rpx]">
        <wd-button
          plain
          hairline
          custom-style="background: #fff; color: #2F2F2F; height: 88rpx; border-radius: 101rpx; font-size: 32rpx; flex: 1;"
          @click="handleBack"
        >
          返回
        </wd-button>
        <wd-button
          custom-style="background: #FF6A3B; color: #fff; border: none; height: 88rpx; border-radius: 101rpx; font-size: 32rpx; flex: 1;"
          @click="handleAction"
        >
          {{ type === 'success' ? '再次预定' : '联系客服' }}
        </wd-button>
      </view>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
interface Props {
  modelValue: boolean
  type: 'success' | 'error'
  description?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  type: 'success',
  description: '晚订可能涨价或无房，快去重新预订吧',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  back: []
  action: []
}>()

const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})

const handleBack = () => {
  emit('back')
}

const handleAction = () => {
  emit('action')
}
</script>

<style lang="scss" scoped>
// 无需额外样式，全部使用原子化CSS
</style>
