<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog arrearage"
    :visible.sync="dialogVisible"
    width="800px"
  >
    <div v-loading="isLoading">
      <div class="project mb-25">{{ form.projectName }}-{{ form.chargeObjectFullName }}</div>
      <div class="sub-descript">
        <svg-icon name="warning"></svg-icon>
        违约明细 <span>{{ 1 }}</span> 条， 违约金额<span> {{ 100 }}</span>
        元
      </div>
      <elm-table
        border
        @pageChange="getTableList"
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
      />
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { QUERY_DATA } from '@/store/Enums';
  import { useProject } from '@/hooks/event/useProject';
  import { getLiquidated } from '../service/interactors.js';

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
        columns: [
          {
            label: '应收月份',
            prop: 'receivableDate',
            showOverflowTooltip: true,
          },
          {
            label: '应收金额',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '违约天数',
            prop: 'penalDayNumber',
            showOverflowTooltip: true,
          },
          {
            label: '计算方案',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '违约金',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '减免金额',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '应缴违约金',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
          {
            label: '状态',
            prop: 'totalAmount',
            showOverflowTooltip: true,
          },
        ],
        tableData: [],
        total: 0,
        params: QUERY_DATA,
        isLoading: false,
      };
    },
    computed: {
      dialogTitle() {
        return '违约金总额';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        projectName: useProject().projectName,
        projectId: useProject().projectId,
      };
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      async getTableList() {
        this.isLoading = true;
        await getLiquidated({ ...this.form, ...this.params });
        this.isLoading = false;
        console.log(111);
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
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
