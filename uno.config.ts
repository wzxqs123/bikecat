/*
 * @Author: Czy
 * @Date: 2025-03-11 09:39:47
 * @FilePath: /bikecat/uno.config.ts
 *
 */
// uno.config.ts
import {
  type Preset,
  defineConfig,
  presetUno,
  presetAttributify,
  presetIcons,
  transformerDirectives,
  transformerVariantGroup,
} from 'unocss'

import { presetApplet, presetRemRpx, transformerAttributify } from 'unocss-applet'

// @see https://unocss.dev/presets/legacy-compat
// import { presetLegacyCompat } from '@unocss/preset-legacy-compat'

const isMp = process.env?.UNI_PLATFORM?.startsWith('mp') ?? false

const presets: Preset[] = []
if (isMp) {
  // 使用小程序预设
  presets.push(presetApplet(), presetRemRpx())
} else {
  presets.push(
    // 非小程序用官方预设
    presetUno(),
    // 支持css class属性化
    presetAttributify(),
  )
}
export default defineConfig({
  // 使用文件系统扫描模式，确保所有原子类都能被正确识别
  content: {
    filesystem: ['index.html', 'src/**/*.{vue,js,ts}'],
  },
  // 预生成常用的动态类名，防止打包时丢失
  safelist: [
    // 动态类名中使用的样式
    'font-bold',
    'text-[#2F2F2F]',
    'text-[#999A9F]',
    'bg-white',
    'text-[#00D7E5]',
    'text-[#1890FF]',
    'text-[#2C2C2C]',
    'hm-medium-500',
    'active',
    'is-active',
    'is-inactive',
    'whitespace-nowrap',
    // 常用的间距类
    ...Array.from({ length: 20 }, (_, i) => `mt-${i}`),
    ...Array.from({ length: 20 }, (_, i) => `mb-${i}`),
    ...Array.from({ length: 20 }, (_, i) => `ml-${i}`),
    ...Array.from({ length: 20 }, (_, i) => `mr-${i}`),
    ...Array.from({ length: 20 }, (_, i) => `px-${i}`),
    ...Array.from({ length: 20 }, (_, i) => `py-${i}`),
    ...Array.from({ length: 20 }, (_, i) => `gap-${i}`),
    // 添加任意值rpx padding
    // 常用的 10, 20, 30, 40 等值
    ...['10', '20', '24', '30', '32', '40', '48', '60', '80'].flatMap((n) => [
      `px-[${n}rpx]`,
      `py-[${n}rpx]`,
      `pt-[${n}rpx]`,
      `pb-[${n}rpx]`,
      `pl-[${n}rpx]`,
      `pr-[${n}rpx]`,
      `mt-[${n}rpx]`,
      `mb-[${n}rpx]`,
      `ml-[${n}rpx]`,
      `mr-[${n}rpx]`,
      `mx-[${n}rpx]`,
      `my-[${n}rpx]`,
      `m-[${n}rpx]`,
      `p-[${n}rpx]`,
      `gap-[${n}rpx]`,
    ]),
  ],
  presets: [
    ...presets,
    // 支持图标，需要搭配图标库，eg: @iconify-json/carbon, 使用 `<button class="i-carbon-sun dark:i-carbon-moon" />`
    presetIcons({
      scale: 1.2,
      warn: true,
      extraProperties: {
        display: 'inline-block',
        'vertical-align': 'middle',
      },
    }),
    // 将颜色函数 (rgb()和hsl()) 从空格分隔转换为逗号分隔，更好的兼容性app端，example：
    // `rgb(255 0 0)` -> `rgb(255, 0, 0)`
    // `rgba(255 0 0 / 0.5)` -> `rgba(255, 0, 0, 0.5)`
    // 与群友的正常写法冲突，先去掉！（2024-05-25）
    // presetLegacyCompat({
    //   commaStyleColorFunction: true,
    // }) as Preset,
  ],
  /**
   * 自定义快捷语句
   * @see https://github.com/unocss/unocss#shortcuts
   */
  shortcuts: [['center', 'flex justify-center items-center']],
  transformers: [
    // 启用 @apply 功能
    transformerDirectives(),
    // 启用 () 分组功能
    // 支持css class组合，eg: `<div class="hover:(bg-gray-400 font-medium) font-(light mono)">测试 unocss</div>`
    transformerVariantGroup(),
    // Don't change the following order
    // transformerAttributify({
    //   // 解决与第三方框架样式冲突问题
    //   prefixedOnly: true,
    //   prefix: 'fg',
    // }),
  ],
  rules: [
    [
      'p-safe',
      {
        padding:
          'env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)',
      },
    ],
    ['pt-safe', { 'padding-top': 'env(safe-area-inset-top)' }],
    ['pb-safe', { 'padding-bottom': 'env(safe-area-inset-bottom)' }],
    ['hm-medium', { 'font-family': "'PingFang SC','HarmonyOS_Sans_Medium', sans-serif" }],
    [
      'hm-medium-500',
      { 'font-family': "'PingFang SC','HarmonyOS_Sans_Medium', sans-serif", 'font-weight': 500 },
    ],
    ['hm-medium-2', { 'font-family': 'HarmonyOS_Sans_Medium', 'font-weight': 'bold' }],
    ['hm-bold', { 'font-family': 'HarmonyOS_Sans_Bold' }],
    ['hm-bold-2', { 'font-family': 'HarmonyOS_Sans_Bold', 'font-weight': 'bold' }],
  ],
})

/**
 * 最终这一套组合下来会得到：
 * mp 里面：mt-4 => margin-top: 32rpx  == 16px
 * h5 里面：mt-4 => margin-top: 1rem == 16px
 *
 * 如果是传统方式写样式，则推荐设计稿设置为 750，这样设计稿1px，代码写1rpx。
 * rpx是响应式的，可以让不同设备的屏幕显示效果保持一致。
 */
