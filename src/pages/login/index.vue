<!--
 * @Author: Czy
 * @Date: 2024-08-14 10:52:36
 * @FilePath: /bikecat/src/pages/login/index.vue
 *  
-->
<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '登录/注册',
    navigationStyle: 'custom',
  },
}
</route>

<template>
  <fly-navbar
    v-if="props.isShowNav"
    title="授权登录"
    textColor="#000"
    returnButColorClass="text-[#000]"
  />
  <view class="pt-[290rpx] text-center flex flex-col h-screen relative customBg box-border">
    <image
      src="https://hx-mp-res.hitrips.cn/museum-wechat/logo-icon2.png"
      mode="aspectFit"
      class="mx-auto w-[105rpx] h-[75rpx]"
    />
    <template v-if="isOldAccount">
      <view class="text-[50rpx] mt-[36rpx] font-bold">{{ oldAccountData.lastLoginPhone }}</view>
    </template>
    <template v-else>
      <image
        src="https://hx-mp-res.hitrips.cn/museum-wechat/login-tit.png"
        mode="aspectFit"
        class="mx-auto w-[195rpx] h-[44rpx] mt-[45rpx] mb-[16rpx]"
      />
      <text class="color-[#767675] text-[30rpx]">"登录嗨行旅游，订酒店不发愁！"</text>
    </template>

    <!-- <template> -->
    <!-- open-type="getPhoneNumber"
          @getphonenumber="getPhoneCode" -->
    <view class="relative mt-90rpx mb-[78rpx] !w-560rpx !h-100rpx mx-auto" v-if="!isOldAccount">
      <wd-button
        block
        custom-class="!h-100rpx !text-lg"
        custom-style="box-shadow: 0rpx 18rpx 45rpx -13rpx rgba(0,215,229,0.5)"
        open-type="getPhoneNumber"
        @getphonenumber="getPhoneCode"
      >
        手机号快捷登录
      </wd-button>
      <view
        class="!w-560rpx !h-100rpx absolute top-0 left-0 z-99"
        v-if="!agreeFlag"
        @click="phoneLogin"
      ></view>
    </view>

    <view class="relative mt-90rpx mb-[78rpx] !w-560rpx !h-100rpx mx-auto" v-else>
      <wd-button
        block
        custom-class="!h-100rpx !text-lg"
        custom-style="box-shadow:0rpx 18rpx 45rpx -13rpx rgba(0,215,229,0.5)"
        @click="oldPhoneLogin"
      >
        立即登录
      </wd-button>
      <view
        class="bg-[#FF8F1F] py-[6rpx] text-[24rpx] text-[#fff] absolute top-[-20rpx] right-[0rpx] px-[16rpx] rounded-[132rpx] border border-[#fff] border-solid"
      >
        上次登录过
      </view>
      <!-- <view class="text-[#767675] mt-[50rpx]" >
       
      </view> -->
      <view class="relative mt-[20rpx]">
        <wd-button
          block
          custom-class="!text-[#767675]"
          open-type="getPhoneNumber"
          @getphonenumber="getPhoneCode"
          type="text"
        >
          使用其他手机号码登录
        </wd-button>
        <view
          class="!w-full !h-50rpx absolute top-0 left-0 z-99"
          v-if="!agreeFlag"
          @click="phoneLogin(false)"
        ></view>
      </view>
    </view>

    <wd-checkbox
      v-model="agreeFlag"
      size="large"
      custom-class="absolute left-[60rpx] bottom-[100rpx]"
    >
      <view
        class="color-[#9E9E9E] text-[22rpx] w-[600rpx] text-left text-wrap pt-[30rpx]"
        style="white-space: normal"
      >
        我已阅读同意
        <text class="color-[#2F2F2F]" @click.stop="onPrivacy">《平台服务协议》</text>
        ，如果您的手机未注册，登录的时候将为您自动注册
      </view>
      <!-- 我已经阅读并同意
     -->
    </wd-checkbox>
    <!-- </template> -->

    <FlagMessageBox
      ref="flagMessageBoxRef"
      @onAgreeAgreement="onAgreeAgreement"
      @onNoAgreeAgreement="onNoAgreeAgreement"
      @getPhoneCode="getPhoneCode"
    ></FlagMessageBox>
  </view>
  <wd-overlay :show="showLoading" @click="showLoading = false">
    <view class="flex h-100% items-center justify-center">
      <image
        src="https://hx-mp-res.hitrips.cn/museum-wechat/pay-loading.gif"
        mode="scaleToFill"
        class="w-[100rpx] h-[100rpx]"
      />
    </view>
  </wd-overlay>
  <zero-privacy onNeed position="bottom" color="#FFD832" />
</template>

<script lang="ts" setup>
import { useMessage, useToast } from 'wot-design-uni'
import { useUserStore } from '@/store'
import { GetAppUserInfo, GetAccessToken, Reservation, IdaasLogin } from '@/service/user/user'
import FlagMessageBox from './components/flag-message-box.vue'

const showLoading = ref(false)
const flagMessageBoxRef = ref()
const message1 = useMessage()
const props = defineProps({
  isShowNav: {
    type: Boolean,
    default: true,
  },
})

