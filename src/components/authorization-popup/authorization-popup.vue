<!--
 * @Author: Czy
 * @Date: 2025-01-11 15:49:54
 * @FilePath: /museum-wechat/src/components/authorization-popup/authorization-popup.vue
 *  
-->
<template>
  <wd-overlay
    :zIndex="999"
    :show="useSysStore().authorizationPopup"
    @click="useSysStore().authorizationPopup = false"
  >
    <view class="wrapper">
      <view class="block" @click.stop="">
        <view class="text-[36rpx] font-bold text-[#2F2F2F]">请求授权当前位置</view>
        <view class="text-[30rpx] mt-[40rpx] mb-[64rpx]">需要获取您的地理位置，请确认授权</view>

        <wd-button
          block
          custom-class="!h-100rpx !text-lg !w-[520rpx]"
          custom-style="box-shadow: 0rpx 18rpx 45rpx -13rpx #00D7E5;"
          @click="openSetting"
        >
          确定
        </wd-button>

        <view
          class="text-[#999A9F] text-[28rpx] mt-[40rpx]"
          @click="useSysStore().authorizationPopup = false"
        >
          暂不授权
        </view>
      </view>
    </view>
  </wd-overlay>
</template>

<script lang="ts" setup>
//
import { useSysStore } from '@/store'

const emit = defineEmits<{
  (e: 'refreshLocation'): void
}>()
import { useOrderStore } from '@/store/index'

// 打开弹窗只需要 useSysStore().authorizationPopup = true
const openSetting = () => {
  uni.openSetting({
    success(res) {
      useSysStore().authorizationPopup = false
      if (res.authSetting['scope.userLocation']) {
        emit('refreshLocation')
      } else {
        setTimeout(() => {
          // useOrderStore().showPostionModal = true
          // uni.showToast({
          //   icon: 'none',
          //   title: `请开启手动定位后重试`,
          // })
        }, 500)
      }
    },
    fail(err) {
      console.log('唤醒失败', err)
    },
  })
}
</script>

<style lang="scss" scoped>
//
.wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}

.block {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 624rpx;
  height: 492rpx;

  background: url('https://hx-mp-res.hitrips.cn/museum-wechat/location-bg.png') 0 0 no-repeat;
  background-color: #fff;
  background-size: contain;
  border-radius: 36rpx 36rpx 36rpx 36rpx;
}
</style>
