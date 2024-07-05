<template>
  <el-dialog
    title="分润明细成本扣款"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1040px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="70px"
      @handleEvent="handleEvent"
      inline
    >
    </elm-form>
    <el-form ref="tableForm" :model="{ tableData }">
      <VxeTableTemplate
        :table-data="tableData"
        :tableColumns="tableColumns"
        :is-loading="tableLoading"
        :pad="15"
        :maxHeight="550"
        :isShowPager="false"
      />
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" :loading="loading" :disabled="!tableData.length">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { useProject } from '@/hooks/event/useProject';
  import Api from '../constant/api';

  export default {
    props: {
      dialogData: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        listTypeInfo: {
          employeeList: [],
        },
        formData: {
          ref: null,
          data: {
            projectId: '',
            projectName: '',
            employeeId: '',
            year: '',
          },
          rules: {},
          fieldList: [
            {
              label: '物业项目',
              value: 'projectName',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '员工',
              value: 'employeeId',
              type: 'select',
              event: 'employeeId',
              list: 'employeeList',
              required: true,
              defaultProps: {
                label: 'name',
                value: 'id',
              },
              el: {
                clearable: false,
                filterable: true,
              },
            },
            {
              label: '年月',
              value: 'year',
              type: 'date',
              event: 'year',
              required: true,
              el: {
                type: 'monthrange',
                clearable: false,
                'value-format': 'yyyy-MM',
                startPlaceholder: '开始年月',
                endPlaceholder: '结束年月',
              },
            },
          ],
        },
        tableData: [],
        tableColumns: [
          {
            title: '员工名称',
            field: 'employeeName',
            // width: 200,
            showOverflowTooltip: true,
          },
          {
            title: '年月',
            field: 'yearMonth',
            // width: 200,
            showOverflowTooltip: true,
          },
          {
            title: '待入账金额',
            field: 'waitEntryAmount',
            // width: 200,
            showOverflowTooltip: true,
          },
          {
            title: '成本扣款',
            field: 'costAmount',
            // width: 200,
            showOverflowTooltip: true,
            render: (h, { row, seq }) => {
              return (
                <el-form-item
                  prop={`tableData.${seq - 1}.costAmount`}
                  rules={[{ required: true, message: '请输入成本扣款' }]}
                  style="margin-bottom: 3px;"
                >
                  <el-input
                    v-model={row.costAmount}
                    v-inputLimit={{ limit: 2, type: '+', min: 0 }}
                    placeholder="请输入"
                  ></el-input>
                </el-form-item>
              );
            },
          },
        ],
        tableLoading: false,
        loading: false,
        dialogVisible: true,
      };
    },
    mounted() {
      this.$nextTick(async () => {
        const { projectId, projectName } = useProject();
        this.formData.data.projectId = projectId;
        this.formData.data.projectName = projectName;
        this.tableData = [];
        const { data: employeeList } = await Api.coreApi({ projectId }, 'employeeList');
        this.listTypeInfo.employeeList = employeeList;
      });
    },
    methods: {
      async getTableData() {
        const params = { ...this.formData.data };
        if (!params.employeeId || !params.ymStart || !params.ymEnd) {
          this.tableData = [];
          return;
        }
        try {
          this.tableLoading = true;
          const { data } = await Api.baseApi(params, 'getCostDeductPreview');
          this.tableData = data?.detailIds?.length
            ? [{ ...params, ...data, waitEntryAmount: data.costAmount, costAmount: null }]
            : [];
          this.tableLoading = false;
        } catch (error) {
          this.tableData = [];
          this.tableLoading = false;
        }
      },
      // eslint-disable-next-line no-unused-vars
      handleEvent(ev, val) {
        switch (ev) {
          case 'employeeId':
            this.formData.data.employeeName = this.listTypeInfo.employeeList.find((item) => item.id === val)?.name;
            this.getTableData();
            break;
          case 'year':
            const [ymStart, ymEnd] = val ?? [];
            this.formData.data.ymStart = ymStart;
            this.formData.data.ymEnd = ymEnd;
            this.getTableData();
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.$refs.tableForm.validate(async (valid) => {
              if (valid) {
                try {
                  this.loading = true;
                  await Api.baseApi(
                    {
                      costDeductDetailList: this.tableData.map(({ costAmount, detailIds, yearMonth }) => ({
                        costAmount,
                        detailIds,
                        yearMonth,
                      })),
                      employeeId: this.formData.data.employeeId,
                      projectId: this.formData.data.projectId,
                    },
                    'costDeduct'
                  );
                  this.loading = false;
                  this.$store.dispatch(`table/getTableData`);
                  this.handleClick('cancel');
                } catch (error) {
                  this.loading = false;
                }
              } else {
                this.$message.warning('请输入成本扣款');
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
    },
  };
</script>

<style></style>
