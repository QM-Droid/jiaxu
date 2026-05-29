const usePersonStore = defineStore(
  'person',
  {
    state: () => ({
      neAdmin: [], // 非管理员用户列表
      // 当前操作的流片信息
      activeChip: {}
    }),
    actions: {
      // 登录
      setNeAdmin(list) {
        this.neAdmin = list
      },
      setActiveChip(chip) {
        this.activeChip = chip
      }
    }
  })

export default usePersonStore
