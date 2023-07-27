<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="560px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      @handleClick="handleClick"
      label-width="80px"
      :disabled="updateRow && updateRow.isDetail"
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
                  @change="categoryIdsChange"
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
                label="减免方式"
                :prop="`reduceRuleInfoDTOList.${index}.reduceThreshold`"
                :rules="{
                  required: true,
                  message: '请输入减免金额/比例',
                  trigger: 'blur',
                }"
              >
                <el-select
                  v-model="row.reduceType"
                  clearable
                  placeholder="请选择比例或金额"
                  :style="{ width: '220px' }"
                  @change="row.reduceThreshold = undefined"
                >
                  <el-option
                    v-for="item in listTypeInfo.reduceTypeList"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  ></el-option>
                </el-select>
                <div class="percent" v-if="row.reduceType === 'RATIO'">
                  <el-input-number
                    v-model="row.reduceThreshold"
                    :controls="false"
                    :precision="2"
                    placeholder="请输入减免比例"
                    :min="0"
                    :max="100"
                    :style="{ width: '140px' }"
                  >
                  </el-input-number>
                  <span>%</span>
                </div>
                <el-input-number
                  v-if="row.reduceType === 'AMOUNT'"
                  v-model="row.reduceThreshold"
                  :controls="false"
                  :precision="2"
                  :min="0"
                  placeholder="请输入减免金额"
                  :style="{ width: '140px', 'margin-left': '10px' }"
                ></el-input-number>
              </el-form-item>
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
  import { deepClone } from '@/utils/util';
  // import { useDictionary } from '@/hooks/data/useDictsData.js';

  const reduceObj = {
    chargeType: '',
    categoryIds: [],
    reduceType: '',
    reduceThreshold: undefined,
  };

  export default {
    name: 'DialogForm',
    components: {
      AddMinus,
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
          left: '450px',
          bottom: '2px',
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
          reduceTypeList: [
            {
              label: '按比例',
              value: 'RATIO',
            },
            {
              label: '按输入额度',
              value: 'AMOUNT',
            },
          ],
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
      // this.listTypeInfo.reduceTypeList = await useDictionary('IDCDTN');
      this.listTypeInfo.categoryTypeList = await this.getSelectData({
        apiName: 'categoryList',
        format: false,
        params: {},
      });
      if (this.updateRow) {
        await this.getDetail();
        this.categoryIdsChange();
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
        this.formData.data = { ...res, reduceRuleInfoDTOList: res.reduceRuleInfoVOList };
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const { name, reduceRuleInfoDTOList } = this.formData.data;
                const params = {
                  name,
                  reduceRuleInfoDTOList,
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
      categoryIdsChange() {
        let arr = [];
        this.formData.data.reduceRuleInfoDTOList.forEach((i) => {
          arr = [...arr, ...i.categoryIds];
        });
        this.categoryIdsSelected = Array.from(new Set(arr));
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep {
    .el-select {
      width: 370px;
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
  }
  .increase-area {
    margin-left: -80px;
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
