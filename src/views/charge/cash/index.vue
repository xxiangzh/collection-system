<template>
  <div>
    <search-form :checkStatus="checkStatus" />
    <div class="table-content">
      <!-- <page-operation @action="handleEvent" /> -->
      <!-- <el-tabs type="card" v-model="checkStatus" class="tabs-card mb-15">
        <el-tab-pane :name="i.value" v-for="i in checkStatusData" :key="i.value">
          <span slot="label">{{ i.label }}</span>
        </el-tab-pane>
      </el-tabs> -->
      <!-- 应bugID：4805要求隐藏 -->
      <page-table :checkStatus="checkStatus" @action="handleEvent" />
    </div>
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-check v-if="dialogCheckData.show" v-model="dialogCheckData.show" :dialogData="dialogCheckData" />
    <!-- <dialog-detail v-if="detailVisible" v-model="detailVisible"></dialog-detail> -->
  </div>
</template>

<script>
  import { COLUMNS_DETAIL } from './constant/columns';

  import SearchForm from './component/SearchForm.vue';
  // import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogCheck from './component/DialogCheck.vue';
  // import DialogDetail from './component/DialogDetail.vue';

  export default {
    components: {
      SearchForm,
      // pageOperation,
      pageTable,
      DialogCheck,
      // DialogDetail,
    },
    data() {
      return {
        dialogCheckData: {
          show: false,
          title: '',
          data: [],
        },
        dialogLogData: {
          show: false,
          data: {},
        },
        logVisible: false,
        detailVisible: false,
        checkStatus: 'CONFIRMED',
        checkStatusData: [
          // {
          //   label: '未确认',
          //   value: 'NOCONFIRM',
          // },
          // {
          //   label: '已确认',
          //   value: 'CONFIRMED',
          // },
          // {
          //   label: '已驳回',
          //   value: 'CANCELED',
          // },
        ],
      };
    },
    methods: {
      /**
       * @examine 确认
       * @batchExamine 批量确认
       * checked 选中的数据
       * @logs 日志
       * @detail 查看详情
       */
      async handleEvent(type, value) {
        switch (type) {
          case 'log':
            this.dialogLogData = {
              show: true,
              params: {
                serialNo: value.no,
              },
              showPagination: false,
              typeName: 'charge-logs',
            };
            break;
          case 'examine':
            this.dialogCheckData = {
              ...this.dialogCheckData,
              data: [value],
              show: true,
              title: '确认',
            };
            break;
          case 'batchExamine':
            if (this.dialogCheckData.data?.length === 0) {
              this.$message.warning('请选择需要操作的数据');
              return;
            }
            this.dialogCheckData = {
              ...this.dialogCheckData,
              show: true,
              title: '批量确认',
            };
            break;
          case 'checked':
            this.dialogCheckData.data = value;
            break;
          case 'detail':
            this.dialogLogData = {
              show: true,
              title: '收费项明细',
              params: {
                serialNo: value.no,
              },
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'charge-cash-detail',
              type,
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
