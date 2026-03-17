<template>
  <canvas
    type="2d"
    :id="canvasId"
    :style="{ width: width + 'px', height: height + 'px' }"
    class="wxml-canvas"
  ></canvas>
</template>

<script lang="ts" setup>
interface Props {
  canvasId?: string
  width?: number
  height?: number
}

const props = withDefaults(defineProps<Props>(), {
  canvasId: 'shareCanvas',
  width: 375,
  height: 300,
})

const emit = defineEmits<{
  bindimgOK: [path: string]
  bindimgErr: [error: any]
}>()

const instance = getCurrentInstance()
let canvas: any = null
let ctx: any = null
let dpr = 1

// 初始化 canvas
const initCanvas = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    ;(uni.createSelectorQuery().in(instance) as any)
      .select(`#${props.canvasId}`)
      .fields({ node: true, size: true })
      .exec((res: any) => {
        if (!res?.[0]?.node) {
          reject(new Error('获取Canvas节点失败'))
          return
        }
        canvas = res[0].node
        ctx = canvas.getContext('2d')
        dpr = uni.getSystemInfoSync().pixelRatio
        canvas.width = props.width * dpr
        canvas.height = props.height * dpr
        ctx.scale(dpr, dpr)
        resolve()
      })
  })
}

// 绘制圆角矩形
const drawRoundRect = (
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill = true,
  stroke = false,
) => {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
  if (fill) ctx.fill()
  if (stroke) ctx.stroke()
}

// 绘制图片
const drawImage = (
  src: string,
  x: number,
  y: number,
  w: number,
  h: number,
  radius = 0,
): Promise<void> => {
  return new Promise((resolve, reject) => {
    const img = canvas.createImage()
    img.src = src
    img.onload = () => {
      if (radius > 0) {
        ctx.save()
        drawRoundRect(x, y, w, h, radius, false)
        ctx.clip()
        ctx.drawImage(img, x, y, w, h)
        ctx.restore()
      } else {
        ctx.drawImage(img, x, y, w, h)
      }
      resolve()
    }
    img.onerror = reject
  })
}

// 绘制文本（支持自动截断）
const drawText = (
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  options: {
    color?: string
    fontSize?: number
    fontWeight?: string
    ellipsis?: boolean
  } = {},
) => {
  const { color = '#333', fontSize = 14, fontWeight = 'normal', ellipsis = true } = options
  ctx.fillStyle = color
  ctx.font = `${fontWeight} ${fontSize}px sans-serif`

  let displayText = text
  if (ellipsis && ctx.measureText(text).width > maxWidth) {
    for (let i = text.length; i > 0; i--) {
      const t = text.substring(0, i) + '...'
      if (ctx.measureText(t).width <= maxWidth) {
        displayText = t
        break
      }
    }
  }
  ctx.fillText(displayText, x, y)
}

// 绘制矩形
const drawRect = (
  x: number,
  y: number,
  w: number,
  h: number,
  options: { color?: string; radius?: number } = {},
) => {
  const { color = '#fff', radius = 0 } = options
  ctx.fillStyle = color
  if (radius > 0) {
    drawRoundRect(x, y, w, h, radius)
  } else {
    ctx.fillRect(x, y, w, h)
  }
}

// 渲染海报
const renderPoster = async (config: {
  background: string
  elements: Array<{
    type: 'image' | 'text' | 'rect'
    [key: string]: any
  }>
}): Promise<string> => {
  await initCanvas()

  // 绘制背景
  ctx.fillStyle = config.background || '#fff'
  ctx.fillRect(0, 0, props.width, props.height)

  // 绘制元素
  for (const el of config.elements) {
    if (el.type === 'image') {
      await drawImage(el.src, el.x, el.y, el.width, el.height, el.radius || 0)
    } else if (el.type === 'text') {
      drawText(el.text, el.x, el.y, el.maxWidth || props.width - el.x, {
        color: el.color,
        fontSize: el.fontSize,
        fontWeight: el.fontWeight,
        ellipsis: el.ellipsis,
      })
    } else if (el.type === 'rect') {
      drawRect(el.x, el.y, el.width, el.height, { color: el.color, radius: el.radius })
    }
  }

  // 导出图片
  return new Promise((resolve, reject) => {
    uni.canvasToTempFilePath(
      {
        canvasId: props.canvasId,
        canvas: canvas,
        x: 0,
        y: 0,
        width: props.width,
        height: props.height,
        destWidth: props.width * 2,
        destHeight: props.height * 2,
        fileType: 'jpg',
        quality: 0.9,
        success: (res) => {
          emit('bindimgOK', res.tempFilePath)
          resolve(res.tempFilePath)
        },
        fail: (err) => {
          emit('bindimgErr', err)
          reject(err)
        },
      } as any,
      instance,
    )
  })
}

defineExpose({
  renderPoster,
  drawImage,
  drawText,
  drawRect,
  initCanvas,
})
</script>

<style scoped>
.wxml-canvas {
  position: fixed;
  top: -9999px;
  left: -9999px;
}
</style>
