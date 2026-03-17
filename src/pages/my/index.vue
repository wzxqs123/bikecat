<!--
 * @Author: Czy
 * @Date: 2024-09-18 13:44:22
 * @FilePath: /bikecat/src/pages/my/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'tabbar',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '我的',
  },
}
</route>

<template>
  <view :style="{ minHeight: minHeight + 'px' }" class="bg-[#F8F8FA]" v-show="!showSkeleton">
    <fly-navbar title="个人中心" textColor="#000" />
    <view class="h-[515rpx] w-full bg-custom-gradient">
      <view class="flex pt-[200rpx] items-center gap-[30rpx]" @tap="goLogin">
        <image
          :src="profilePhoto || 'https://hx-mp-res.hitrips.cn/museum-wechat/avatar.png'"
          class="w-[110rpx] h-[110rpx] rounded-full ml-[30rpx]"
        ></image>
        <view class="flex justify-between items-center flex-1 pr-[48rpx]">
          <view>
            <view class="text-[36rpx] hm-medium-500 color-[#222222] leading-[42rpx]">
              {{ isLogined ? nickname : '登录/注册' }}
            </view>
            <view class="text-[26rpx] text-[#595959] mt-[4rpx]" v-if="!isLogined">
              登录嗨行旅游，订酒店不发愁！
            </view>
          </view>

          <wd-icon name="arrow-right" size="34rpx"></wd-icon>
        </view>
      </view>

      <view class="flex justify-around items-center mt-[60rpx]">
        <view
          class="flex-1 flex flex-col items-center"
          v-for="(item, index) in orderType"
          :key="index"
          @click="viewOrder(item.type)"
        >
          <template v-if="item.type === 2 || item.type === 1">
            <wd-badge :modelValue="item.type === 2 ? doingOrderTotal : payingOrderTotal" :max="99">
              <image :src="item.icon" class="w-[44rpx] h-[44rpx]"></image>
            </wd-badge>
          </template>
          <template v-else>
            <image :src="item.icon" class="w-[44rpx] h-[44rpx]"></image>
          </template>
          <text class="mt-[16rpx] text-[26rpx] text-[#2F2F2F] leading-[28rpx]">
            {{ item.name }}
          </text>
        </view>
        <image
          src="https://hx-mp-res.hitrips.cn/museum-wechat/all-order-left.png"
          class="w-[12rpx] h-[106rpx]"
        ></image>
        <view class="flex-1 flex flex-col items-center" @click="viewOrder(0)">
          <image
            src="https://hx-mp-res.hitrips.cn/museum-wechat/order-all.png"
            class="w-[44rpx] h-[44rpx]"
          ></image>
          <text class="mt-[16rpx] text-[26rpx] text-[#2F2F2F] leading-[28rpx]">全部订单</text>
        </view>
      </view>
    </view>

    <view class="mx-[24rpx] mb-[20rpx] mt-[0rpx] w-auto" @click="goContact">
      <wd-img
        width="702rpx"
        height="150rpx"
        mode="aspectFill"
        src="https://hx-mp-res.hitrips.cn/bikecat/my-guanjia2.png"
      ></wd-img>
    </view>

    <view class="flex flex-col mx-[24rpx] bg-white rounded-[20rpx]">
      <view
        class="flex justify-between items-center box-border h-[100rpx] px-[24rpx]"
        v-for="(item, index) in commonFunction"
        :key="index"
        @click="handleCommon(item.url)"
      >
        <view
          class="hm-medium font-500 text-[30rpx] text-[#222222] leading-[35rpx] flex items-center gap-[16rpx]"
        >
          <image :src="item.icon" mode="scaleToFill" class="w-[40rpx] h-[40rpx]" />
          {{ item.name }}
        </view>
        <wd-icon name="arrow-right" size="26rpx" color="#999A9F"></wd-icon>
      </view>
    </view>

    <!-- <login-toolbar :isLogined="isLogined" /> -->
  </view>
  <MySkeleton v-show="showSkeleton" />
