<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="分账"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="900px"
  >
    <div style="margin-bottom: 10px">
      <el-button type="primary" icon="el-icon-plus" @click="addRow">添加分账</el-button>
    </div>
    <elm-table
      border
      :columns="outerColumns"
      :data="tableData"
      :highlight-current-row="false"
      row-key="keyId"
      :tree-props="{ children: null, hasChildren: null }"
      max-height="737px"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { OR } from '@/enums/commonEnum';
  import Api from '../service/api';

  const _INNER_OBJ = { categoryId: '', sharingNo: '', sharingRatio: '' };
  const _OUTER_OBJ = { chargeBusinessType: '', isCategory: true };
  const PAYMENT_LIST = {
    NORMAL: {
      label: '常规收款',
      value: 'NORMAL',
      isCategory: true,
    },
    ODD: {
      label: '零星收款',
      value: 'ODD',
      isCategory: false,
    },
    CAR_CARD: {
      label: '月卡车缴费',
      value: 'CAR_CARD',
      isCategory: false,
    },
    PARKING: {
      label: '临停车缴费',
      value: 'PARKING',
      isCategory: false,
    },
  };
  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        dialogVisible: true,
        tableData: [],
        productSelectList: [],
      };
    },
    computed: {
      outerColumns() {
        return [
          {
            type: 'expand',
            className: 'noRightLine',
            render: (h, { row }) => (
              <elm-table
                style="padding: 1px 15px 15px 48px"
                border
                columns={this.innerColumns}
                data={row.children}
                highlight-current-row={false}
                max-height="500px"
              />
            ),
          },
          {
            label: '收款分类',
            prop: 'chargeBusinessType',
            minWidth: 120,
            render: (h, { row }) => (
              <el-select
                v-model={row.chargeBusinessType}
                on-change={() => {
                  row.isCategory = PAYMENT_LIST[row.chargeBusinessType]?.isCategory;
                  row.children.forEach((i) => {
                    if (!PAYMENT_LIST[row.chargeBusinessType]?.isCategory) i.categoryId = '';
                  });
                }}
              >
                {Object.values(PAYMENT_LIST)
                  .filter(
                    (item) =>
                      !this.tableData.map((i) => i.chargeBusinessType).includes(item.value) ||
                      item.value === row.chargeBusinessType
                  )
                  .map((item) => (
                    <el-option label={item.label} value={item.value} />
                  ))}
              </el-select>
            ),
          },
          {
            label: '是否精确到收费类别',
            prop: 'isCategory',
            minWidth: 120,
            render: (h, { row }) => (
              <el-select
                v-model={row.isCategory}
                disabled={!PAYMENT_LIST[row.chargeBusinessType]?.isCategory}
                on-change={() => {
                  row.children.forEach((i) => {
                    i.categoryId = '';
                  });
                }}
              >
                {Object.values(OR).map((item) => (
                  <el-option label={item.label} value={item.value} />
                ))}
              </el-select>
            ),
          },
          {
            label: '操作',
            minWidth: 35,
            render: (h, { $index }) => (
              <el-button
                type="text"
                class="colorPrimary"
                size="medium"
                on-click={() => {
                  this.tableData.splice($index, 1);
                }}
              >
                删除
              </el-button>
            ),
          },
        ];
      },
      innerColumns() {
        return [
          {
            label: '收费类别',
            prop: 'categoryId',
            minWidth: 120,
            render: (h, { row }) => (
              <el-select v-model={row.categoryId} disabled={!this.tableData.find((i) => i.keyId === row.parentId)?.isCategory}>
                {Object.values(this.productSelectList).map((item) => (
                  <el-option label={item.name} value={item.id} />
                ))}
              </el-select>
            ),
          },
          {
            label: '商户编号',
            prop: 'sharingNo',
            render: (h, { row }) => <el-input v-model={row.sharingNo} />,
          },
          {
            label: '分账比例',
            prop: 'sharingRatio',
            render: (h, { row }) => (
              <el-input v-model={row.sharingRatio} v-inputLimit={{ limit: 2, type: '+', min: 0, max: 100 }}>
                <template slot="append">%</template>
              </el-input>
            ),
          },
          {
            label: '操作',
            width: 80,
            render: (h, { $index, row }) => {
              const curTableItem = this.tableData.find((i) => i.keyId === row.parentId);
              return (
                <div>
                  {curTableItem?.children.length === 1 ? null : (
                    <i
                      class="el-icon-remove icon-class"
                      on-click={() => {
                        curTableItem?.children.splice($index, 1);
                      }}
                    />
                  )}
                  {curTableItem?.children.length < 10 && $index === curTableItem?.children.length - 1 ? (
                    <i
                      class="el-icon-circle-plus icon-class"
                      on-click={() =>
                        curTableItem?.children.push({
                          ..._INNER_OBJ,
                          keyId: `child${new Date().getTime()}`,
                          parentId: row.parentId,
                        })
                      }
                    />
                  ) : null}
                </div>
              );
            },
          },
        ];
      },
    },
    async created() {
      const { data: sharingList } = await Api.baseApi({ chargeConfigId: this.updateRow.id }, 'sharingList');
      const _obj = {};
      sharingList.forEach((item) => {
        const { id, isCategory, chargeBusinessType, categoryId, sharingNo, sharingRatio } = item;
        const _children = _obj[item.chargeBusinessType]?.children || [];
        _obj[item.chargeBusinessType] = {
          isCategory,
          chargeBusinessType,
          keyId: chargeBusinessType,
          children: [
            ..._children,
            {
              sharingNo,
              categoryId: categoryId === '0' ? '' : categoryId,
              parentId: chargeBusinessType,
              keyId: id,
              sharingRatio: this.Big(sharingRatio).times(100).toNumber(),
            },
          ],
        };
      });
      this.tableData = Object.values(_obj);
      this.productSelectList = await this.getSelectData({
        apiName: 'feeCategoriesList',
        params: {
          orderBuzCode: '01,02',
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
              for (const item of this.tableData) {
                const { chargeBusinessType, isCategory } = item;
                if (!chargeBusinessType) {
                  errorText = '收款分类不能为空';
                }
                if (errorText) break;

                // 校验子项，处理数据
                const ratioObj = {};
                for (const i of item.children) {
                  const { categoryId, sharingNo, sharingRatio } = i;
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
                  const _curRatio = ratioObj?.[`${chargeBusinessType}${categoryId}${sharingNo}`]?.num || 0;
                  ratioObj[`${chargeBusinessType}${categoryId}${sharingNo}`] = {
                    label: `${curLabel}-${sharingNo}`,
                    num: this.Big(_curRatio).plus(sharingRatio).toNumber(),
                  };
                  // 处理数据
                  formTable.push({
                    sharingNo,
                    chargeBusinessType,
                    isCategory,
                    categoryId: categoryId || 0,
                    sharingRatio: this.Big(sharingRatio).div(100).toNumber(),
                  });
                }
                if (errorText) break;

                // 校验和为1
                for (const rItem of Object.values(ratioObj)) {
                  const { label, num } = rItem;
                  if (num !== 100) {
                    errorText = `${label}的分账比例之和不为100`;
                  }
                  if (errorText) break;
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
        this.tableData.push({
          ..._OUTER_OBJ,
          keyId: new Date().getTime(),
          children: [
            {
              ..._INNER_OBJ,
              parentId: new Date().getTime(),
              keyId: `child${new Date().getTime()}`,
            },
          ],
        });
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
