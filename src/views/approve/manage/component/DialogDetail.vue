<template>
  <el-dialog title="审核" class="normal-dialog" :visible.sync="dialogVisible" width="840px" @close="handleClick('cancel')">
    <div style="margin-bottom: 15px; color: #333">操作类型：{{ dialogData.data.operatorTypeText }}</div>
    <elm-table border :columns="columns" :data="tableData" maxHeight="560" />
    <span slot="footer" class="dialog-footer">
      <el-button v-if="!disabled" type="primary" @click="handleClick('check')">立即审核</el-button>
      <el-button v-else type="primary" @click="handleClick('check')">查看审核意见</el-button>
      <el-button @click="handleClick('cancel')">{{ !disabled ? '取消' : '关闭' }}</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import Api from '../service/api';

  export default {
    name: 'DialogForm',
    props: {
      dialogData: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        columns: [
          {
            label: '修改对象',
            prop: 'obj',
          },
          {
            label: '修改字段',
            prop: 'fieldName',
          },
          {
            label: '修改前',
            prop: 'fieldBeforeValue',
            formatter: (row) => {
              return row.fieldBeforeValue || '-';
            },
          },
          {
            label: '修改后',
            prop: 'fieldAfterValue',
            formatter: (row) => {
              return row.fieldAfterValue || '-';
            },
          },
        ],
        tableData: [],
      };
    },
    computed: {
      disabled() {
        return this.dialogData.data.approvalResultStatus !== 0 && this.dialogData.data.approvalResultStatus !== 3;
      },
    },
    async created() {
      const { data } = await Api.reviewApi(
        {
          id: this.dialogData.data.id,
        },
        'detail'
      );
      const tableData = [];
      data.detailListVOList.forEach((item) => {
        if (
          !tableData.find(({ fieldName }) => fieldName === item.fieldName) &&
          !(['ADD_PRODUCT', 'UPDATE_PRODUCT'].includes(this.dialogData.data.operatorType) && item.fieldName === '收费类别')
        ) {
          tableData.push({
            ...item,
            obj: data.obj,
          });
        }
      });
      this.tableData = tableData;
    },
    methods: {
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'check':
            this.$emit('action', 'audit', this.dialogData.data);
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

<style scoped>
  .content {
    text-align: center;
  }
</style>
