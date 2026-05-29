import request from '@/utils/request'

// 查询项目列表
export function list(query) {
  return request({
    url: '/dealBase/list',
    method: 'get',
    params: query
  })
}

// 删除项目
export function del(id) {
  return request({
    url: '/dealBase/' + id,
    method: 'delete'
  })
}

// 新增项目
export function addProject(data) {
  return request({
    url: '/dealBase/add',
    method: 'post',
    data
  })
}

// 更新项目
export function editProject(data) {
  return request({
    url: '/dealBase/edit',
    method: 'post',
    data
  })
}
