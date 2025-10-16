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
            employeeId: '',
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
              label: '划拨时间',
              value: 'transferTimeArr',
              type: 'date',
              event: 'transferTimeArr',
              required: true,
              el: {
                type: 'daterange',
                clearable: false,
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
            // width: 200,
            showOverflowTooltip: true,
          },
          {
            title: '划拨时间',
            field: 'transferTime',
            // width: 200,
            showOverflowTooltip: true,
          },
          {
            title: '待提现金额',
            field: 'amount1',
            // width: 200,
            showOverflowTooltip: true,
          },
          {
            title: '本次结算金额',
            field: 'amount2',
            // width: 200,
            showOverflowTooltip: true,
            render: (h, { row, seq }) => {
              return (
                <el-form-item
                  prop={`tableData.${seq - 1}.amount2`}
                  rules={[{ required: true, message: '请输入本次结算金额' }]}
                  style="margin-bottom: 3px;"
                >
                  <el-input v-model={row.amount2} v-inputLimit={{ limit: 2, type: '+', min: 0 }} placeholder="请输入"></el-input>
                </el-form-item>
              );
            },
          },
        ],
        tableLoading: false,
        loading: false,
        dialogVisible: true,
        selectionArr: [],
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
        this.selectionArr = [];
        const params = { ...this.formData.data };
        if (!params.employeeId || !params.transferTimeStart || !params.transferTimeStart) {
          this.tableData = [];
          return;
        }
        try {
          this.tableLoading = true;
          const { data } = await Api.baseApi(params, '');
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
          case 'employeeId':
            this.formData.data.employeeName = this.listTypeInfo.employeeList.find((item) => item.id === val)?.name;
            this.getTableData();
            break;
          case 'transferTimeArr':
            const [transferTimeStart, transferTimeEnd] = val ?? [];
            this.formData.data.transferTimeStart = transferTimeStart;
            this.formData.data.transferTimeEnd = transferTimeEnd;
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
                      employeeId: this.formData.data.employeeId,
                      projectId: this.formData.data.projectId,
                    },
                    ''
                  );
                  this.loading = false;
                  this.$store.dispatch(`table/getTableData`);
                  this.handleClick('cancel');
                } catch (error) {
                  this.loading = false;
                }
              } else {
                this.$message.warning('请输入本次结算金额');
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
