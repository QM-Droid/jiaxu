import request from '@/utils/request'

// 首页统计数量
export function getDealCount() {
  return request({
    url: '/dealBase/dealCount',
    method: 'get',
  })
}

