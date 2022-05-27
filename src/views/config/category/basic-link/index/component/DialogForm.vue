<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1150px"
  >
    <div class="pb-10 pl-30 pr-30">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="140px"
        class="form-col-4"
        label-position="top"
        @handleClick="handleClick"
      />
      <elm-table
        border
        :columns="columns"
        :data="tableData"
        :highlight-current-row="false"
        :showPagination="false"
        v-loading="loading"
        :max-height="500"
        ref="table"
        @cell-dblclick="handleDblclick"
      />
      <div class="table-row-add" @click="addRow" v-if="!disabled"><i class="el-icon-plus"></i>添加收费项</div>
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import ElmPopover from '@/components/Elm-popover/index.vue';
  import { useProject } from '@/hooks/event/useProject';
  import { OR } from '@/enums/commonEnum';
  import { multipliedByHundred } from '@/utils/util';
  import { RULES, FIELD_LIST } from '../constant/fields.jsx';
  import { feeProductDetail, relationAppend, isRelationProductTable, relationDelete } from '../service/interactors.js';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          chargeObjectList: [],
        },
        form: {
          chargeObjectId: '',
          chargeObjectText: '',
          chargeObjectType: '',
          chargeObjectNo: '',
          projectName: '',
          projectId: '',
          customerName: '',
        },
        formData: {
          ref: null,
          rules: RULES,
          fieldList: FIELD_LIST,
        },
        columns: [
          {
            label: '收费项',
            prop: 'id',
            width: 190,
            render: (h, { row }) => {
              return row.editStatus ? (
                <el-select
                  v-model={row.productId}
                  placeholder="请选择收费项(必填)"
                  size="mini"
                  filterable
                  onChange={() => this.handleChange(row)}
                >
                  {this.feeList.map((item) => {
                    return <el-option key={item.id} label={item.name} value={item.id}></el-option>;
                  })}
                </el-select>
              ) : (
                <span>{row.name}</span>
              );
            },
          },
          {
            label: '仪表号',
            prop: 'subMeterNo',
            render: (h, { row }) => {
              return (row.editStatus && row.isEnergy) || (row.editMagnificationStatus && row.isEnergy) ? (
                <el-input
                  disabled={this.tableData.filter((i) => i.productId === row.productId).length === 1}
                  size="mini"
                  v-model={row.subMeterNo}
                  style={{ width: '100%' }}
                />
              ) : (
                <span>{row.isEnergy ? row.subMeterNo : '-'}</span>
              );
            },
          },
          {
            label: '是否托收',
            prop: 'isCollection',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              const label = OR[row.isCollection]?.label ?? '';
              return row.editStatus ? <el-input size="mini" v-model={label} disabled /> : <span>{label}</span>;
            },
          },
          {
            label: '违约金比例',
            prop: 'penaltyRatio',
            render: (h, { row }) => {
              return row.editStatus ? (
                <el-input size="mini" value={`${multipliedByHundred(row.penaltyRatio)}%`} disabled />
              ) : (
                <span>{multipliedByHundred(row.penaltyRatio)}%</span>
              );
            },
          },
          {
            label: '计费方式',
            prop: 'feeRuleName',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return row.editStatus ? (
                <el-input size="mini" v-model={row.feeRuleName} disabled />
              ) : (
                <span>{row.feeRuleName}</span>
              );
            },
          },
          {
            label: '计费单价',
            prop: 'priceString',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return row.editStatus ? (
                <el-input size="mini" v-model={row.priceString} disabled />
              ) : (
                <span>{row.priceString}</span>
              );
            },
          },
          {
            label: '倍率',
            prop: 'magnification',
            render: (h, { row }) => {
              return (row.editStatus && row.isEnergy) || (row.editMagnificationStatus && row.isEnergy) ? (
                <el-input-number
                  size="mini"
                  controls={false}
                  v-model={row.magnification}
                  style={{ width: '100%' }}
                ></el-input-number>
              ) : (
                <span>{row.isEnergy ? row.magnification : '-'}</span>
              );
            },
          },
          {
            label: '操作',
            width: 100,
            prop: 'name',
            fixed: 'right',
            hidden: true,
            render: (h, { $index, row }) => {
              return (
                <div>
                  {row.editStatus || row.editMagnificationStatus ? (
                    <div>
                      <el-button type="text" size="medium" on-click={() => this.saveRow(row)}>
                        保存
                      </el-button>
                      <el-button type="delete" size="medium" on-click={() => this.cancelRow(row)}>
                        取消
                      </el-button>
                    </div>
                  ) : (
                    <ElmPopover uniqueId={$index} on-confirm={() => this.delRow(row)} />
                  )}
                </div>
              );
            },
          },
        ],
        tableData: [],
        rowForm: {
          feeRuleId: '',
          feeRuleName: '',
          id: '',
          isCollection: '',
          isLadderPrice: '',
          ladderPrice: '',
          magnification: undefined,
          name: '',
          penaltyRatio: '',
          price: '',
          productId: '',
          editStatus: true,
        },
        feeList: [],
        loading: false,
      };
    },
    computed: {
      dialogTitle() {
        return this.updateRow.detail ? '查看关联详情' : '关联详情';
      },
      disabled() {
        return this.updateRow.detail;
      },
    },
    async created() {
      if (this.disabled) {
        this.columns = this.columns.filter((i) => !i.hidden);
      }
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectId: useProject().projectId,
        projectName: useProject().projectName,
      };
      this.feeList = await this.getSelectData({ apiName: 'feeList', params: { projectId: this.form.projectId }, format: false });
      this.isRelationProductTable();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      // 双击修改倍率
      handleDblclick(row) {
        !this.form.detail && this.$set(row, 'editMagnificationStatus', true);
      },
      async isRelationProductTable() {
        this.loading = true;
        const data = await isRelationProductTable(this.form);
        this.tableData = data;
        this.tableData = this.tableData.map((i) => {
          i.copyMagnification = i.magnification;
          i.copySubMeterNo = i.subMeterNo;
          return i;
        });
        const projectIds = this.tableData.map((i) => i.productId);
        this.feeList = this.feeList.filter((i) => {
          return !projectIds.includes(i.id) || i.isEnergy;
        });
        this.loading = false;
      },
      async handleChange(row) {
        const detail = await feeProductDetail({ ...this.form, productId: row.productId });
        // 能耗默认是1
        if (detail.isEnergy) {
          detail.magnification = 1;
        } else {
          detail.magnification = '';
        }
        this.$set(this.tableData, this.tableData.length - 1, { ...row, ...detail });
      },
      // 添加一行
      addRow() {
        if (this.tableData[this.tableData.length - 1]?.editStatus) return this.$message.error('请保存上一条');
        this.tableData.push({ ...this.rowForm });
        setTimeout(() => {
          const tableref = this.$el.querySelector('.el-table__body-wrapper');
          tableref.scrollTop = tableref.scrollHeight;
        }, 100);
      },
      // 每行保存
      async saveRow(row) {
        if (!row.productId) return this.$message.error('请选择收费项');
        try {
          await relationAppend({
            chargeObjects: [this.form],
            productList: [row],
          });
          // 编辑倍率
          if (row.editMagnificationStatus) {
            row.editMagnificationStatus = false;
          } else {
            row.editStatus = false;
            this.isRelationProductTable();
          }
        } catch (error) {
          console.log(error);
        }
      },
      // 取消行
      cancelRow(row) {
        // 编辑倍率
        if (row.editMagnificationStatus) {
          row.editMagnificationStatus = false;
          row.magnification = row.copyMagnification;
          row.subMeterNo = row.copySubMeterNo;
        } else {
          this.tableData = this.tableData.filter((i) => !i.editStatus);
        }
      },
      // 删除行
      async delRow(row) {
        await relationDelete({
          projectId: row.projectId,
          relationId: row.id,
        });
        this.isRelationProductTable();
        this.feeList = await this.getSelectData({
          apiName: 'feeList',
          params: { projectId: this.form.projectId },
          format: false,
        });
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style scoped>
  .table-row-add {
    width: 100%;
    padding: 8px 0;
    background: rgba(45, 115, 218, 0.1);
    color: #2d73da;
    text-align: center;
    margin-top: 10px;
    cursor: pointer;
  }
</style>
