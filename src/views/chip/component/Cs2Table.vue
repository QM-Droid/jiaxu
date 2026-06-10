<template>
  <table class="step-table" style="width: 100%" border="1">
    <thead>
      <tr>
        <th width="30%">参数</th>
        <th>参数值</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>探测器编号</td>
        <td>
          <el-input v-model="formData.testName"></el-input>
        </td>
      </tr>
      <tr>
        <td>测试温度（℃）</td>
        <td>
          <el-input v-model="formData.testTemp"></el-input>
        </td>
      </tr>
      <tr>
        <td>晶圆 ID</td>
        <td>
          <el-input v-model="formData.waferId" placeholder="如 G2305036AL3" />
        </td>
      </tr>
      <tr>
        <td>芯片号(Die)</td>
        <td>
          <el-input v-model="formData.dieId" placeholder="如 M3(可空)" />
        </td>
      </tr>
      <tr>
        <td>测试日期</td>
        <td>
          <el-date-picker
            v-model="formData.testDate"
            type="datetime"
            value-format="YYYY-MM-DD HH:mm:ss"
            placeholder="选择测试日期"
            style="width: 100%"
          />
        </td>
      </tr>
      <tr>
        <td>工艺/测试条件</td>
        <td>
          <el-input v-model="formData.processCondition" placeholder="如 标准工艺(可空)" />
        </td>
      </tr>
      <tr>
        <td>积分时间/GPOL</td>
        <td>
          <el-input v-model="formData.jfsjParam"></el-input>
        </td>
      </tr>
      <tr>
        <td>平均响应率（V/W）</td>
        <td>
          <el-input v-model="formData.respAvgVm"></el-input>
        </td>
      </tr>
      <tr>
        <td>响应率不均匀性（%）</td>
        <td>
          <el-input v-model="formData.respRateUneven"></el-input>
        </td>
      </tr>
      <tr>
        <td>平均噪声电压（mV）</td>
        <td>
          <el-input v-model="formData.zsdyParam"></el-input>
        </td>
      </tr>
      <tr>
        <td>平均信号电压（mV）</td>
        <td>
          <el-input v-model="formData.xhdyParam"></el-input>
        </td>
      </tr>
      <tr>
        <td>平均响应率（mV/K）</td>
        <td>
          <el-input v-model="formData.respAvgMvk"></el-input>
        </td>
      </tr>
      <tr>
        <td>固定图像噪声（mV）</td>
        <td>
          <el-input v-model="formData.fixedNoise"></el-input>
        </td>
      </tr>
      <tr>
        <td>NETD（mK）</td>
        <td>
          <el-input v-model="formData.netdParam"></el-input>
        </td>
      </tr>
      <tr>
        <td>电平坏点（个）</td>
        <td>
          <el-input v-model="formData.badLvl"></el-input>
        </td>
      </tr>
      <tr>
        <td>响应率坏点（个）</td>
        <td>
          <el-input v-model="formData.badResp"></el-input>
        </td>
      </tr>
      <tr>
        <td>NETD坏点（个）</td>
        <td>
          <el-input v-model="formData.badNetd"></el-input>
        </td>
      </tr>
      <tr>
        <td>噪声坏点（个）</td>
        <td>
          <el-input v-model="formData.badNs"></el-input>
        </td>
      </tr>
      <tr>
        <td>无效像元（个）</td>
        <td>
          <el-input v-model="formData.invalidPixel"></el-input>
        </td>
      </tr>
      <tr>
        <td>无效像元率（%）</td>
        <td>
          <el-input v-model="formData.mylParam"></el-input>
        </td>
      </tr>
      <tr>
        <td>ROI区域无效像元率（%）</td>
        <td>
          <el-input v-model="formData.roiInvalidRate"></el-input>
        </td>
      </tr>
      <tr>
        <td>全区域盲元簇（个）</td>
        <td>
          <el-input v-model="formData.globalCluster"></el-input>
        </td>
      </tr>
      <tr>
        <td>全区域大于目标面积盲元蔟（个）</td>
        <td>
          <el-input v-model="formData.globalGtCluster"></el-input>
        </td>
      </tr>
      <tr>
        <td>全区域连续目标面积盲元簇（个）</td>
        <td>
          <el-input v-model="formData.globalContCluster"></el-input>
        </td>
      </tr>
      <tr>
        <td>全区域矩形目标面积盲元簇（个）</td>
        <td>
          <el-input v-model="formData.globalRectCluster"></el-input>
        </td>
      </tr>
      <tr>
        <td>ROI区域盲元簇（个）</td>
        <td>
          <el-input v-model="formData.roiCluster"></el-input>
        </td>
      </tr>
      <tr>
        <td>ROI区域连续目标面积盲元簇（个）</td>
        <td>
          <el-input v-model="formData.roiContCluster"></el-input>
        </td>
      </tr>
      <tr>
        <td>ROI区域矩形目标面积盲元簇（个）</td>
        <td>
          <el-input v-model="formData.roiRectCluster"></el-input>
        </td>
      </tr>
      <tr>
        <td>32x32区域连续盲元（个）</td>
        <td>
          <el-input v-model="formData.blind32"></el-input>
        </td>
      </tr>
      <tr>
        <td>线性度</td>
        <td>
          <el-input v-model="formData.linearity"></el-input>
        </td>
      </tr>
      <tr>
        <td>平均探测率（cm·Hz^(1/2)/W）</td>
        <td>
          <el-input v-model="formData.tclParam"></el-input>
        </td>
      </tr>
      <tr>
        <td>平均峰值探测率（cm·Hz^(1/2)/W）</td>
        <td>
          <el-input v-model="formData.detectRatePeak"></el-input>
        </td>
      </tr>
      <tr>
        <td>是否有大盲元簇</td>
        <td>
          <el-select clearable v-model="formData.largeBlindCluster" placeholder="请选择">
            <el-option
              v-for="dict in flagList"
              :key="dict"
              :label="dict"
              :value="dict"
            />
          </el-select>
        </td>
      </tr>
      <tr>
        <td>是否有坏线</td>
        <td>
          <el-select clearable v-model="formData.badLine" placeholder="请选择">
            <el-option
              v-for="dict in flagList"
              :key="dict"
              :label="dict"
              :value="dict"
            />
          </el-select>
        </td>
      </tr>
      <tr>
        <td>是否有印记</td>
        <td>
          <el-select clearable v-model="formData.imprint" placeholder="请选择">
            <el-option
              v-for="dict in flagList"
              :key="dict"
              :label="dict"
              :value="dict"
            />
          </el-select>
        </td>
      </tr>
      <tr>
        <td>是否虚焊</td>
        <td>
          <el-select clearable v-model="formData.coldSolder" placeholder="请选择">
            <el-option
              v-for="dict in flagList"
              :key="dict"
              :label="dict"
              :value="dict"
            />
          </el-select>
        </td>
      </tr>
      <tr>
        <td>是否压连</td>
        <td>
          <el-select clearable v-model="formData.compConn" placeholder="请选择">
            <el-option
              v-for="dict in flagList"
              :key="dict"
              :label="dict"
              :value="dict"
            />
          </el-select>
        </td>
      </tr>
      <tr>
        <td>是否合格</td>
        <td>
          <el-select clearable v-model="formData.isQualified" placeholder="请选择">
            <el-option
              v-for="dict in flagList"
              :key="dict"
              :label="dict"
              :value="dict"
            />
          </el-select>
        </td>
      </tr>
      <tr>
        <td>评级</td>
        <td>
          <el-select clearable v-model="formData.rating" placeholder="请选择">
            <el-option
              v-for="dict in flat_test_rating"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </td>
      </tr>
      <tr>
        <td>状态</td>
        <td>
          <el-select clearable v-model="formData.status" placeholder="请选择">
            <el-option
              v-for="dict in flat_test_status"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </td>
      </tr>
      <tr>
        <td>缺陷描述/备注</td>
        <td>
          <el-input
            type="textarea"
            v-model="formData.notes"
            :rows="3"
            :maxlength="1000"
            show-word-limit
            placeholder="例:有一条坏线 / 大于7*7盲元簇 / 区域盲元集中"
          />
        </td>
      </tr>
      <tr>
        <td>盲元图</td>
        <td>
          <ImageUpload
            class="table-pic"
            v-model="formData.mytParam"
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
        <td>响应图</td>
        <td>
          <ImageUpload
            class="table-pic"
            v-model="formData.xytParam"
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
        <td>GPOL-Vt图</td>
        <td colspan="2">
          <ImageUpload
            class="table-pic"
            v-model="formData.gptParam"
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
                v-model="fileObj.excelData"
                :fileType="['xls', 'xlsx']"
                :limit="1"
                :fileSize="100"
                @on-success="successFn"
              >
                <div class="upload-btn">
                  <img src="@/assets/images/excel.png" alt="" />
                  <span>性能测试结果</span>
                </div>
              </FileUpload>
            </li>
            <!-- <li>
              <FileUpload
                v-model="fileObj.gpoltData"
                :fileType="['jpg', 'jpeg', 'png', 'tif']"
                :limit="1"
                :fileSize="100"
              >
                <div class="upload-btn">
                  <img src="@/assets/images/image.png" alt="" />
                  <span>GPOL-Vt曲线图</span>
                </div>
              </FileUpload>
            </li> -->
          </ul>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
