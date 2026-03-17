<template>
  <wd-form ref="form" :model="model">
    <view class="rounded-[20rpx] bg-white py-[16rpx]">
      <view class="hm-medium font-500 text-[36rpx] leading-[50rpx] ml-[30rpx] title">
        入住人信息
      </view>
      <wd-cell-group border>
        <wd-input
          label="姓名"
          label-width="100px"
          prop="fullName"
          clearable
          v-model="model.fullName"
          placeholder="请输入姓名"
          :maxlength="30"
          :rules="[{ required: false, validator: fullNameValidator, message: '请填写姓名' }]"
          custom-label-class="is-required"
          :custom-input-class="modelIsError.fullName ? '!bg-[rgba(255,66,34,0.1)]' : ''"
          @blur="handleBlur(`fullName`)"
        />
        <wd-input
          label="手机号码"
          label-width="100px"
          prop="phone"
          clearable
          v-model="model.phone"
          placeholder="请输入手机号码"
          :maxlength="30"
          :rules="[{ required: false, validator: phoneValidator, message: '请填写手机号码' }]"
          custom-label-class="is-required"
          :custom-input-class="modelIsError.phone ? '!bg-[rgba(255,66,34,0.1)]' : ''"
          @blur="handleBlur(`phone`)"
        />
      </wd-cell-group>
    </view>

    <view class="rounded-[20rpx] bg-white py-[16rpx] mt-[30rpx]">
      <view class="hm-medium font-500 text-[36rpx] leading-[50rpx] ml-[30rpx] title">证件信息</view>

      <wd-cell-group border>
        <wd-picker
          label-width="100px"
          prop="identity"
          :columns="identityColumns"
          label="身份"
          placeholder="选填，请选择"
          v-model="model.identity"
        />
        <wd-input
          label="身份证"
          label-width="100px"
          use-label-slot
          prop="certificateNumber"
          clearable
          v-model="model.certificateNumber"
          placeholder="选填，请输入证件号码"
          :maxlength="30"
          :rules="[{ required: false, validator: cardValidator, message: '请填写身份证' }]"
          :custom-input-class="modelIsError.certificateNumber ? '!bg-[rgba(255,66,34,0.1)]' : ''"
          @blur="handleBlur(`certificateNumber`)"
        ></wd-input>
      </wd-cell-group>
    </view>
  </wd-form>
</template>

<script setup lang="ts">
import { validIdCard } from '@/utils/common'
import { isMobile } from '@/utils/validator'
import type { TravelBaseInfo } from '@/service/travel'
import { Identity, CertificateType, IdentityNameType } from '@/service/travel'

const props = defineProps<{
  data: TravelBaseInfo | Record<string, any>
}>()

const emit = defineEmits<{
  (e: 'submit', value: TravelBaseInfo): void
}>()

const form = ref()
const identityColumns = ref([
  {
    label: IdentityNameType[Identity.Adult],
    value: Identity.Adult,
  },
  {
    label: IdentityNameType[Identity.Child],
    value: Identity.Child,
  },
  {
    label: IdentityNameType[Identity.OldPeople],
    value: Identity.OldPeople,
  },
])

const model = ref<TravelBaseInfo | Record<string, any>>({
  fullName: '',
  phone: '',
  certificateType: CertificateType.IdentityCard,
  certificateNumber: '',
  identity: '',
})
const modelIsError = ref({
  fullName: false,
  phone: false,
  certificateNumber: false,
})

watch(
  () => props.data,
  (value) => {
    if (value) {
      model.value = value
    }
  },
)

const fullNameValidator = (val) => {
  if (!val) {
    modelIsError.value.fullName = true
    return Promise.reject('请输入姓名')
  }
  modelIsError.value.fullName = false
  return Promise.resolve()
}
const phoneValidator = (val) => {
  if (!val) {
    modelIsError.value.phone = true
    return Promise.reject('请填写手机号码')
  }
  const result = isMobile(val)
  if (!result) {
    modelIsError.value.phone = true
    return Promise.reject('请输入正确的手机号')
  }
  modelIsError.value.phone = false
  return Promise.resolve()
}

const cardValidator = (val) => {
  if (!val) {
    modelIsError.value.certificateNumber = false
    return Promise.resolve()
  }
  const result = validIdCard(val)
  if (!result.check) {
    modelIsError.value.certificateNumber = true
    return Promise.reject(result.error)
  }
  modelIsError.value.certificateNumber = false
  return Promise.resolve()
}
const handleBlur = (prop: string) => {
  form.value!.validate(prop)
}

const submit = () => {
  form.value
    .validate()
    .then(({ valid, errors }) => {
      if (valid) {
        emit('submit', model.value as TravelBaseInfo)
      }
    })
    .catch((error) => {
      console.log(error, 'error')
    })
}

defineExpose({
  submit,
})
</script>

<style lang="less" scoped>
.title {
  position: relative;
  z-index: 5;
  &:after {
    position: absolute;
    right: 0;
    bottom: 2rpx;
    left: 0;
    width: 90rpx;
    height: 20rpx;
    content: '';
    background: linear-gradient(90deg, #19d4e0, rgba(255, 255, 255, 0));
    border-radius: 10rpx;
    z-index: -1;
  }
}
</style>
