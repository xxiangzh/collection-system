<template>
  <div class="table-content">
    <div class="table">
      <elm-table
        border
        :columns="columns"
        :data="tableData"
        :highlight-current-row="false"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :showPagination="false"
        height="calc( 100vh - 240px )"
      />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData" @save="handleEditSave"></dialog-form>
    <div class="foot-operation">
      <el-button type="primary" @click="handleClick('save')">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </div>
  </div>
</template>

<script lang="jsx">
  import { QUERY_DATA } from '@/store/Enums';
  import { COLUMNS_IMPORT } from './constant/columns';
  import DialogForm from './component/DialogForm.vue';
  import { importSave } from './service/interactors';

  export default {
    name: 'PageTable',
    components: {
      DialogForm,
    },
    data() {
      return {
        tableData: [],
        columns: [
          ...COLUMNS_IMPORT,
          {
            label: '操作',
            width: 80,
            prop: 'name',
            fixed: 'right',
            render: (h, { row }) => {
              return (
                <div>
                  <el-button type="text" size="medium" on-click={() => this.handleTableClick(row)}>
                    修改
                  </el-button>
                </div>
              );
            },
          },
        ],
        params: QUERY_DATA,
        dialogShow: false,
        uData: null,
      };
    },
    created() {
      this.getTableList();
    },
    methods: {
      // 获取表格数据
      async getTableList() {
        this.tableData = JSON.parse(this.$route.query.tableData);
        this.tableData.forEach((i, index) => {
          i.id = index;
        });
      },
      // 点击修改
      handleTableClick(row) {
        this.uData = { ...row, source: 'import' };
        this.dialogShow = true;
      },
      // 修改
      handleEditSave(row) {
        this.$message.success('修改成功');
        console.log(this.tableData);
        this.tableData = this.tableData.map((i) => {
          if (i.id === row.id) {
            console.log(i, row);
            // eslint-disable-next-line no-param-reassign
            i = { ...row };
          }
          return i;
        });
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            await importSave(this.tableData);
            break;
          case 'cancel':
            this.$router.back();
            break;
          default:
            break;
        }
      },
    },
  };
</script>
