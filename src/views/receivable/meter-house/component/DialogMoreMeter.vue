<template>
  <el-dialog
    title="查看分表"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    width="900px"
    :visible.sync="dialogVisible"
  >
    <div class="pb-10 pl-30 pr-30">
      <el-form ref="tableForm" :model="formData.data">
        <elm-table
          border
          :columns="columns"
          :data="formData.data.tableData"
          :highlight-current-row="false"
          :showPagination="false"
          v-loading="loading"
          :max-height="500"
          ref="table"
        />
      </el-form>
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { getSubMeterList } from '../service/interactors';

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
        formData: {
          data: {
            tableData: [],
          },
        },
        columns: [
          {
            label: '仪表名称',
            prop: 'subMeterName',
            showOverflowTooltip: true,
          },
          {
            label: '仪表号',
            prop: 'subMeterNo',
            showOverflowTooltip: true,
          },
          {
            label: '上期读数',
            prop: 'priorPeriodReading',
            showOverflowTooltip: true,
          },
          {
            label: '本期读数',
            prop: 'currentPeriodReading',
            showOverflowTooltip: true,
          },
          {
            label: '倍率',
            prop: 'magnification',
            showOverflowTooltip: true,
          },
          {
            label: '本期用量',
            prop: 'currentPeriodUsage',
            showOverflowTooltip: true,
          },
        ],
        loading: false,
      };
    },
    async created() {
      this.getSubMeterList();
    },
    methods: {
      ...mapActions('updates', ['updateData']),
      async getSubMeterList() {
        this.loading = true;
        const data = await getSubMeterList(this.updateRow);
        this.formData.data.tableData = data;
        this.loading = false;
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$refs.tableForm.resetFields();
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
