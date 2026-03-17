<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '编辑资料',
  },
}
</route>

<template>
  <view class="flex flex-col items-center pt-[48rpx]">
    <view class="relative w-[176rpx] h-[176rpx] mb-[80rpx]">
      <button
        class="absolute top-0 left-0 z-99 bg-transparent w-full h-full"
        open-type="chooseAvatar"
        @chooseavatar="onChooseAvatar"
      ></button>
      <image
        :src="userInfo?.profilePhoto || 'https://hx-mp-res.hitrips.cn/museum-wechat/avatar.png'"
        class="w-full h-full rounded-full"
      ></image>
    </view>

    <view
      class="box-border flex justify-between items-center w-[686rpx] h-[110rpx] pl-[32rpx] pr-[24rpx] bg-white rounded-[20rpx]"
      @tap="openNickNamePopup"
    >
      <view class="text-[30rpx] text-[#333333] hm-medium font-500">昵称</view>
      <view class="flex items-center text-[#999]">
        <view class="text-[30rpx] hm-medium font-500">{{ userInfo?.nickname }}</view>
        <wd-icon name="arrow-right" size="32rpx" custom-class="!text-[#999999]"></wd-icon>
      </view>
    </view>
    <wd-action-sheet
      v-model="nickNamePopup"
      title="修改昵称"
      @close="() => (nickNamePopup = false)"
    >
      <view class="flex flex-col pb-[150rpx] items-center">
        <wd-form ref="formRef" :model="form">
          <wd-cell-group border>
            <wd-input
              label-width="100px"
              prop="nickname"
              v-model="form.nickname"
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
            custom-class="!h-[80rpx] !w-[200rpx] mr-[40rpx]"
            @click="() => (nickNamePopup = false)"
          >
            取消
          </wd-button>
          <wd-button custom-class="!h-[80rpx] !w-[200rpx] !bg-[#00D7E5]" @click="nickNameChange">
            确定
          </wd-button>
        </view>
      </view>
    </wd-action-sheet>
  </view>
</template>

<script lang="ts" setup>
import { useToast } from 'wot-design-uni'
import { GetAppUserInfo, updateUserInfo, getUploadUrl } from '@/service/user/user'
import { UserInfoType } from '@/service/user/user.d'

const toast = useToast()
const userInfo = ref<Partial<UserInfoType>>({})
const form = ref<Partial<UserInfoType>>({ nickname: '' })
const nickNamePopup = ref<boolean>(false) // 昵称设置
const regex = /^.{2,16}$/
const formRef = ref()

const openNickNamePopup = () => {
  nickNamePopup.value = true
  const { nickname } = userInfo.value
  form.value.nickname = nickname || ''
}
const getUserInfoData = () => {
  GetAppUserInfo().then((res) => {
    userInfo.value = res.data || {}
  })
}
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
const validatorNickName = (val) => {
  return regex.test(val)
}
const nickNameChange = () => {
  formRef.value
    .validate()
    .then(({ valid }) => {
      if (valid) {
        updateUserInfo({
          nickName: form.value?.nickname || '',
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

onLoad(() => {
  getUserInfoData()
})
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
</style>
