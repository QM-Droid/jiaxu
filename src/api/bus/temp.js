import request from '@/utils/request'

// 查询前道模板列表
export function listQd(query) {
  return request({
    url: '/pre/temple/list',
    method: 'get',
    params: query
  })
}

// 删除前道模板
export function delQd(id) {
  return request({
    url: `/pre/temple/delete/${id}`,
    method: 'get'
  })
}

// 新增前道模板
export function addTempQd(data) {
  return request({
    url: '/pre/temple/add',
    method: 'post',
    data
  })
}

// 更新前道模板
export function editTempQd(data) {
  return request({
    url: '/pre/temple/edit',
    method: 'post',
    data
  })
}

// 获取前道模板详情
export function getDetailQd(id) {
  return request({
    url: `/pre/temple/getInfo/${id}`,
    method: 'get',
  })
}

// 获取前道模板详情
export function getDetailQd2(id) {
  return request({
    url: `/pre/temple/getInfo2/${id}`,
    method: 'get',
  })
}


// 查询后道模板列表
export function listHd(query) {
  return request({
    url: '/after/temple/list',
    method: 'get',
    params: query
  })
}

// 删除后道模板
export function delHd(id) {
  return request({
    url: `/after/temple/delete/${id}`,
    method: 'get'
  })
}

// 新增后道模板
export function addTempHd(data) {
  return request({
    url: '/after/temple/add',
    method: 'post',
    data
  })
}

// 更新后道模板
export function editTempHd(data) {
  return request({
    url: '/after/temple/edit',
    method: 'post',
    data
  })
}

// 获取后道模板详情
export function getDetailHd(id) {
  return request({
    url: `/after/temple/getInfo/${id}`,
    method: 'get',
  })
}

// 获取后道模板详情
export function getDetailHd2(id) {
  return request({
    url: `/after/temple/getInfo2/${id}`,
    method: 'get',
  })
}