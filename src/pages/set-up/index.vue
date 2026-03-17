<!--
 * @Author: Czy
 * @Date: 2024-09-19 18:29:18
 * @FilePath: /bikecat/src/pages/set-up/index.vue
 *  
-->
<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '设置',
  },
}
</route>

<template>
  <!-- <ac-page-container :title="'常用信息'">3333</ac-page-container>
  <ac-button>2</ac-button> -->
  <view class="bg-[#F8F8FA] h-screen w-full box-border">
    <view class="py-[20rpx] mt-[0rpx]">
      <view
        class="flex items-center relative justify-between bg-[#fff] py-[27rpx] pl-[56rpx] pr-[30rpx] mb-[20rpx]"
      >
        <button
          class="absolute top-0 left-0 z-99 bg-transparent w-full h-full"
          open-type="chooseAvatar"
          @chooseavatar="onChooseAvatar"
        ></button>
        <view class="w-[86rpx] h-[86rpx]">
          <image
            :src="userInfo?.profilePhoto || 'https://hx-mp-res.hitrips.cn/museum-wechat/avatar.png'"
            class="w-full h-full rounded-full"
          ></image>
        </view>

        <view class="flex items-center">
          <text class="text-[#888888] text-[28rpx] mr-[18rpx]">更换头像</text>
          <wd-icon name="arrow-right" color="#555555" size="22px"></wd-icon>
        </view>
      </view>

      <view class="overflow-hidden bg-white box-border rounded-[20rpx] w-full">
        <wd-cell-group class="mt-[20rpx]" border>
          <wd-cell
            title="昵称"
            :value="userInfo?.nickname"
            is-link
            @click="() => (nickNamePopup = true)"
            custom-class="cell-class"
          ></wd-cell>

          <wd-cell
            title="隐私协议"
            is-link
            to="/pages-sub/privacy-agreement/index"
            custom-class="cell-class"
          ></wd-cell>
          <wd-cell
            title="用户服务协议"
            is-link
            to="/pages-sub/user-agreement/index"
            custom-class="cell-class"
          ></wd-cell>
        </wd-cell-group>
      </view>
    </view>

    <view class="fixed bottom-10 w-full text-center">
      <wd-button
        type="info"
        size="large"
        block
        custom-class="!h-88rpx !w-[634rpx] !bg-[rgba(0,0,0,0)] !color-[#767675] !font-bold !text-[32rpx] !border-[2rpx] !border-solid !border-[#C7C7C7]"
        @click="onLogout"
      >
        退出登录
      </wd-button>
    </view>

    <wd-action-sheet
      v-model="nickNamePopup"
      title="修改昵称"
      @close="() => (nickNamePopup = false)"
    >
      <view class="flex flex-col pb-[100rpx] flex-items-center">
        <wd-form ref="formRef" :model="form">
          <wd-cell-group border>
            <wd-input
              label-width="100px"
              prop="nickName"
              v-model="form.nickName"
              placeholder="请输入昵称"
              no-border
              :rules="[{ required: true, validator: validatorNickName, message: '请输入正确昵称' }]"
            />
          </wd-cell-group>
        </wd-form>
        <text class="text-[12px] mt-[10rpx]">"请设置您的昵称(2-16字符)，让交流更有趣!"</text>
        <view class="mt-[40rpx]">
          <wd-button
            type="info"
            custom-class="!h-80rpx !w-[200rpx] mr-[40rpx]"
            @click="() => (nickNamePopup = false)"
          >
            取消
          </wd-button>
          <wd-button custom-class="!h-80rpx !w-[200rpx] !bg-[#00D7E5]" @click="nickNameChange">
            确定
          </wd-button>
        </view>
      </view>
    </wd-action-sheet>
  </view>
</template>

<script lang="ts" setup>
import { useMessage, useToast } from 'wot-design-uni'
import { useUserStore } from '@/store'
import { GetAppUserInfo, updateUserInfo, getUploadUrl } from '@/service/user/user'
import { UserInfoType } from '@/service/user/user.d'
const nickNamePopup = ref<boolean>(false) // 昵称设置
const form = ref<Record<string, any>>({ nickName: '' })
const userInfo = ref<UserInfoType | Record<string, any>>({})
const toast = useToast()
const message = useMessage()
const formRef = ref()

const regex = /^.{2,16}$/
const validatorNickName = (val) => {
  return regex.test(val)
}
const nickNameChange = () => {
  formRef.value
    .validate()
    .then(({ valid }) => {
      if (valid) {
        updateUserInfo({
          nickName: form.value?.nickName || '',
        }).then((res) => {
          toast.success('修改昵称成功')
          nickNamePopup.value = false
          getUserInfoData()
        })
      }
    })
    .catch((err) => {
      console.log('校验失败', err)
    })
}

const getUserInfoData = () => {
  GetAppUserInfo().then((res) => {
    userInfo.value = res.data || {}
    form.value.nickName = res.data?.nickname || ''
  })
}

onShow(() => {
  getUserInfoData()
})

const { logout } = useUserStore()
// 退出登录
const onLogout = () => {
  message
    .confirm({
      msg: '',
      title: '确定退出账号？',
    })
    .then(() => {
      logout()
    })
}
onMounted(() => {})
const onChooseAvatar = (e) => {
  const { avatarUrl } = e.detail

  const splitPathArr = avatarUrl.split('/')
  const len = splitPathArr.length
  const filename = splitPathArr[len - 1]
  getUploadUrl({
    httpMethod: 'PUT',
    contentType: 'image',
    key: filename,
  }).then((res) => {
    uni.getFileSystemManager().readFile({
      filePath: avatarUrl,
      success: ({ data: fileRaw }) => {
        uni.request({
          method: 'PUT',
          url: res.data,
          data: fileRaw,
          header: {
            'Content-Type': 'image',
          },
          success: () => {
            const imgUrl = res.data.substring(0, res.data.indexOf('?'))
            updateUserInfo({
              avatar: imgUrl,
            }).then(() => {
              userInfo.value.profilePhoto = imgUrl
              toast.success('修改头像成功')
            })
          },
        })
      },
    })
  })
}
const openNickNamePopup = () => {
  nickNamePopup.value = true
  const { nickname } = userInfo.value
  form.value.nickname = nickname || ''
}
</script>

<style lang="scss" scoped>
::v-deep .wd-action-sheet {
  margin: 0px !important;
}
::v-deep .wd-popup {
  padding-bottom: 0 !important;
}
::v-deep .wd-input__inner {
  width: 600rpx !important;
  height: 40px !important;
  padding-left: 10px !important;
  border: 1px solid #d7d7d7 !important;
  border-radius: 50px !important;
}

::v-deep .cell-class {
  --wot-cell-arrow-color: '#555555';
  padding-right: 24rpx !important;
  padding-left: 24rpx !important;
  .wd-cell__title {
    font-family: 'HarmonyOS_Sans_Medium';
    font-size: 30rpx !important;
    font-weight: 500;
    color: #222222;
  }
  .wd-cell__value {
    font-family: 'HarmonyOS_Sans_Medium';
    font-size: 30rpx !important;
    font-weight: 500;
    color: #222222;
  }
  .wd-cell__wrapper {
    display: flex !important;
    align-items: center !important;
    height: 110rpx;
    padding: 0 !important;
  }
}
</style>
