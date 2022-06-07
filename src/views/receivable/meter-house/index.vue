<template>
  <div>
    <div v-show="isPage">
      <search-form :status="meterState" ref="search" />
      <div class="table-content">
        <el-tabs type="card" v-model="meterState" class="tabs-card mb-15">
          <el-tab-pane :name="i.value" v-for="i in meterStatusData" :key="i.value">
            <span slot="label"
              >{{ i.label }}<span class="badge ml-5" v-if="i.num">{{ i.num }}</span></span
            >
          </el-tab-pane>
        </el-tabs>
        <page-table @action="handleTable" @behavior="handleClick" :status="meterState" ref="table" />
      </div>
      <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
      <dialog-more-meter v-if="dialogMoreMeterShow" v-model="dialogMoreMeterShow" :update-row="uData" />
    </div>
    <import v-if="!isPage" @cancel="handleCancel" :data="importDataList" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogMoreMeter from './component/DialogMoreMeter.vue';
  import Import from './import.vue';
  import { getLockNumSum, cancelLock } from './service/interactors';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      Import,
      DialogMoreMeter,
    },
    data() {
      return {
        dialogShow: false,
        uData: null,
        dialogTipShow: false,
        meterState: '4',
        meterStatusData: [
          {
            label: '待生成应收',
            value: '4',
            num: 0,
          },
          {
            label: '已生成应收',
            value: '2',
            num: 0,
          },
        ],
        isPage: true,
        importDataList: [],
        dialogMoreMeterShow: false,
      };
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      // 页面操作
      async handleClick(action, data) {
        const params = this.$refs.search.getFormData();
        if (!params.projectId) return this.$message.error('请选择物业项目');
        if (!params.productId) return this.$message.error('请选择收费项');
        if (!params.receivableMonth) return this.$message.error('请选择应收月份');

        switch (action) {
          case 'import':
            this.$route.meta.title = '导入';
            const { dataList } = await this.upload({ ...params, file: data });
            this.importDataList = dataList;
            this.isPage = false;
            // this.$router.push({ path: '/receivable/meter/house/import', query: { tableData: JSON.stringify(dataList) } });
            break;
          case 'exportTemplate':
            this.exportTemplate(params);
            break;
          case 'export':
            if (!data.meterReadingIdList || !data.meterReadingIdList.length) return this.$message.error('请选择导出对象');
            this.exportFile({
              ...data,
              exportSearchCondition: params,
            });
            break;
          default:
            break;
        }
      },
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      async handleTable(action, row) {
        switch (action) {
          case 'edit':
            this.uData = { ...row };
            this.dialogShow = true;
            break;
          case 'lock':
            await getLockNumSum([row.meterReadingId]);
            break;
          case 'unlock':
            await cancelLock([row.meterReadingId]);
            break;
          case 'log':
            this.uData = { ...row };
            break;
          case 'moreMeter':
            this.uData = { ...row, meterState: this.meterState };
            this.dialogMoreMeterShow = true;
            break;
          default:
            break;
        }
      },
      handleCancel() {
        this.isPage = true;
        this.$route.meta.title = '户表抄表';
        this.$refs.table.getTableList();
      },
    },
  };
</script>
