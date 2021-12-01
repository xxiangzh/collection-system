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
                  {(Object.values(this.feeList) || []).map((item) => {
                    return <el-option key={item.value} label={item.label} value={item.value}></el-option>;
                  })}
                </el-select>
              ) : (
                <span>{row.name}</span>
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
                <el-input size="mini" v-model={row.penaltyRatio} disabled />
              ) : (
                <span>{row.penaltyRatio}</span>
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
            prop: 'price',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return row.editStatus ? <el-input size="mini" v-model={row.price} disabled /> : <span>{row.price}</span>;
            },
          },
          {
            label: '倍率',
            prop: 'magnification',
            render: (h, { row }) => {
              return row.editStatus && [4, 5].includes(row.feeRuleId / 1) ? (
                <el-input-number
                  size="mini"
                  controls={false}
                  v-model={row.magnification}
                  style={{ width: '100%' }}
                ></el-input-number>
              ) : (
                <span>{row.magnification || '-'}</span>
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
                  {row.editStatus ? (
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
      this.feeList = await this.getSelectData({ apiName: 'feeList', params: { id: this.form.projectId } });
      this.isRelationProductTable();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async isRelationProductTable() {
        this.loading = true;
        const data = await isRelationProductTable(this.form);
        this.tableData = data;
        this.loading = false;
      },
      async handleChange(row) {
        const detail = await feeProductDetail({ ...this.form, productId: row.productId });
        // 走表用量倍率默认是1
        if ([4, 5].includes(detail.feeRuleId / 1)) {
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
        if (!row.productId) return this.$message.error('请选择收费类别');
        await relationAppend({
          chargeObjects: [this.form],
          productList: [row],
        });
        row.editStatus = false;
        this.isRelationProductTable();
      },
      // 取消行
      cancelRow(row) {
        this.tableData = this.tableData.filter((i) => i.productId !== row.productId);
      },
      // 删除行
      async delRow(row) {
        await relationDelete({
          chargeObjects: [this.form],
          productIds: [row.productId],
        });
        this.isRelationProductTable();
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
