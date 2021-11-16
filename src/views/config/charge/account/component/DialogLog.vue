<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog arrearage"
    :visible.sync="dialogVisible"
    width="800px"
  >
    <div class="link-dialog">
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
  import { COLUMNS_LOG } from '../constant/columns';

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
        columns: COLUMNS_LOG,
        tableData: [],
        total: 0,
        params: QUERY_DATA,
      };
    },
    computed: {
      dialogTitle() {
        return '日志';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      async getTableList() {
        console.log(111);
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

<style lang="scss">
  .arrearage {
    .el-dialog__body {
      position: relative;
    }
    .sub-descript {
      position: absolute;
      top: 0px;
      left: 0px;
      margin: 0px;
      width: 100%;
    }
  }
</style>
