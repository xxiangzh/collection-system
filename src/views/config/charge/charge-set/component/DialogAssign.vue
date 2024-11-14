<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="分账"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1150px"
  >
    <div style="display: flex">
      <div style="width: 450px">
        <div style="margin-bottom: 10px" v-if="!disabled">
          <el-button type="primary" icon="el-icon-plus" @click="addRow">添加分账</el-button>
        </div>
        <elm-table
          ref="table"
          border
          :columns="outerColumns"
          :data="tableData"
          :highlight-current-row="true"
          row-key="keyId"
          :tree-props="{ children: null, hasChildren: null }"
          max-height="737px"
          @current-change="currentChange"
        />
      </div>
      <div style="width: calc(100% - 450px); padding-left: 40px" v-if="currentRow">
        <el-form v-if="isCard(currentRow)" :model="currentRow" label-width="130px" :disabled="disabled || currentRow.disabled">
          <el-form-item label="分账方式" prop="sharingWay">
            <el-select
              v-model="currentRow.sharingWay"
              placeholder="请选择分账方式"
              @change="sharingWayChange"
              style="width: 220px"
            >
              <el-option
                v-for="item in listTypeInfo.sharingWayList"
                :label="item.label"
                :value="item.value"
                :key="item.value"
              ></el-option>
            </el-select>
          </el-form-item>
          <template v-if="currentRow.sharingWay === 'BAIL'">
            <el-form-item label="保底金额类型" prop="bailAmountType">
              <el-select v-model="currentRow.bailAmountType" placeholder="请选择保底金额类型" style="width: 220px">
                <el-option
                  v-for="item in listTypeInfo.bailAmountTypeList"
                  :label="item.label"
                  :value="item.value"
                  :key="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="保底商户" prop="bailSharingNo">
              <el-select v-model="currentRow.bailSharingNo" placeholder="请选择保底商户" style="width: 220px">
                <el-option
                  v-for="item in listTypeInfo.bailSharingNoList"
                  :label="item.label"
                  :value="item.value"
                  :key="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="保底金额" prop="bailAmount">
              <el-input
                v-model="currentRow.bailAmount"
                v-inputLimit="{ limit: 2, type: '+', min: 0 }"
                placeholder="请输入保底金额"
                style="width: 220px"
              >
                <template slot="append">元</template>
              </el-input>
            </el-form-item>
            <el-form-item label="周期类型" prop="bailCycleType">
              <el-select v-model="currentRow.bailCycleType" placeholder="请选择周期类型" style="width: 220px">
                <el-option
                  v-for="item in listTypeInfo.bailCycleTypeList"
                  :label="item.label"
                  :value="item.value"
                  :key="item.value"
                ></el-option>
              </el-select>
            </el-form-item>
            <el-form-item label="保底金额是否累计" prop="bailIsAccum">
              <el-radio-group v-model="currentRow.bailIsAccum" style="width: 220px" disabled>
                <el-radio v-for="item in listTypeInfo.bailIsAccumList" :label="item.value" :key="item.value">{{
                  item.label
                }}</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="生效时间" prop="effectTime">
              <el-date-picker
                v-model="currentRow.effectTime"
                placeholder="请选择生效时间"
                clearable
                type="datetime"
                default-time="00:00:00"
                value-format="yyyy-MM-dd HH:mm:ss"
                :picker-options="{
                  disabledDate: (time) => {
                    return time.getTime() <= new Date().getTime() - 1000 * 60 * 60 * 24;
                  },
                }"
                style="width: 220px"
              >
              </el-date-picker>
            </el-form-item>
            <el-divider></el-divider>
            <div class="flex-between mt-10 mb-10" style="color: #333">
              <div>分账规则1：<span style="font-weight: 600">往期保底金额未缴清</span></div>
              <el-tooltip class="item" effect="light" placement="bottom">
                <div slot="content" style="width: 330px; font-size: 14px; line-height: 22px">
                  保底商户每月分账金额（不含退款）需达到保底金额，若未达到，则视为保底金额未缴清；按分账规则1进行分账；若已达到且历史月份均已缴清，则按分账规则2进行分账。
                </div>
                <div><i class="el-icon-question mr-5"></i>说明</div>
              </el-tooltip>
            </div>
            <inner-table
              :parent="currentRow"
              children="bailNotClearChildren"
              :productSelectList="productSelectList"
              :disabled="disabled"
            ></inner-table>
            <div class="mt-20 mb-10" style="color: #333">
              <div>分账规则2：<span style="font-weight: 600">往期保底金额已缴清</span></div>
            </div>
            <inner-table
              :parent="currentRow"
              children="bailIsClearChildren"
              :productSelectList="productSelectList"
              :disabled="disabled"
            ></inner-table>
          </template>
        </el-form>
        <inner-table
          v-if="!isCard(currentRow) || currentRow.sharingWay === 'RATIO'"
          :parent="currentRow"
          :productSelectList="productSelectList"
          :disabled="disabled"
        ></inner-table>
      </div>
    </div>

    <span slot="footer" class="dialog-footer">
      <el-button v-if="!isDetail" type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">{{ isDetail ? '关闭' : '取消' }}</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { OR, chargeBusinessTypeList } from '@/enums/commonEnum';
  import Api from '../service/api';
  import { deepClone } from '@/utils/util';
  import InnerTable from './InnerTable.vue';
  import CustomDiv from './CustomDiv.vue';

  const _BAIL_OBJ = {
    bailAmountType: 'MSA',
    bailSharingNo: 'FD0001',
    bailCycleType: 'MONTH',
    bailIsAccum: true,
  };
  const _OUTER_OBJ = {
    chargeBusinessType: '',
    isCategory: false,
    sharingWay: 'RATIO',
  };
  const PAYMENT_LIST = deepClone({
    ...chargeBusinessTypeList,
  });
  Object.values(PAYMENT_LIST).forEach((item) => {
    item.isCategory = ['NORMAL'].includes(item.value);
  });
  export default {
    name: 'DialogForm',
    components: {
      InnerTable,
    },
    props: {
      updateRow: {
        type: Object,
        default: () => ({}),
      },
      disabled: Boolean,
      isDetail: Boolean,
    },
    data() {
      return {
        dialogVisible: true,
        tableData: [],
        productSelectList: {},
        currentRow: null,
        listTypeInfo: {
          sharingWayList: [
            {
              label: '比例分账',
              value: 'RATIO',
            },
            {
              label: '保底分账',
              value: 'BAIL',
            },
          ],
          bailSharingNoList: [
            {
              label: 'FD0001',
              value: 'FD0001',
            },
          ],
          bailAmountTypeList: [
            {
              label: '月度分账净额',
              value: 'MSA',
            },
          ],
          bailCycleTypeList: [
            {
              label: '月',
              value: 'MONTH',
            },
          ],
          bailIsAccumList: [
            {
              label: '是',
              value: true,
            },
            {
              label: '否',
              value: false,
            },
          ],
        },
      };
    },
    computed: {
      outerColumns() {
        return [
          {
            label: '收费类型',
            prop: 'chargeBusinessType',
            minWidth: 120,
            render: (h, { row }) =>
              !this.disabled ? (
                <CustomDiv disabled={row.disabled}>
                  <el-select
                    style="width:100%"
                    v-model={row.chargeBusinessType}
                    on-change={() => {
                      row.isCategory = PAYMENT_LIST[row.chargeBusinessType]?.isCategory;
                      row.children.forEach((i) => {
                        if (!PAYMENT_LIST[row.chargeBusinessType]?.isCategory) i.categoryId = '';
                      });
                    }}
                    on-focus={() => this.setCurrentRow(row)}
                    disabled={row.disabled}
                  >
                    {Object.values(PAYMENT_LIST)
                      .filter(
                        (item) =>
                          (!this.tableData.map((i) => i.chargeBusinessType).includes(item.value) ||
                            item.value === row.chargeBusinessType) &&
                          (!this.updateRow?.chargeBusinessTypes ||
                            this.updateRow?.chargeBusinessTypes?.split(',').includes(item.value))
                      )
                      .map((item) => (
                        <el-option label={item.label} value={item.value} />
                      ))}
                  </el-select>
                </CustomDiv>
              ) : (
                <span>{PAYMENT_LIST[row.chargeBusinessType]?.label}</span>
              ),
          },
          {
            label: '是否精确到收费类别',
            prop: 'isCategory',
            minWidth: 120,
            render: (h, { row }) =>
              !this.disabled ? (
                <CustomDiv disabled={!PAYMENT_LIST[row.chargeBusinessType]?.isCategory || row.disabled}>
                  <el-select
                    style="width:100%"
                    v-model={row.isCategory}
                    disabled={!PAYMENT_LIST[row.chargeBusinessType]?.isCategory || row.disabled}
                    on-change={() => {
                      row.children.forEach((i) => {
                        i.categoryId = '';
                      });
                    }}
                    on-focus={() => this.setCurrentRow(row)}
                  >
                    {Object.values(OR).map((item) => (
                      <el-option label={item.label} value={item.value} />
                    ))}
                  </el-select>
                </CustomDiv>
              ) : (
                <span>{OR[row.isCategory]?.label}</span>
              ),
          },
          !this.disabled
            ? {
                label: '操作',
                minWidth: 35,
                render: (h, { row, $index }) => (
                  <el-button
                    type="text"
                    class="colorPrimary"
                    size="medium"
                    on-click={(e) => {
                      e.stopPropagation();
                      this.tableData.splice($index, 1);
                      if (this.currentRow === row) {
                        this.currentRow = null;
                      }
                    }}
                    disabled={row.disabled}
                  >
                    删除
                  </el-button>
                ),
              }
            : null,
        ].filter((item) => item);
      },
    },
    async created() {
      const { data: sharingList } = await Api.baseApi(
        { chargeConfigId: this.updateRow.id, chargeBusinessType: this.updateRow.chargeBusinessType },
        'sharingList'
      );
      const _obj = {};
      sharingList.forEach((item) => {
        const { id, isCategory, chargeBusinessType, sharingWay, categoryId, sharingNo, sharingRatio } = item;
        const _children = _obj[item.chargeBusinessType]?.children || [];
        const _bailIsClearChildren = _obj[item.chargeBusinessType]?.bailIsClearChildren || [];
        const _bailNotClearChildren = _obj[item.chargeBusinessType]?.bailNotClearChildren || [];
        _obj[item.chargeBusinessType] = {
          isCategory,
          chargeBusinessType,
          sharingWay,
          keyId: chargeBusinessType,
          children: [..._children],
          bailIsClearChildren: [..._bailIsClearChildren],
          bailNotClearChildren: [..._bailNotClearChildren],
        };
        if (this.isCard(item) && sharingWay === 'BAIL') {
          const { bailAmount, bailAmountType, bailCycleType, bailIsAccum, bailSharingNo, effectTime } = item;
          _obj[item.chargeBusinessType] = {
            bailAmount,
            bailAmountType,
            bailCycleType,
            bailIsAccum,
            bailSharingNo,
            effectTime,
            disabled: true,
            ..._obj[item.chargeBusinessType],
          };
        }
        const { bailIsClear, sharingRuleNo, tenantId } = item;
        _obj[item.chargeBusinessType][
          this.isCard(item) && sharingWay === 'BAIL' ? (bailIsClear ? 'bailIsClearChildren' : 'bailNotClearChildren') : 'children'
        ].push({
          sharingNo,
          categoryId: categoryId === '0' ? '' : categoryId,
          parentId: chargeBusinessType,
          keyId: id,
          sharingRatio: this.Big(sharingRatio).times(100).toNumber(),
          id,
          sharingRuleNo,
          tenantId,
        });
      });
      this.tableData = Object.values(_obj);
      if (this.disabled) {
        this.$nextTick(() => {
          const row = this.tableData.find((item) => item.chargeBusinessType === this.updateRow.chargeBusinessType);
          row && this.setCurrentRow(row);
        });
      }
      this.productSelectList = await this.getSelectData({
        apiName: 'categoryListSimple',
        alias: { label: 'name', value: 'id' },
        params: {
          orderBuzCodeList: ['01', '02'],
        },
        keepRest: true,
      });
      console.log(this.productSelectList);
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),

      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              const formTable = [];
              let errorText = '';
              const checkChildren = (item, children = 'children') => {
                if (!item[children]) return;
                // 校验子项，处理数据
                const { chargeBusinessType, isCategory } = item;
                const ratioObj = {};
                for (const i of item[children]) {
                  const { categoryId, sharingNo, sharingRatio, id, sharingRuleNo, tenantId } = i;
                  const curLabel = isCategory
                    ? `${PAYMENT_LIST[chargeBusinessType]?.label}-${this.productSelectList[categoryId]?.label}`
                    : PAYMENT_LIST[chargeBusinessType]?.label || '';
                  // 校验
                  if (isCategory && !categoryId) {
                    errorText = `${PAYMENT_LIST[chargeBusinessType].label}的收费类别不能为空`;
                  } else if (sharingNo === '') {
                    errorText = `${curLabel}的商户编号不能为空`;
                  } else if (sharingRatio === '') {
                    errorText = `${curLabel}-${sharingNo}的分账比例不能为空`;
                  }
                  if (errorText) break;
                  const _curRatio = ratioObj?.[`${chargeBusinessType}${categoryId}`]?.num || 0;
                  ratioObj[`${chargeBusinessType}${categoryId}`] = {
                    label: `${curLabel}`,
                    num: this.Big(_curRatio).plus(sharingRatio).toNumber(),
                  };
                  let formTableItem = {
                    sharingNo,
                    chargeBusinessType,
                    isCategory,
                    categoryId: categoryId || 0,
                    sharingRatio: this.Big(sharingRatio).div(100).toNumber(),
                    id,
                    sharingRuleNo,
                    tenantId,
                  };
                  if (children === 'bailIsClearChildren' || children === 'bailNotClearChildren') {
                    const { bailAmount, bailAmountType, bailCycleType, bailIsAccum, bailSharingNo, effectTime, sharingWay } =
                      item;
                    formTableItem = {
                      ...formTableItem,
                      bailAmount: bailAmount * 1,
                      bailAmountType,
                      bailCycleType,
                      bailIsAccum,
                      bailSharingNo,
                      effectTime,
                      sharingWay,
                      bailIsClear: children === 'bailIsClearChildren' ? true : false,
                    };
                  }
                  // 处理数据
                  formTable.push(formTableItem);
                }
                if (errorText) return;

                // 校验和为1
                for (const rItem of Object.values(ratioObj)) {
                  const { label, num } = rItem;
                  if (num !== 100) {
                    errorText = `${label}的分账比例之和不为100`;
                  }
                  if (errorText) break;
                }
              };
              for (const item of this.tableData) {
                const { chargeBusinessType, sharingWay, bailAmount, effectTime } = item;
                if (!chargeBusinessType) {
                  errorText = '收费类型不能为空';
                }
                const label = PAYMENT_LIST[chargeBusinessType]?.label;
                if (this.isCard(item) && sharingWay === 'BAIL') {
                  if (!bailAmount) {
                    errorText = `${label}的保底金额不能为空`;
                  }
                  if (!effectTime) {
                    errorText = `${label}的生效时间不能为空`;
                  }
                }
                if (errorText) break;
                if (this.isCard(item) && sharingWay === 'BAIL') {
                  checkChildren(item, 'bailIsClearChildren');
                  checkChildren(item, 'bailNotClearChildren');
                } else {
                  checkChildren(item, 'children');
                }
              }

              if (errorText) {
                this.$message.warning(errorText);
                return;
              }
              await Api.baseApi(
                {
                  chargeConfigId: this.updateRow.id,
                  chargeSharingList: formTable,
                },
                'sharingSave'
              );
              this.$message.success('操作成功');
              this.$emit('input', false);
            } catch (error) {
              console.log(error);
            }
            break;
          case 'cancel':
            this.$nextTick(() => {
              this.$emit('input', false);
            });
            break;
          default:
            break;
        }
      },
      addRow() {
        const row = {
          ..._OUTER_OBJ,
          keyId: new Date().getTime(),
          children: [],
          bailIsClearChildren: [],
          bailNotClearChildren: [],
        };
        this.tableData.push(row);
        this.$nextTick(() => {
          this.setCurrentRow(row);
        });
      },
      // eslint-disable-next-line no-unused-vars
      isCard(item) {
        // return ['CAR_CARD', 'PARK_LOT', 'PARKING', 'CHARGE_CAR'].includes(item?.chargeBusinessType);
        return !item.isCategory;
      },
      setCurrentRow(row) {
        this.$refs.table.setCurrentRow(row);
      },
      currentChange(currentRow) {
        this.currentRow = currentRow;
      },
      sharingWayChange(val) {
        if (val === 'BAIL') {
          Object.keys(_BAIL_OBJ).forEach((key) => {
            this.$set(this.currentRow, key, _BAIL_OBJ[key]);
          });
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .noRightLine {
    border-right: 0;
  }
  ::v-deep .icon-class {
    font-size: 20px;
    cursor: pointer;
    margin-left: 5px;
    vertical-align: middle;
  }
  ::v-deep .el-icon-remove {
    color: #f55023;
  }
  ::v-deep .el-icon-circle-plus {
    color: $--color-primary;
  }
  .table-row-add {
    width: 100%;
    padding: 8px 0;
    background: rgba(45, 115, 218, 0.1);
    color: $--color-primary;
    text-align: center;
    margin-top: 10px;
    cursor: pointer;
  }
</style>