const toast = useToast()
const agreeFlag = ref<boolean>(false)
const loginData = ref({
  openId: '',
  isNew: false,
})
const isOldAccount = ref<boolean>(false) // 是否有上次登录账号
const oldAccountData = ref<any>({
  lastLoginPhone: '',
  encryptData: '',
})

const { setUserInfo, updateBaseInfoData } = useUserStore()
const byPhoneLogin = async () => {
  const loginRes = await wx.login()
  const { code } = loginRes
  if (code) {
    const idaasLoginRes = await IdaasLogin({
      appid: import.meta.env.VITE_WX_APPID,
      platform: 'WECHAT',
      code,
      loginType: 'MINI_PROGRAM',
    })

    const { openId: idaasOpenId } = idaasLoginRes?.data || {}
    //  refresh('userInfo', { openId: idaasOpenId, idaasToken });
    //       setStorageSync(Constants.OPEN_ID, idaasOpenId); // 缓存openid 用于支付
    setUserInfo({ openid: idaasOpenId })
    loginData.value.openId = idaasOpenId
    // 判断是否有上次登录手机号
    if (idaasLoginRes?.data?.lastLogin) {
      isOldAccount.value = true
      oldAccountData.value = idaasLoginRes?.data?.lastLogin
    }
  }
}
const getPhoneCode = (e) => {
  if (e.errMsg === 'getPhoneNumber:fail user deny') {
    message1.alert({
      msg: '请重新授权哦',
      title: '授权失败',
    })
    return
  }
  const { code } = e
  if (code) {
    decryptPhoneNumber(loginData.value.openId, code)
  }
}

// 解密手机号并且获取内部服务token
const decryptPhoneNumber = async (openId: string, code: string) => {
  try {
    showLoading.value = true
    const curOpenId = openId
    if (!curOpenId) {
      return
    }
    // setStorageSync(Constants.OPEN_ID, curOpenId)
    const res = await IdaasLogin({
      openId: curOpenId,
      code,
      loginType: 'MINI_PROGRAM_PHONE_DECRYPT',
      ubp: 'temporary',
      platform: 'WECHAT',
    })
    showLoading.value = false
    if (res?.data?.token) {
      getAccessToken(res?.data?.token)
    }
  } catch (error) {
    toast.show({
      position: 'bottom',
      msg: '登录失败，请重试',
    })
    showLoading.value = false
  }
}
// 获取内部服务token并更新用户信息
const getAccessToken = (idaasToken) => {
  GetAccessToken(idaasToken)
    .then(async (res) => {
      if (res?.data) {
        setUserInfo({ token: res?.data }) // 拿到token 存本地
        // 首次注册需要初始化
        await updateBaseInfoData() // 获取用户基本信息 存本地

        GetAppUserInfo()
          .then((res) => {
            setUserInfo(res?.data) // 拿到个人信息 存本地

            // 每次调用户同意协议接口
            Reservation({ file: 'xxxxx' }).then(() => {
              toast.show({
                msg: '登录成功，即将跳转',
                opened: () => {
                  setTimeout(() => {
                    const pages = getCurrentPages()
                    let index = 1
                    if (pages.length > 1 && pages[pages.length - 2]?.route == 'pages/login/index') {
                      index = 2
                    }

                    uni.navigateBack({
                      delta: index,
                    })
                  }, 500)
                },
              })
            })
          })
          .catch(() => (showLoading.value = false))
      } else {
        showLoading.value = false
      }
    })
    .catch((err) => {
      toast.error('登录失败')

      showLoading.value = false
    })
}

const oldPhoneLogin = () => {
  if (!agreeFlag.value) {
    phoneLogin()
    return
  }

  showLoading.value = true
  IdaasLogin({
    openId: loginData.value.openId,
    encryptedPhone: oldAccountData.value.encryptData,
    loginType: 'MINI_PROGRAM_PHONE_DECRYPT',
    ubp: 'temporary',
    platform: 'IDAAS',
  })
    .then((res) => {
      if (res?.data?.token) {
        getAccessToken(res?.data?.token)
      }
    })
    .catch(() => {
      showLoading.value = false
    })
}

const phoneLogin = (isDirectLogin: boolean = true) => {
  if (!agreeFlag.value) {
    flagMessageBoxRef.value?.onOpen(isDirectLogin)
  }
}
// 同意平台服务协议
const onAgreeAgreement = (isDirectLogin: boolean = true) => {
  agreeFlag.value = true
  if (isDirectLogin) {
    //直接登录
    oldPhoneLogin()
  }
}
// 不同意平台服务协议
const onNoAgreeAgreement = () => {
  agreeFlag.value = false
  toast.show({
    position: 'middle',
    msg: '请阅读并勾选平台服务协议',
  })
}
const onPrivacy = () => {
  uni.navigateTo({
    url: '/pages-sub/user-agreement/index',
  })
}
onMounted(() => {
  byPhoneLogin()
})
</script>

<style lang="scss" scoped>
.customBg {
  background: url('https://hx-mp-res.hitrips.cn/museum-wechat/login-bg.png') 0 0 no-repeat;
  background-size: 100% 100%;
}
</style>
