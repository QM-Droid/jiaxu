<template>
  <el-dialog
    title="单元器件测试"
    v-model="open"
    width="1400px"
    append-to-body
    :close-on-click-modal="false"
    @close="cancel"
  >
    <div class="step-box">
      <table class="step-table" style="width: 100%" border="1">
        <thead>
          <tr>
            <th width="10%">参数</th>
            <th width="30%">要求</th>
            <th>参数值</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>截止波长/μm</td>
            <td>50%截止波长</td>
            <td>
              <el-input v-model="formData.bcParam"></el-input>
            </td>
          </tr>
          <tr>
            <td>P/A斜率</td>
            <td></td>
            <td>
              <el-input v-model="formData.xlParam"></el-input>
            </td>
          </tr>
          <tr>
            <td>饱和偏压</td>
            <td></td>
            <td>
              <el-input v-model="formData.param1"></el-input>
            </td>
          </tr>
          <tr>
            <td>暗电流/A/cm-2</td>
            <td>
              <div>1、25μm器件结果；</div>
              <div>
                2、长波、甚长波n-on-p器件取50mV暗电流值；长波、甚长波p-on-n器件取-50mV暗电流值；中波p-on-n器件取-200mV暗电流值
              </div>
            </td>
            <td>
              <el-input v-model="formData.dlParam"></el-input>
            </td>
          </tr>
          <tr>
            <td>25μm尺寸单元器件暗电流密度曲线</td>
            <td colspan="2">
              <ImageUpload
                class="table-pic"
                v-model="formData.dlqxPath"
                :fileType="['jpg', 'jpeg', 'png', 'tif']"
                :limit="1"
                :fileSize="100"
                :isShowTip="false"
                :onlyUrl="true"
              >
                <div class="upload-btn">
                  <el-icon size="40"><Picture /></el-icon>
                </div>
              </ImageUpload>
            </td>
          </tr>
          <tr>
            <td>上传测试文件</td>
            <td colspan="2">
              <ul class="file-list">
                <li>
                  <FileUpload
                    v-model="fileObj.ppt1"
                    :fileType="['ppt', 'pptx']"
                    :limit="1"
                    :fileSize="100"
                  >
                    <div class="upload-btn">
                      <img src="@/assets/images/ppt.png" alt="" />
                      <span>光谱结果</span>
                    </div>
                  </FileUpload>
                </li>
                <li>
                  <FileUpload
                    v-model="fileObj.ppt2"
                    :fileType="['ppt', 'pptx']"
                    :limit="1"
                    :fileSize="100"
                  >
                    <div class="upload-btn">
                      <img src="@/assets/images/ppt.png" alt="" />
                      <span>暗电流结果</span>
                    </div>
                  </FileUpload>
                </li>
                <li>
                  <FileUpload
                    v-model="fileObj.ys"
                    :fileType="['rar', 'zip']"
                    :limit="1"
                    :fileSize="100"
                  >
                    <div class="upload-btn">
                      <img src="@/assets/images/ys.png" alt="" />
                      <span>原始I-V数据</span>
                    </div>
                  </FileUpload>
                </li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button
          v-hasPermi="['chip:cs1:add']"
          type="primary"
          @click="finishFn"
          >保 存</el-button
        >
        <el-button @click="cancel">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import { queryCS1, saveCS1, editCS1 } from '@/api/bus/chip'
const { proxy } = getCurrentInstance()
const props = defineProps({
  item: {
    type: Object,
    default: () => {},
  },
  projectId: {
    type: String,
  },
})
const emits = defineEmits(['ok', 'close'])
const open = ref(true)
const formData = ref({})
const fileObj = reactive({
  ppt1: null,
  ppt2: null,
  ys: null,
})

function cancel() {
  emits('close')
}

async function finishFn() {
  const params = {
    ...formData.value,
    tapeoutId: props.item.id,
    loading: true,
  }
  if (fileObj.ppt1 && fileObj.ppt1.length > 0) {
    params.pptFirName = fileObj.ppt1[0].name
    params.pptFirPath = fileObj.ppt1[0].url
  } else {
    params.pptFirName = null
    params.pptFirPath = null
  }
  if (fileObj.ppt2 && fileObj.ppt2.length > 0) {
    params.pptSecName = fileObj.ppt2[0].name
    params.pptSecPath = fileObj.ppt2[0].url
  } else {
    params.pptSecName = null
    params.pptSecPath = null
  }
  if (fileObj.ys && fileObj.ys.length > 0) {
    params.orgName = fileObj.ys[0].name
    params.orgPath = fileObj.ys[0].url
  } else {
    params.orgName = null
    params.orgPath = null
  }
  if (formData.value.id) {
    await editCS1(params)
  } else {
    await saveCS1(params)
  }
  ElMessage.success('保存成功')
  emits('ok')
  cancel()
}

onMounted(() => {
  queryCS1(props.item.id).then(({ data }) => {
    if (data) {
      if (data.pptFirPath) {
        fileObj.ppt1 = [{ name: data.pptFirName, url: data.pptFirPath }]
      }
      if (data.pptSecPath) {
        fileObj.ppt2 = [{ name: data.pptSecName, url: data.pptSecPath }]
      }
      if (data.orgPath) {
        fileObj.ys = [{ name: data.orgName, url: data.orgPath }]
      }
      formData.value = { ...data }
    }
  })
})
</script>

<style lang="scss" scoped>
.file-list {
  display: flex;
  align-items: flex-start;
  justify-content: space-around;
  padding: 20px;
  text-align: left;
}

.upload-btn {
  text-align: center;
  border-bottom: 2px solid #f34e19;
  margin-bottom: 10px;
  img {
    display: block;
  }

  span {
    font-size: 16px;
    display: inline-block;
    margin: 6px 0;
  }
}
</style>
