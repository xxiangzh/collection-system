<template>
  <div class="dialog-form">
    <el-dialog
      @close="handleClick('cancel')"
      title="提前生成应收"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      width="1200px"
    >
      <div style="display: flex">
        <div style="min-width: 250px">
          <div class="dialogItemLabel">请选择计费对象</div>
          <BatchTree
            ref="batchTree"
            :leafApi="'chargeobjectlist'"
            @checkChange="checkChange"
            :updateRow="{ projectId: updateRow.searchFormData.projectId }"
          />
        </div>
        <div style="margin-left: 20px; flex: 1">
          <div style="display: flex; justify-content: space-between; align-items: baseline">
            <div class="dialogItemLabel">请选择收费项</div>
            <el-button type="primary" icon="el-icon-plus" @click="addFee">添加收费项</el-button>
          </div>
          <elm-table border :columns="columns" :data="form.productDTOs" v-loading="isLoading" max-height="336" />
        </div>
      </div>
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" v-preventReClick> 确认 </el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
    <DialogProducts
      v-if="dialogProductsShow"
      v-model="dialogProductsShow"
      :checkedKeys="form.productDTOs.map((i) => i.productId)"
      @getCheckedKeys="getCheckedKeys"
      :treeData="treeData"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { fetch } from '../service/interactors.js';
  import ApiCommon from '@/api/select';
  import DialogProducts from '@/components/DialogProducts/index.vue';
  import BatchTree from '@/components/BatchTree/index.vue';
  import { loadingFun } from '@/utils/util';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {
      BatchTree,
      DialogProducts,
    },
    data() {
      return {
        dialogVisible: true,
        dialogProductsShow: false,
        isLoading: false,
        recWayList: {
          Time: {
            value: 'Time',
            rangeType: 'date',
            typeLabel: '按日期计算',
            label: '日期',
          },
          Month: {
            value: 'Month',
            rangeType: 'month',
            typeLabel: '按月份计算',
            label: '月份',
          },
        },
        columns: [
          {
            label: '收费类别',
            prop: 'categoryName',
            minWidth: 100,
            showOverflowTooltip: true,
          },
          {
            label: '收费项',
            prop: 'name',
            minWidth: 100,
            showOverflowTooltip: true,
          },
          {
            label: '周期',
            prop: 'cycle',
            minWidth: 90,
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return (
                <el-select
                  v-model={row.cycle}
                  style="width: 130px"
                  onChange={() => {
                    this.$set(row, 'receivableTime', []);
                    this.$set(row, 'startTime', '');
                    this.$set(row, 'endTime', '');
                  }}
                >
                  {Object.values(this.recWayList).map((i) => (
                    <el-option label={i.typeLabel} value={i.value} />
                  ))}
                </el-select>
              );
            },
          },
          {
            label: '应收时间',
            prop: 'receivableTime',
            minWidth: 160,
            showOverflowTooltip: true,
            render: (h, { row }) => (
              <el-date-picker
                style="width: 250px"
                v-model={row.receivableTime}
                type={`${this.recWayList[row.cycle]?.rangeType || 'date'}range`}
                start-placeholder={`开始${this.recWayList[row.cycle]?.label || '日期'}`}
                end-placeholder={`结束${this.recWayList[row.cycle]?.label || '日期'}`}
                value-format="yyyy-MM-dd"
                picker-options={{
                  disabledDate: (time) => {
                    const t = this.recWayList[row.cycle]?.rangeType === 'month' ? new Date().getDate() : 1;
                    return time.getTime() < Date.now() - 86400000 * t;
                  },
                }}
                onInput={(val) => {
                  row.startTime = val[0];
                  row.endTime = val[1];
                }}
              />
            ),
          },
          {
            label: '操作',
            minWidth: 40,
            showOverflowTooltip: true,
            render: (h, { row }) => (
              <el-button
                type="text"
                onClick={() => {
                  this.form.productDTOs = this.form.productDTOs.filter((i) => i.productId !== row.productId);
                }}
              >
                删除
              </el-button>
            ),
          },
        ],
        form: {
          chargeObjects: [],
          productDTOs: [],
        },
        treeData: [],
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async feeCategoriesProducts() {
        const { data } = await ApiCommon.feeCategoriesProducts({
          projectId: this.updateRow.searchFormData.projectId,
        });
        function translators(arr) {
          return arr.map(function (item) {
            item.id = item.productId ? item.productId : `${item.id}-categoryId`;
            if (item.products) {
              // 只返回非能耗类
              item.products = item.products.filter((i) => !i.isEnergy);
              item.disabled = !item.products.length;
              translators(item.products);
            }
            return item;
          });
        }
        translators(data);
        return data;
      },
      async addFee() {
        this.dialogProductsShow = true;
        this.treeData = await this.feeCategoriesProducts();
      },
      checkChange() {
        this.form.chargeObjects = this.$refs.batchTree.$refs.chargeObjTree.getCheckedNodes(true);
      },
      async getCheckedKeys(productIds) {
        const { data: products } = await ApiCommon.productDetailList({
          productIds: productIds.filter((i) => !i.includes('categoryId')),
          projectId: this.updateRow.searchFormData.projectId,
        });
        this.form.productDTOs = products.map((i) => {
          return {
            ...i,
            cycle: 'Time',
            receivableTime: [],
          };
        });
      },
      // 处理表单点击事件
      async handleClick(evName) {
        const validFun = () => {
          let isError = false;
          if (this.form.chargeObjects.length === 0) {
            isError = '计费对象不能为空';
          } else if (this.form.productDTOs.length === 0) {
            isError = '收费项不能为空';
          } else if (this.form.productDTOs.find((i) => i.receivableTime.length === 0)) {
            isError = '应收时间不能为空';
          }
          return isError;
        };
        switch (evName) {
          case 'save':
            try {
              const isError = validFun();
              if (isError) {
                this.$message.error(isError);
                return;
              } else {
                loadingFun(
                  () =>
                    fetch(
                      {
                        chargeObjects: this.form.chargeObjects.map((item) => {
                          return {
                            chargeObjectId: item.chargeObjectId,
                            chargeObjectType: item.chargeObjectType,
                            customerId: item.customerId,
                            customerType: item.customerType,
                          };
                        }),
                        productDTOs: this.form.productDTOs.map((item) => {
                          const { endTime, isEnergy, productId, startTime, cycle } = item;
                          return {
                            endTime,
                            isEnergy,
                            productId,
                            startTime,
                            type: cycle === 'Time' ? 0 : 1, // type  "提前生成应收类型: 0 按日,1 按月"
                          };
                        }),
                        projectId: this.updateRow.searchFormData.projectId,
                      },
                      'futureCreate',
                      {
                        timeout: 180 * 1000,
                        retry: 0,
                      }
                    ),
                  () => {
                    // this.$message.success('操作成功');
                    this.$emit('input', false);
                    this.getTableData();
                  }
                );
              }
            } catch (error) {
              console.log(error);
            }
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  .dialog-form::v-deep .el-dialog__footer {
    margin: 0;
  }
  .dialogItemLabel {
    margin: 10px 0 20px 0;
    &::before {
      content: '*';
      color: #f56c6c;
      margin-right: 4px;
    }
  }
</style>
