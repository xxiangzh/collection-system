<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="580px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      @handleClick="handleClick"
      label-width="108px"
      :disabled="updateRow && updateRow.isDetail"
      @handleEvent="handleEvent"
    >
      <template v-slot:form-reduceRuleInfoDTOList>
        <add-minus
          :value="formData.data.reduceRuleInfoDTOList"
          class-name="increase-area"
          :max-length="2"
          :btnStyleObj="btnStyleObj"
          @add="handleAdd"
          @remove="handleRemove"
          :hideBtn="updateRow && updateRow.isDetail"
        >
          <template v-slot="{ row, index }">
            <div>
              <el-form-item
                label="收费分类"
                :prop="`reduceRuleInfoDTOList.${index}.chargeType`"
                :rules="{
                  required: true,
                  message: '请选择收费分类',
                  trigger: 'change',
                }"
              >
                <el-select filterable v-model="row.chargeType" placeholder="请选择基本费或违约金">
                  <el-option
                    v-for="item in listTypeInfo.chargeTypeList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item
                v-if="formData.data.strategyLevel !== 'PROJECT'"
                label="收费类别"
                :prop="`reduceRuleInfoDTOList.${index}.categoryIds`"
                :rules="{
                  required: true,
                  message: '请选择收费类别',
                  trigger: 'change',
                }"
              >
                <ElCascaderWithSelectAll
                  v-model="row.categoryIds"
                  :props="{
                    multiple: true,
                    children: 'products',
                    label: 'name',
                    value: 'id',
                    emitPath: false,
                  }"
                  popper-class="cascader-popper"
                  placeholder="请选择一个或者多个收费类别"
                  :options="listTypeInfo.categoryTypeList"
                  @change="
                    categoryIdsChange();
                    mergeCategoryIdsAndProductIdsToIdDTOList(row);
                  "
                ></ElCascaderWithSelectAll>
              </el-form-item>
              <el-form-item
                v-if="formData.data.strategyLevel === 'PROJECT'"
                label="收费类别"
                :prop="`reduceRuleInfoDTOList.${index}.productIds`"
                :rules="{
                  required: true,
                  message: '请选择收费类别',
                  trigger: 'change',
                }"
              >
                <ElCascaderWithSelectAll
                  v-model="row.productIds"
                  :props="{
                    multiple: true,
                    children: 'products',
                    label: 'codeName',
                    value: 'id',
                    emitPath: false,
                  }"
                  popper-class="cascader-popper"
                  placeholder="请选择一个或者多个收费类别"
                  :options="listTypeInfo.productSelectList"
                  @change="
                    productIdsRowChange(row);
                    mergeCategoryIdsAndProductIdsToIdDTOList(row);
                  "
                ></ElCascaderWithSelectAll>
              </el-form-item>
              <!-- <el-form-item
                label="收费类别"
                :prop="`reduceRuleInfoDTOList.${index}.categoryIds`"
                :rules="{
                  required: true,
                  message: '请选择收费类别',
                  trigger: 'change',
                }"
              >
                <el-select
                  filterable
                  multiple
                  v-model="row.categoryIds"
                  @change="
                    categoryIdsChange();
                    getProductListDebounce(row);
                  "
                  placeholder="请选择一个或者多个收费类别"
                >
                  <el-option
                    v-for="item in listTypeInfo.categoryTypeList.filter(
                      (i) => !categoryIdsSelected.includes(i.id) || row.categoryIds.includes(i.id)
                    )"
                    :key="item.id"
                    :label="item.name"
                    :value="item.id"
                  ></el-option>
                </el-select>
              </el-form-item>
              <el-form-item
                v-if="formData.data.strategyLevel === 'PROJECT'"
                label="收费项"
                :prop="`reduceRuleInfoDTOList.${index}.productIds`"
                :rules="{
                  required: true,
                  message: '请选择收费项',
                  trigger: 'change',
                }"
              >
                <el-select
                  filterable
                  multiple
                  v-model="row.productIds"
                  @change="productIdsChange"
                  placeholder="请选择一个或者多个收费项"
                >
                  <el-option
                    v-for="item in row.productList || []"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
              </el-form-item> -->
              <add-minus
                :value="row.overdueRangeDTOS"
                :btnStyleObj="{
                  position: 'absolute',
                  left: '420px',
                  bottom: '2px',
                }"
                @add="handleAdd1(index)"
                @remove="handleRemove1(index, $event)"
                :hideBtn="updateRow && updateRow.isDetail"
                style="width: 400px"
              >
                <template v-slot="{ row: row1, index: index1 }">
                  <div>
                    <el-form-item
                      label="年份"
                      :prop="`reduceRuleInfoDTOList.${index}.overdueRangeDTOS.${index1}.overdueYearRange`"
                    >
                      <el-select
                        :disabled="!!row1.overdueStartDate || !!row1.overdueEndDate"
                        v-model="row1.overdueYearRange"
                        clearable
                        placeholder="请选择年份"
                        :style="{ width: '320px' }"
                      >
                        <el-option
                          v-for="item in listTypeInfo.yearRangeList"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                    </el-form-item>
                    <el-form-item
                      label="欠费开始日期"
                      :prop="`reduceRuleInfoDTOList.${index}.overdueRangeDTOS.${index1}.overdueStartDate`"
                    >
                      <el-date-picker
                        :disabled="!!row1.overdueYearRange"
                        v-model="row1.overdueStartDate"
                        clearable
                        type="month"
                        placeholder="欠费开始日期"
                        value-format="yyyy-MM"
                        :picker-options="{
                          disabledDate: (time) => {
                            return row1.overdueEndDate
                              ? time.getTime() > new Date(`${row1.overdueEndDate}-01 00:00:00`).getTime()
                              : false;
                          },
                        }"
                        :style="{ width: '320px' }"
                      >
                      </el-date-picker>
                    </el-form-item>
                    <el-form-item
                      label="欠费结束日期"
                      :prop="`reduceRuleInfoDTOList.${index}.overdueRangeDTOS.${index1}.overdueEndDate`"
                    >
                      <el-date-picker
                        :disabled="!!row1.overdueYearRange"
                        v-model="row1.overdueEndDate"
                        clearable
                        type="month"
                        placeholder="欠费结束日期"
                        value-format="yyyy-MM"
                        :picker-options="{
                          disabledDate: (time) => {
                            return row1.overdueStartDate
                              ? time.getTime() < new Date(`${row1.overdueStartDate}-01 00:00:00`).getTime()
                              : false;
                          },
                        }"
                        :style="{ width: '320px' }"
                      >
                      </el-date-picker>
                    </el-form-item>
                    <el-form-item
                      label="减免方式"
                      :prop="`reduceRuleInfoDTOList.${index}.overdueRangeDTOS.${index1}.reduceThreshold`"
                      :rules="{
                        required: true,
                        message: '请输入减免金额/比例',
                        trigger: 'blur',
                      }"
                    >
                      <el-select
                        v-model="row1.reduceType"
                        clearable
                        placeholder="请选择比例或金额"
                        :style="{ width: '155px' }"
                        @change="row1.reduceThreshold = undefined"
                      >
                        <el-option
                          v-for="item in listTypeInfo.reduceTypeList"
                          :key="item.value"
                          :label="item.label"
                          :value="item.value"
                        ></el-option>
                      </el-select>
                      <div class="percent" v-if="row1.reduceType === 'RATIO' || row1.reduceType === 'HIGHEST_RATIO'">
                        <el-input-number
                          v-model="row1.reduceThreshold"
                          :controls="false"
                          :precision="2"
                          :placeholder="`请输入${row1.reduceType === 'RATIO' ? '减免' : '最高减免'}比例`"
                          :min="0"
                          :max="100"
                          :style="{ width: '155px' }"
                        >
                        </el-input-number>
                        <span>%</span>
                      </div>
                      <el-input-number
                        v-if="row1.reduceType === 'AMOUNT'"
                        v-model="row1.reduceThreshold"
                        :controls="false"
                        :precision="2"
                        :min="0"
                        placeholder="请输入减免金额"
                        :style="{ width: '155px', 'margin-left': '10px' }"
                      ></el-input-number>
                    </el-form-item>
                  </div>
                </template>
              </add-minus>
            </div>
          </template>
        </add-minus>
      </template>
    </elm-form>
    <template v-slot:footer v-if="!updateRow || !updateRow.isDetail">
      <el-button type="primary" @click="handleClick('save')" :loading="disableSubmit">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </template>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import AddMinus from '@/components/Add-minus/index.vue';
  import { deepClone, debounce } from '@/utils/util';
  // import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { collectionReduceTypes, OR } from '@/enums/commonEnum';
  import { useProjectList } from '@/hooks/event/useProject';
  import { strategyLevelList } from '../constant/enums';
  import ElCascaderWithSelectAll from './ElCascaderWithSelectAll.vue';

  const reduceObj = {
    overdueRangeDTOS: [
      {
        reduceType: '',
        reduceThreshold: undefined,
      },
    ],
    chargeType: '',
    categoryIds: [],
    productIds: [],
    idDTOList: [],
  };

  export default {
    name: 'DialogForm',
    components: {
      AddMinus,
      ElCascaderWithSelectAll,
    },
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        return this.updateRow?.isEdit ? '修改减免策略' : this.updateRow?.isDetail ? '减免策略详情' : '新建减免策略';
      },
    },
    data() {
      return {
        categoryIdsSelected: [], // 全部已选的收费类别
        dialogVisible: true,
        // 禁止重复提交
        disableSubmit: false,
        btnStyleObj: {
          position: 'absolute',
          left: '470px',
          bottom: '-20px',
        },
        listTypeInfo: {
          chargeTypeList: [
            {
              label: '基本费',
              value: 'CHARGE',
            },
            {
              label: '违约金',
              value: 'PENALTY',
            },
          ],
          categoryTypeList: [],
          reduceTypeList: collectionReduceTypes,
          yearRangeList: [
            {
              label: '1年内',
              value: '1',
            },
            {
              label: '1年至2年',
              value: '1-2',
            },
            {
              label: '2年至3年',
              value: '2-3',
            },
            {
              label: '3年至4年',
              value: '3-4',
            },
            {
              label: '4年至5年',
              value: '4-5',
            },
            {
              label: '5年以上',
              value: '5-N',
            },
          ],
          strategyLevelList,
          orList: OR,
          productList: [],
          projectList: [],
          productSelectList: [],
        },
        formData: {
          ref: null,
          data: {
            name: '',
            reduceRuleInfoDTOList: [],
          },
          rules: {},
          btnList: [],
          fieldList: [
            {
              label: '策略名称',
              value: 'name',
              type: 'input',
              required: true,
              el: {
                style: 'width:370px',
              },
            },
            {
              label: '适用范围',
              value: 'strategyLevel',
              type: 'select',
              list: 'strategyLevelList',
              event: 'strategyLevel',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                disabled: false,
              },
            },
            {
              label: '物业项目',
              value: 'projectId',
              type: 'select',
              list: 'projectList',
              event: 'projectId',
              show: false,
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                disabled: false,
              },
            },
            {
              label: '是否同步APP',
              value: 'appDeductFlag',
              type: 'radio',
              list: 'orList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                style: 'width: 140px',
              },
              className: 'form-inline',
            },
            {
              label: '是否需要审批',
              value: 'reviewFlag',
              type: 'radio',
              list: 'orList',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                style: 'width: 140px',
              },
              className: 'form-inline',
            },
            {
              label: '生效期限',
              value: 'timeListArr',
              event: 'timeListArr',
              type: 'date',
              required: true,
              show: true,
              el: {
                clearable: true,
                type: 'datetimerange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
                'start-placeholder': '开始时间',
                'end-placeholder': '结束时间',
                style: 'width: 370px',
              },
            },
            {
              label: '',
              value: 'reduceRuleInfoDTOList',
              type: 'slot',
              el: {
                labelWidth: '0px',
              },
            },
          ],
        },
      };
    },
    async created() {
      this.getProductListDebounce = debounce(this.getProductList, 1000);
      const { projectList } = await useProjectList({});
      this.listTypeInfo.projectList = projectList;
      // this.listTypeInfo.reduceTypeList = await useDictionary('IDCDTN');
      this.listTypeInfo.categoryTypeList = await this.getSelectData({
        apiName: 'categoryList',
        format: false,
        params: {},
      });
      if (this.updateRow) {
        this.$findItem(this.formData.fieldList, 'strategyLevel').el.disabled = true;
        this.$findItem(this.formData.fieldList, 'projectId').el.disabled = true;
        await this.getDetail();
        this.categoryIdsChange();
        this.handleEvent('strategyLevel', this.formData.data.strategyLevel, true);
      } else {
        this.formData.data.reduceRuleInfoDTOList.push(deepClone(reduceObj));
      }
    },
    methods: {
      ...mapActions('saves', ['saveData']),
      ...mapActions('updates', ['updateData']),
      ...mapActions('details', ['getDetailsData']),
      ...mapActions('selects', ['getSelectData']),
      // 获取详情
      async getDetail() {
        const res = await this.getDetailsData({
          params: {
            id: this.updateRow?.id,
          },
        });
        this.formData.data = {
          ...res,
          reduceRuleInfoDTOList: res.reduceRuleInfoVOList?.map((item) => ({ ...item, idDTOList: item.idDTOList ?? [] })),
          timeListArr: res.enabledTime ? [res.enabledTime, res.disabledTime] : [],
        };
      },
      handleEvent(ev, val, isInit) {
        switch (ev) {
          case 'strategyLevel':
            const projectShow = this.formData.data.strategyLevel === 'PROJECT';
            this.$findItem(this.formData.fieldList, 'projectId').show = projectShow;
            if (!projectShow) {
              this.$set(this.formData.data, 'projectId', null);
            }
            this.handleEvent('projectId', this.formData.data.projectId, isInit);
            this.$nextTick(() => {
              this.formData.ref?.clearValidate();
            });
            break;
          case 'projectId':
            // this.formData.data.reduceRuleInfoDTOList.forEach((row) => {
            //   this.getProductList(row, isInit);
            // });
            this.getProductSelectList(isInit);
            break;
          case 'timeListArr':
            const [enabledTime, disabledTime] = val || [];
            this.formData.data.enabledTime = enabledTime;
            this.formData.data.disabledTime = disabledTime;
            break;

          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const {
                  name,
                  strategyLevel,
                  projectId,
                  appDeductFlag,
                  reduceRuleInfoDTOList,
                  reviewFlag,
                  enabledTime,
                  disabledTime,
                } = this.formData.data;
                const params = {
                  name,
                  strategyLevel,
                  projectId,
                  appDeductFlag,
                  reduceRuleInfoDTOList,
                  reviewFlag,
                  enabledTime,
                  disabledTime,
                };
                if (reduceRuleInfoDTOList.length > 1) {
                  const chargeTypes = reduceRuleInfoDTOList.map((item) => item.chargeType);
                  const chargeTypeSet = new Set(chargeTypes);
                  if (chargeTypeSet.size !== chargeTypes.length) {
                    this.$message.warning('收费分类不能重复选择');
                    return;
                  }
                }
                this.disableSubmit = true;
                try {
                  if (this.updateRow?.isEdit) {
                    await this.updateData({
                      params: {
                        ...params,
                        id: this.updateRow?.id,
                      },
                    });
                  } else {
                    await this.saveData({
                      params,
                    });
                  }
                  this.$emit('input', false);
                } catch (error) {
                  this.disableSubmit = false;
                }
              }
            });
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
      handleAdd() {
        this.formData.data.reduceRuleInfoDTOList.push(deepClone(reduceObj));
      },
      handleRemove(index) {
        this.formData.data.reduceRuleInfoDTOList.splice(index, 1);
        this.categoryIdsChange();
      },
      handleAdd1(index) {
        this.formData.data.reduceRuleInfoDTOList[index].overdueRangeDTOS.push({
          reduceType: '',
          reduceThreshold: undefined,
        });
      },
      handleRemove1(index, index1) {
        this.formData.data.reduceRuleInfoDTOList[index].overdueRangeDTOS.splice(index1, 1);
      },
      categoryIdsChange() {
        let arr = [];
        this.formData.data.reduceRuleInfoDTOList.forEach((i) => {
          arr = [...arr, ...i.categoryIds];
        });
        this.categoryIdsSelected = Array.from(new Set(arr));
      },
      async getProductList(row, isInit = false) {
        if (this.formData.data.projectId && row.categoryIds?.length > 0) {
          const data = await this.getSelectData({
            apiName: 'productList',
            params: { projectId: this.formData.data.projectId, categoryIdList: row.categoryIds },
          });
          this.$set(row, 'productList', data);
        } else {
          this.$set(row, 'productList', []);
        }
        if (!isInit) {
          this.$set(row, 'productIds', []);
        }
      },
      async getProductSelectList(isInit) {
        this.formData.data.reduceRuleInfoDTOList.forEach((row) => {
          if (!isInit) {
            this.$set(row, 'productIds', []);
          }
        });
        if (this.formData.data.projectId) {
          this.listTypeInfo.productSelectList = await this.getSelectData({
            apiName: 'feeCategoriesProducts',
            params: { projectId: this.formData.data.projectId },
            keepRest: true,
            format: false,
          });
        } else {
          this.listTypeInfo.productSelectList = [];
        }
      },
      productIdsChange() {},
      productIdsRowChange(row) {
        this.$set(
          row,
          'categoryIds',
          this.listTypeInfo.productSelectList
            .filter((item) => item.products?.find((_) => row.productIds.includes(_.id)))
            .map((item) => item.id)
        );
        this.categoryIdsChange();
        // console.log(this.listTypeInfo.productSelectList, row);
      },
      mergeCategoryIdsAndProductIdsToIdDTOList(row) {
        if (this.formData.data.strategyLevel !== 'PROJECT') {
          row.idDTOList = row.categoryIds.map((cateId) => ({ cateId, productIds: [] }));
        }
        if (this.formData.data.strategyLevel === 'PROJECT') {
          row.idDTOList = row.categoryIds.map((cateId) => {
            const item = this.listTypeInfo.productSelectList.find((_) => _.id === cateId);
            return { cateId, productIds: item?.products?.filter((_) => row.productIds.includes(_.id)).map((_) => _.id) };
          });
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  .normal-dialog::v-deep {
    .el-cascader,
    .el-select {
      width: 370px;
    }
    .increase-area > div > .add-minus--item {
      padding-top: 18px;
      border-top: 1px solid #eee;
    }
    .add-minus > div:last-child .add-minus--item {
      margin-bottom: 18px !important;
    }
    .add-minus > div:last-child > .add-minus--item {
      margin-bottom: 0px !important;
    }
    .add-minus--item .el-form-item {
      margin-bottom: 18px;
    }
    .add-minus .icon-class {
      margin-top: 6px;
    }
    .el-form-item--small.el-form-item:last-child {
      margin-bottom: 0;
    }
    .form-inline {
      display: inline-block;
    }
  }
  .increase-area {
    margin-left: -108px;
  }
  .percent {
    display: inline-block;
    position: relative;
    margin-left: 10px;
    span {
      position: absolute;
      right: 10px;
      font-size: 14px;
      color: $--color-text-primary;
    }
  }
</style>
<style>
  .cascader-popper .el-cascader-panel {
    max-height: calc(100vh - 20px);
    overflow-y: auto;
  }
</style>
