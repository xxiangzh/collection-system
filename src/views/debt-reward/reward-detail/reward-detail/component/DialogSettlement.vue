<template>
  <el-dialog
    title="提现结算"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1070px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="80px"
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
        @selectionChange="selectionChange"
      />
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" :loading="loading" :disabled="!selectionArr.length">提交</el-button>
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
            employeeIds: [],
            transferTimeArr: [],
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
              value: 'employeeIds',
              type: 'select',
              event: 'employeeIds',
              list: 'employeeList',
              defaultProps: {
                label: 'employeeName',
                value: 'employeeId',
              },
              el: {
                clearable: true,
                filterable: true,
                multiple: true,
                'collapse-tags': true,
              },
            },
            {
              label: '划拨时间',
              value: 'transferTimeArr',
              type: 'date',
              event: 'transferTimeArr',
              el: {
                type: 'daterange',
                clearable: true,
                'value-format': 'yyyy-MM-dd',
                startPlaceholder: '开始年月日',
                endPlaceholder: '结束年月日',
              },
            },
          ],
        },
        tableData: [],
        tableColumns: [
          {
            type: 'checkbox',
            width: 60,
          },
          {
            title: '员工名称',
            field: 'employeeName',
            showOverflowTooltip: true,
          },
          {
            title: '划拨时间',
            field: 'dateStart',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return <span>{row.dateStart ? `${row.dateStart}至${row.dateEnd}` : '-'}</span>;
            },
          },
          {
            title: '待提现金额',
            field: 'amount',
            showOverflowTooltip: true,
          },
        ],
        tableLoading: false,
        loading: false,
        dialogVisible: true,
        selectionArr: [],
      };
    },
    async mounted() {
      this.$nextTick(async () => {
        const { projectId, projectName } = useProject();
        this.formData.data.projectId = projectId;
        this.formData.data.projectName = projectName;
        await this.getTableData();
        this.listTypeInfo.employeeList = [...this.tableData];
      });
    },
    methods: {
      async getTableData() {
        this.selectionArr = [];
        const params = { ...this.formData.data };
        try {
          this.tableLoading = true;
          const { data } = await Api.baseApi(params, 'withdrawSettleList');
          this.tableData = data;
          this.tableLoading = false;
        } catch (error) {
          this.tableData = [];
          this.tableLoading = false;
        }
      },
      selectionChange(arr) {
        this.selectionArr = arr;
      },
      // eslint-disable-next-line no-unused-vars
      handleEvent(ev, val) {
        switch (ev) {
          case 'employeeIds':
            this.getTableData();
            break;
          case 'transferTimeArr':
            const [dateStart, dateEnd] = val ?? [];
            this.formData.data.dateStart = dateStart;
            this.formData.data.dateEnd = dateEnd;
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
                      projectId: this.formData.data.projectId,
                      dateStart: this.formData.data.dateStart,
                      dateEnd: this.formData.data.dateEnd,
                      clearDebtsSettleVOS: this.selectionArr,
                    },
                    'withdrawSettleExe'
                  );
                  this.loading = false;
                  this.$message.success('操作成功');
                  this.$store.dispatch(`table/getTableData`);
                  this.handleClick('cancel');
                } catch (error) {
                  this.loading = false;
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
    },
  };
</script>

<style></style>