</template>

<script lang="ts" setup>
// 是否登录
import { GetAppUserInfo } from '@/service/user/user'
import { useUserStore } from '@/store'
import { navigateTo } from '@/utils/navigateTo'
import { GetMyOrder } from '@/service/order/order'
import MySkeleton from './my-skeleton.vue'
const { safeArea } = uni.getWindowInfo()
const minHeight = ref(safeArea?.bottom - 50)
const isLogined = computed(() => useUserStore().isLogined ?? false)
const profilePhoto = ref('') // 头像
const nickname = ref('') //  昵称
const orderType = [
  {
    name: '待支付',
    icon: 'https://hx-mp-res.hitrips.cn/museum-wechat/order-obligation.png',
    type: 1,
  },
  {
    name: '待出行',
    icon: 'https://hx-mp-res.hitrips.cn/museum-wechat/order-waitToTravel.png',
    type: 2,
  },
  {
    name: '已完成',
    icon: 'https://hx-mp-res.hitrips.cn/museum-wechat/order-completed.png',
    type: 3,
  },
  {
    name: '已取消',
    icon: 'https://hx-mp-res.hitrips.cn/museum-wechat/order-canceled.png',
    type: 4,
  },
]

const commonFunction = [
  {
    name: '常用信息',
    icon: 'https://hx-mp-res.hitrips.cn/bikecat/my-commonly-used.png',
    url: '/pages/travelers/index',
  },
  {
    name: '我的收藏',
    icon: 'https://hx-mp-res.hitrips.cn/bikecat/my-collect.png',
    url: '/pages-sub/collection/index',
  },
  {
    name: '设置',
    icon: 'https://hx-mp-res.hitrips.cn/bikecat/my-setting.png',
    url: '/pages/set-up/index',
  },
  // {
  //   name: '联系客服',
  //   icon: 'https://hx-mp-res.hitrips.cn/museum-wechat/service.png',
  //   url: '/pages-sub/contact-us/index',
  // },
]
const showSkeleton = ref(true)
// 待出行订单总数
const doingOrderTotal = ref(0)
// 待支付订单总数
const payingOrderTotal = ref(0)

const getUserInfoData = () => {
  GetAppUserInfo()
    .then((res) => {
      profilePhoto.value = res.data?.profilePhoto || ''
      nickname.value = res.data?.nickname || ''
    })
    .finally(() => (showSkeleton.value = false))
}

const goLogin = () => {
  if (isLogined.value) return uni.navigateTo({ url: '/pages/set-up/index' })
  useUserStore().judgeLogin()
}
const viewOrder = (type?: number) => {
  useUserStore().judgeLogin(() => {
    uni.navigateTo({ url: `/pages-sub/my-order/index?type=${type}` })
  })
}

const handleCommon = (url: string) => {
  useUserStore().judgeLogin(() => {
    uni.navigateTo({ url })
  })
}
const goContact = () => {
  navigateTo('/pages-sub/contact-us/index')
}
// 获取待出行订单总数
const getDoingOrder = () => {
  GetMyOrder({
    pageNum: 1,
    pageSize: 10,
    status: 'DOING',
  }).then((res) => {
    doingOrderTotal.value = res.total ?? 0
  })
}
// 获取待支付订单总数
const getPaying = () => {
  GetMyOrder({
    pageNum: 1,
    pageSize: 10,
    status: 'PAYING',
  }).then((res) => {
    payingOrderTotal.value = res.total ?? 0
  })
}
onShow(() => {
  if (isLogined.value) {
    getUserInfoData()
    getDoingOrder()
    getPaying()
  } else {
    setTimeout(() => {
      showSkeleton.value = false
    }, 600)
  }
})
</script>

<style lang="scss" scoped>
.bg-custom-gradient {
  background: url('https://hx-mp-res.hitrips.cn/museum-wechat/my-custom-bg.png') 0 0 no-repeat;
  background-size: 100%;
}
</style>
