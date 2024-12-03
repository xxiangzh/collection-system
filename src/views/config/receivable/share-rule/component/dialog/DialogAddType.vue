<template>
  <el-dialog
    title="确认手动分摊系数"
    lock-scroll
    class="normal-dialog"
    custom-class="reset-style"
    append-to-body
    top="5vh"
    width="895px"
    :visible.sync="visible"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      inline
      label-position="left"
      label-width="auto"
      @handleEvent="handleEvent"
    />
    <elm-vxe-table
      v-loading="isLoading"
      border
      :columns="columns"
      :data="tableData"
      :highlight-current-row="false"
      max-height="550"
      :showPagination="false"
    />
    <span slot="footer" class="flex-center">
      <el-button @click="handleClick('cancel')">上一步</el-button>
      <el-button type="primary" @click="handleClick('save')">全部提交更新</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import Api from '../../service/api';

  export default {
    name: 'DialogAddType',
    props: {
      updateRow: {
        type: Object,
      },
      addType: String,
      addTypeList: Array,
    },
    data() {
      return {
        visible: true,
        listTypeInfo: {
          handRateTypeList: [
            { label: '保持不变', value: 0 },
            { label: '全部重置为1', value: 1 },
          ],
        },
        formData: {
          ref: null,
          data: {
            handRateType: 0,
          },
          rules: {},
          btnList: [],
          fieldList: [
            {
              label: '原有分摊对象手动分摊系数',
              value: 'handRateType',
              type: 'radio',
              list: 'handRateTypeList',
              event: 'handRateType',
              required: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
            },
          ],
        },
        isLoading: false,
        tableData: [],
        columns: [
          {
            label: '楼栋单元',
            prop: 'buildUnitName',
            showOverflowTooltip: true,
          },
          {
            label: '楼层',
            prop: 'floorNo',
            showOverflowTooltip: true,
          },
          {
            label: '房间号',
            prop: 'roomNo',
            showOverflowTooltip: true,
          },
          {
            label: '分摊系数',
            prop: 'shareRatioBase',
            showOverflowTooltip: true,
          },
          {
            label: '自动系数',
            prop: 'autoRate',
            showOverflowTooltip: true,
          },
          {
            label: '手动系数',
            prop: 'handRate',
            minWidth: 100,
            render: (h, { row }) => {
              return row.id == null ? (
                <el-input-number
                  v-model={row.handRate}
                  controls={false}
                  min={0}
                  style="width: 100%"
                  on-blur={() => {
                    if (!this.Big(row.handRate || 0).eq(row.oldHandRate || 0)) {
                      this.getTableList();
                    }
                  }}
                ></el-input-number>
              ) : (
                <span>{row.handRate}</span>
              );
            },
            showOverflowTooltip: true,
          },
          {
            label: '复合系数',
            prop: 'compositeRate',
            // width: 220,
            showOverflowTooltip: true,
          },
          {
            label: '分摊比例',
            prop: 'shareRatio',
            // width: 220,
            showOverflowTooltip: true,
          },
        ],
      };
    },
    watch: {},
    mounted() {
      this.getTableList();
    },
    methods: {
      getParams() {
        const addTypeList = this.addTypeList.map((item) => {
          const { chargeObjectId, chargeObjectType } = item;
          return {
            chargeObjectId,
            chargeObjectType,
            handRate: 1,
            projectId: this.updateRow.projectId,
          };
        });
        const params = {
          addChargeObjList:
            this.addType === 'add'
              ? this.tableData.length
                ? this.tableData.filter((item) => item.id == null)
                : addTypeList
              : [],
          delChargeObjList: this.addType === 'del' ? addTypeList : [],
          handRateType: this.formData.data.handRateType,
          projectId: this.updateRow.projectId,
          shareRuleId: this.updateRow.shareRuleId,
        };
        return params;
      },
      async getTableList() {
        this.isLoading = true;
        const { data } = await Api.baseApi(this.getParams(), 'shareRuleObjOperate');
        data.sort((a, b) => {
          return a.id == null && b.id ? -1 : 1;
        });
        this.tableData = data.map((item) => {
          return {
            ...item,
            oldHandRate: item.handRate,
          };
        });
        this.isLoading = false;
      },
      handleEvent(ev) {
        switch (ev) {
          case 'handRateType':
            this.getTableList();
            break;

          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.$confirm(
              this.addType === 'del'
                ? '删除后，剩余分摊对象分摊比例均会发生变化，是否确认删除？'
                : '提交后所有分摊对象分摊比例均会发生变化， 是否确认提交？',
              '提示',
              {
                customClass: 'danger-msg',
                center: true,
              }
            ).then(async () => {
              await Api.baseApi(this.getParams(), 'shareRuleObjWeightSave');
              this.$message.success('更新成功');
              this.$emit('input', false);
              this.$emit('refreshTable');
            });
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

<style lang="scss" scoped></style>