import { getDataByExcel } from '@/api/bus/chip'

const { proxy } = getCurrentInstance()
const { flat_test_rating, flat_test_status } = toRefs(
  proxy.useDict('flat_test_rating', 'flat_test_status')
)

const props = defineProps({
  modelValue: {
    type: Object,
  },
})
const emits = defineEmits(['update:modelValue'])
const formData = ref({})
const fileObj = reactive({
  excelData: null,
  gpoltData: null,
})
const flagList = ref(['是', '否'])

const { modelValue } = toRefs(props)
formData.value = modelValue.value
if (formData.value.excelPath) {
  fileObj.excelData = [
    { name: formData.value.excelName, url: formData.value.excelPath },
  ]
}
if (formData.value.gpoltPath) {
  fileObj.gpoltData = [
    { name: formData.value.gpoltName, url: formData.value.gpoltPath },
  ]
}

watchEffect(() => {
  const params = {
    ...formData.value,
  }
  if (fileObj.excelData && fileObj.excelData.length > 0) {
    params.excelName = fileObj.excelData[0].name
    params.excelPath = fileObj.excelData[0].url
  } else {
    params.excelName = null
    params.excelPath = null
  }
  if (fileObj.gpoltData && fileObj.gpoltData.length > 0) {
    params.gpoltName = fileObj.gpoltData[0].name
    params.gpoltPath = fileObj.gpoltData[0].url
  } else {
    params.gpoltName = null
    params.gpoltPath = null
  }
  emits('update:modelValue', params)
})

function successFn(val) {
  if (val && val[0]) {
    const url = val[0].url
    getDataByExcel(url).then(({ data }) => {
      for (const key in data) {
        if (key !== 'id') {
          formData.value[key] = data[key]
        }
      }
      formData.value.testName = data.detectorNum
    })
  }
}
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
