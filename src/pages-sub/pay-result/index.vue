<!--
 * @Author: Czy
 * @Date: 2024-09-19 18:36:15
 * @FilePath: /bikecat/src/pages-sub/pay-result/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '支付结果',
  },
}
</route>

<template>
  <view
    class="w-auto bg-[#fff] px-[32rpx] pt-[88rpx] pb-[48rpx] mx-[32rpx] rounded-[20rpx] mt-[32rpx] flex flex-col items-center"
  >
    <!-- <image
      src="https://hx-mp-res.hitrips.cn/museum-wechat/confirm.png"
      mode="aspectFit"
      class="w-[96rpx] h-[96rpx]"
    /> -->
    <wd-icon name="check-circle-filled" size="80rpx" color="#00D7E5"></wd-icon>
    <text class="text-[32rpx] font-700 mt-[50rpx] mb-[28rpx] text-[#333]">支付成功</text>
    <text class="color-[#666666] text-[22rpx]">可以在“我的订单”查看</text>

    <view class="flex items-center justify-between mt-[52rpx] w-full mx-[32rpx]">
      <wd-button
        block
        custom-class="!w-1/2 mx-[15rpx]"
        size="large"
        type="info"
        @click="goPath('/pages-sub/my-order/index', 'reLaunch')"
      >
        查看订单
      </wd-button>
      <wd-button
        block
        custom-class="!bg-[#00D7E5] !w-1/2 mx-[15rpx]"
        size="large"
        @click="goPath('/pages/index/index', 'switchTab')"
      >
        返回首页
      </wd-button>
      <!-- <view @click="onSubscribe">onSubscribe</view> -->
    </view>
  </view>
</template>

<script lang="ts" setup>
import { navigateTo } from '@/utils/navigateTo'
import { useToast } from 'wot-design-uni'
import { GetOrderInfo } from '@/service/order/order'
const toast = useToast()
const query = defineProps<{ isProxyBooking: string; orderId?: string }>()
const activateCode = ref()
const usesNum = ref()
const goPath = async (url: string, type: any) => {
  if (query.isProxyBooking === 'true') {
    await onSubscribe()
  }
  navigateTo(url, null, type)
}
const getDetail = () => {
  GetOrderInfo({ orderId: query.orderId }).then((res) => {
    const { activationCode, usesRemainingNum } = res.data
    activateCode.value = activationCode
    usesNum.value = usesRemainingNum
  })
}
const onSubscribe = () => {
  return new Promise((resolve, reject) => {
    uni.getSetting({
      withSubscriptions: true,
      success(res) {
        console.log(res, '订阅信息', res.subscriptionsSetting)
        if (!res.subscriptionsSetting.mainSwitch) {
          uni.showModal({
            title: '您未开启消息订阅',
            content: '为了给您提供更好的服务，请您授权消息订阅',
            success: (res2) => {
              if (res2.confirm) {
                uni.openSetting({
                  success(res) {
                    console.log('打开设置页', res.authSetting)
                    // eslint-disable-next-line prefer-promise-reject-errors
                    reject()
                  },
                })
              } else {
                resolve(true)
                // eslint-disable-next-line prefer-promise-reject-errors
              }
            },
          })
        } else {
          uni.requestSubscribeMessage({
            tmplIds: [
              'l9ADb0Hhj8H8cviKru0iXHr1deUJJNdjF7Gn44YW7XE',
              'lcpIpUziwiAecSQkiC4nYcY46rmsquQ0UrM3zQ6wcOU',
            ],
            success(res: any) {
              console.log('requestSubscribeMessage 订阅信息', res)
              if (
                res?.lcpIpUziwiAecSQkiC4nYcY46rmsquQ0UrM3zQ6wcOU === 'accept' ||
                res?.l9ADb0Hhj8H8cviKru0iXHr1deUJJNdjF7Gn44YW7XE === 'accept'
              ) {
                // 用户点击确定后
                console.log('用户订阅点击确定按钮')
                // toast.show('订阅消息 成功')
                resolve(true)
                // 后端接口
              } else {
                console.log('拒绝，不会再弹出弹框 只能去设置页膝盖')
                uni.showModal({
                  title: '您未开启消息订阅',
                  content: '为了给您提供更好的服务，请您授权消息订阅',
                  success: (res2) => {
                    if (res2.confirm) {
                      uni.openSetting({
                        success(res) {
                          console.log('打开设置页', res.authSetting)
                          // eslint-disable-next-line prefer-promise-reject-errors
                          reject()
                        },
                      })
                    } else {
                      resolve(true)
                      // eslint-disable-next-line prefer-promise-reject-errors
                    }
                  },
                })
              }
            },
            fail(errMessage) {
              // toast.show('订阅消息 失败')
              console.log('订阅消息 失败 ', errMessage)
            },
            complete(errMessage) {
              console.log('成功 失败都执行 ', errMessage)
            },
          })
        }
      },
    })
  })
}

// 复制
const handleCopy = () => {
  uni.setClipboardData({
    data: activateCode.value, // 要被复制的内容
    success: () => {
      // 复制成功的回调函数
      uni.showToast({
        // 提示
        title: '复制成功',
        icon: 'none',
      })
    },
  })
}
onShow(() => {
  // 语音包订单查询订单详情
  if (query?.orderId) {
    getDetail()
  }
})
</script>

<style lang="scss" scoped>
//
</style>
