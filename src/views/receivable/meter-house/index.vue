<template>
  <div>
    <search-form :status="meterState" ref="search" />
    <div class="table-content">
      <el-tabs type="card" v-model="meterState" class="tabs-card mb-15">
        <el-tab-pane :name="i.value" v-for="i in meterStatusData" :key="i.value">
          <span slot="label"
            >{{ i.label }}<span class="badge ml-5" v-if="i.num">{{ i.num }}</span></span
          >
        </el-tab-pane>
      </el-tabs>
      <page-table @action="handleTable" @behavior="handleClick" :status="meterState" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import { getLockNumSum, cancelLock } from './service/interactors';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
    },
    data() {
      return {
        dialogShow: false,
        uData: null,
        dialogTipShow: false,
        meterState: '0',
        meterStatusData: [
          {
            label: '未锁定',
            value: '0',
            num: 0,
          },
          {
            label: '已锁定',
            value: '1',
            num: 0,
          },
          {
            label: '已生成应收',
            value: '2',
            num: 0,
          },
        ],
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
            const { dataList } = await this.upload({ ...params, file: data });
            this.$router.push({ path: '/receivable/meter/house/import', query: { tableData: JSON.stringify(dataList) } });
            break;
          case 'exportTemplate':
            this.exportTemplate(params);
            break;
          case 'export':
            if (!params.meterReadingIdList || !params.meterReadingIdList.length) return this.$message.error('请选择导出对象');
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
          default:
            break;
        }
      },
    },
  };
</script>
