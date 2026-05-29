import useUserStore from '@/store/modules/user'
const all_role = ['admin', 'manager']
const charge = 'charge'

// 是否为管理员
export const isAdmin = () => {
  const roles = useUserStore().roles
  return roles.some(el => all_role.includes(el))
}

// 前后道编辑权限
export const hasEditAuth = (rolesStr, personCharge) => {
  const curRoles = useUserStore().roles
  const name = useUserStore().name
  if (isAdmin()) return true
  if (curRoles.includes(charge) && personCharge == name) return true
  const roles = rolesStr ? rolesStr.split(',') : []
  let flag = roles.some(el => {
    return curRoles.includes(el)
  })
  return flag
}

// 通用权限
export const hasAuth = (value) => {
  if (value && value instanceof Array && value.length > 0) {
    const roles = useUserStore().roles
    if (isAdmin()) return true
    return value.some(el => roles.includes(el))
  } else {
    throw new Error(`请设置操作权限标签值`)
  }
}

// 是否拥有操作按钮权限
export const hasOperateAll = userName => {
  const roles = useUserStore().roles
  const name = useUserStore().name
  if (isAdmin()) return true
  if (!roles.includes(charge)) return true
  if (roles.some(el => el.startsWith('gy'))) return true
  return userName == name
}

// 流片负责人是否为登录用户
export const hasOperate = userName => {
  const roles = useUserStore().roles
  const name = useUserStore().name
  if (isAdmin()) return true
  if (!roles.includes(charge)) return true
  return userName == name
}

// 流片负责人是否为登录用户
export const hasOther = userName => {
  const roles = useUserStore().roles
  const name = useUserStore().name
  if (isAdmin()) return true
  if (roles.includes(charge) && userName == name) return true
  if (roles.some(el => el.startsWith('cs'))) return true
  return false
}

// 是否拥有流片操作权限
export const hasChipAuth = userName => {
  const roles = useUserStore().roles
  const name = useUserStore().name
  if (isAdmin()) return true
  if (!roles.includes(charge)) return false
  return userName == name
}