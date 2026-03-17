<script setup lang="ts">
import { onLaunch, onShow, onHide } from '@dcloudio/uni-app'
import { getSubMessage } from '@/utils'
import { GetCustomerInfo } from '@/service/customer'
import { useSysStore } from '@/store'

const updateManager = uni.getUpdateManager()
const checkForUpdate = () => {
  updateManager.onCheckForUpdate((res) => {
    if (res && res.hasUpdate) {
      uni.showModal({
        title: '更新提示',
        content: '检测到新版本，是否下载新版本并重启小程序？',
        success: (success) => {
          if (success.confirm) {
            //用户确定下载更新小程序，小程序下载及更新静默进行
            downLoadAndUpdate()
          } else {
            // 若用户点击了取消按钮，二次弹窗，强制更新，如果用户选择取消后不需要进行任何操作，则以下内容可忽略
            uni.showModal({
              title: '温馨提示~',
              content: '本次版本更新涉及到新的功能添加，旧版本无法正常访问的哦~',
              confirmText: '确定更新',
              cancelText: '取消更新',
              success(res) {
                if (res.confirm) {
                  //下载新版本，并重新应用
                  downLoadAndUpdate()
                }
              },
            })
          }
        },
      })
    }
  })
}
const downLoadAndUpdate = () => {
  uni.showLoading({ title: '小程序更新中' })
  // //静默下载更新小程序新版本
  updateManager.onUpdateReady((res) => {
    uni.hideLoading()
    //新的版本已经下载好，调用 applyUpdate 应用新版本并重启
    updateManager.applyUpdate()
  })
  // 更新失败
  updateManager.onUpdateFailed((res) => {
    // 新的版本下载失败
    uni.hideLoading()
    uni.showModal({
      title: '已经有新版本了哟~',
      content: '新版本已经上线啦~，请您删除当前小程序，重新搜索打开哟~',
      showCancel: false,
    })
  })
}
onLaunch(() => {
  uni.onError(function (error) {
    console.error('[Global Error]', error)
    // 可上传到自己的日志服务器
  })
  // document.body.addEventListener(
  //   'touchmove',
  //   function (e) {
  //     e.preventDefault()
  //   },
  //   { passive: false },
  // )
  console.log('App Launch1')

  GetCustomerInfo().then((res) => {
    useSysStore().extUrl = res.data?.kfUrl ?? ''
  })
})
onShow(() => {
  getSubMessage()
  checkForUpdate()
})
onHide(() => {
  console.log('App Hide')
})
</script>

<style lang="scss">
/* stylelint-disable selector-type-no-unknown */
button::after {
  border: none;
}
@font-face {
  font-family: 'HarmonyOS_Sans_Regular';
  font-style: normal;
  font-weight: normal;
  src: url('https://hx-mp-res.hitrips.cn/bikecat/HarmonyOS_Sans_Regular.ttf') format('truetype');
  //  src: url('https://hx-mp-res.hitrips.cn/museum-wechat/ALIBABA_PUHUITI_2.0_55_REGULAR_55_REGULAR.TTF')
  // format('truetype');
}
@font-face {
  font-family: 'HarmonyOS_Sans_Medium';
  font-style: normal;
  font-weight: normal;
  src: url('https://hx-mp-res.hitrips.cn/bikecat/HarmonyOS_Sans_Medium.ttf') format('truetype');
}
@font-face {
  font-family: 'HarmonyOS_Sans_Bold';
  font-style: normal;
  font-weight: normal;
  src: url('https://hx-mp-res.hitrips.cn/bikecat/HarmonyOS_Sans_Bold.ttf') format('truetype');
}
page {
  font-family: 'PingFang SC', 'HarmonyOS_Sans_Regular', sans-serif;
  font-size: 30rpx;
  color: #222; /* 直接设置字体颜色 */
  background-color: #f7f7f7;
}
#app {
  font-family: 'HarmonyOS_Sans_Regular';
}

swiper,
scroll-view {
  flex: 1;
  height: 100%;
  overflow: hidden;
}

image {
  width: 100%;
  height: 100%;
  vertical-align: middle;
}

// 单行省略，优先使用 unocss: text-ellipsis
.ellipsis {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

// 两行省略
.ellipsis-2 {
  display: -webkit-box;
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

// 三行省略
.ellipsis-3 {
  display: -webkit-box;
  overflow: hidden;
  text-overflow: ellipsis;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}

.ellipsis-4 {
  display: -webkit-box !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  -webkit-line-clamp: 4 !important;
  -webkit-box-orient: vertical !important;
}

.no-scrollbar::-webkit-scrollbar {
  display: none; /* 对于Chrome, Safari和Opera */
}

.no-scrollbar {
  -ms-overflow-style: none; /* 对于IE和Edge */
  scrollbar-width: none; /* 对于Firefox */
}
</style>
