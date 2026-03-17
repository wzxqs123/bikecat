// 酒店关键词补全 keyWordDTOList中type字段字典
const TypeMap = new Map([
  ['0', '酒店'],
  ['3', '品牌'],
  ['4', '行政区'],
  ['5', '商圈'],
  ['6', '地点'], // POI - 不显示标签  (大学、周边游[风景区]、汽车站、火车站、地铁等)， 如果艺龙没有进行分类，那么就属于此项，
  ['8', '医院'],
  ['9', '学校'],
  ['10', '景点'],
  ['11', '地铁站'],
  ['12', '机场/车站'],
  ['13', '集团'],
  ['14', '景区'],
  ['16', '设施'],
  ['17', '床型'],
  ['18', '主题'],
  ['19', '星级'],
])

export const getType = (type: string) => {
  if (TypeMap.has(type)) {
    return TypeMap.get(type)
  } else {
    return TypeMap.get('6')
  }
}

export const getTypeImage = (type: string) => {
  let imageName
  switch (type) {
    case '4':
      imageName = 'position'
      break
    case '11':
    case '12':
    case '18':
      imageName = 'address'
      break
    case '3':
    case '13':
    case '19':
      imageName = 'brand'
      break
    case '10':
    case '14':
      imageName = 'ticket'
      break
    default:
      imageName = 'hotel'
  }
  return `https://hx-mp-res.hitrips.cn/bikecat/search-${imageName}.png`
}

// 酒店关键词补全 destinationDTOList 中 regionType 字段字典
export const RegionTypeMap = new Map([
  [0, '城市'],
  [1, '行政区'],
  [2, '景区'],
  [3, '商圈'],
  [4, '酒店'],
  [5, '地点'],
  [6, '医院'],
  [7, '学校'],
  [8, '景点'],
  [9, '地铁站'],
  [10, '机场/车站'],
  [12, '品牌'],
  [13, '集团'],
])

export const getRegionTypeImage = (type: number) => {
  let imageName
  switch (type) {
    case 0:
    case 1:
    case 5:
      imageName = 'position'
      break
    case 9:
    case 10:
      imageName = 'address'
      break
    case 12:
    case 13:
      imageName = 'brand'
      break
    case 2:
    case 8:
      imageName = 'ticket'
      break
    default:
      imageName = 'hotel'
  }
  return `https://hx-mp-res.hitrips.cn/bikecat/search-${imageName}.png`
}
