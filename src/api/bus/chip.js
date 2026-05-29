import request from '@/utils/request'

// 查询流片列表
export function list(query) {
  return request({
    url: '/tapeout/list',
    method: 'get',
    params: query
  })
}

// 删除流片
export function del(id) {
  return request({
    url: '/tapeout/' + id,
    method: 'delete'
  })
}

// 查询流片详情
export function getChipDetail(id) {
  return request({
    url: `/tapeout/${id}`,
    method: 'get',
  })
}

// 新增流片
export function addChip(data) {
  return request({
    url: '/tapeout/add',
    method: 'post',
    data
  })
}

// 更新流片
export function editChip(data) {
  return request({
    url: '/tapeout/edit',
    method: 'post',
    data
  })
}

// 更新流片反馈
export function updateTapeoutEvaluate(data) {
  return request({
    url: '/tapeout/updateTapeoutEvaluate',
    method: 'post',
    data
  })
}

// 查询前道工艺
export function queryQD(id) {
  return request({
    url: `/feolMain/getByTapeoutId/${id}`,
    method: 'get'
  })
}

// 保存前道工艺
export function saveQD(data) {
  return request({
    url: `/feolMain/saveData`,
    method: 'post',
    data
  })
}

// 查询后道工艺
export function queryHD(id) {
  return request({
    url: `/afterProcess/getInfoByTapeoutId/${id}`,
    method: 'get'
  })
}

// 保存后道工艺
export function saveHD(data) {
  return request({
    url: `/afterProcess/add`,
    method: 'post',
    data
  })
}

// 删除后道工艺
export function deleteHD(ids) {
  return request({
    url: `/afterProcess/delete/${ids}`,
    method: 'get',
  })
}

// 查询测试1
export function queryCS1(id) {
  return request({
    url: `/preUnitTest/getInfoByTapeoutId/${id}`,
    method: 'get'
  })
}

// 保存测试1
export function saveCS1(data) {
  return request({
    url: '/preUnitTest/add',
    method: 'post',
    data
  })
}

// 编辑测试1
export function editCS1(data) {
  return request({
    url: '/preUnitTest/edit',
    method: 'post',
    data
  })
}

// 查询测试2
export function queryCS2(id) {
  return request({
    url: `/flatTest/getInfoByTapeoutId/${id}`,
    method: 'get'
  })
}

// 保存测试2
export function saveCS2(data) {
  return request({
    url: '/flatTest/add',
    method: 'post',
    data
  })
}

// 编辑测试2
export function editCS2(data) {
  return request({
    url: '/flatTest/edit',
    method: 'post',
    data
  })
}

// 删除测试2
export function deleteCS2(id) {
  return request({
    url: `/flatTest/delete/${id}`,
    method: 'get',
  })
}

export function getDataByExcel(url) {
  return request({
    url: `flatTest/analyzeExcel?url=${url}`,
    method: 'get'
  })
}

// 获取流片负责人
export function getChargerList() {
  return request({
    url: `/tapeout/getChargeList`,
    method: 'get',
  })
}

// 获取填写人
export function getUserNeRoles(roles) {
  return request({
    url: `/system/user/getUserNeRoles?roleKeys=${roles}`,
    method: 'get',
  })
}

// 获取预览文件地址
export function getPreviewUrl(projectId) {
  return request({
    url: `/dealBase/tapeoutTestSummaryPreview/${projectId}`,
    method: 'get',
    data: {
      loading: true
    }
  })
}

// 流片报告地址
export const chipUrl = `/genWord/exportWord3?tapeoutId=`

// 流片汇总地址
export const sumUrl = `/dealBase/export?dealId=`

// 上传批注地址
export const uploadCommentFile = `/dealBase/uploadCommentFile`
