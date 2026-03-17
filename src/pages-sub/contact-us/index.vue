<!--
 * @Author: Czy
 * @Date: 2025-01-20 09:53:47
 * @FilePath: /bikecat/src/pages-sub/contact-us/index.vue
 *  
-->
<route lang="json5" type="page">
{
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '',
  },
}
</route>

<template>
  <fly-navbar title="嗨行旅游" returnButColorClass="text-[#000]" textColor="#000" />

  <view class="w-full h-[100vh] consultant-bac">
    <view class="consultant-qrcode-wrap">
      <image
        :show-menu-by-longpress="true"
        src="https://hx-mp-res.hitrips.cn/bikecat/contact-qrcode.png"
        mode="scaleToFill"
        class="consultant-qrcode"
      />
    </view>
  </view>
</template>

<script lang="ts" setup></script>

<style lang="scss" scoped>
.consultant-bac {
  background: url('https://hx-mp-res.hitrips.cn/museum-wechat/consultant-bac-2.png') 0 0 no-repeat;

  background-size: 100% 100%;
}
.consultant-qrcode-wrap {
  position: relative;
  top: 540rpx;
  left: 0;
  width: 100vw;
  text-align: center;
  .consultant-qrcode {
    width: 410rpx;
    height: 410rpx;
  }
}
</style>
