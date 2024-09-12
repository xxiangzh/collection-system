<template>
  <div>
    <search-form :status="meterState" ref="search" />
    <div class="table-content">
      <el-tabs v-model="meterState" class="tabs-line mb-15">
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
  import { useProject } from '@/hooks/event/useProject.js';
  import { fetch } from './service/interactors';
  // import { getLockNumSum, cancelLock } from './service/interactors';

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
      };
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportTemplate', 'exportFile']),
      ...mapActions('table', ['getTableData']),
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      async handleTable(action, row) {
        switch (action) {
          case 'edit':
          case 'updateCurrentPeriodReading':
          case 'updatePriorPeriodReading':
            this.uData = { ...row, type: action };
            this.dialogShow = true;
            break;
          case 'monthMeter':
            const { projectId } = useProject();
            const receivableMonth = this.$refs.search.formData.data.receivableMonth;
            await fetch(
              {
                projectId,
                receivableMonth,
              },
              'initShareMeter'
            );
            this.getTableData();
            this.$message.success('分摊抄表成功');
            break;
          // case 'lock':
          //   await getLockNumSum([row.meterReadingId]);
          //   break;
          // case 'unlock':
          //   await cancelLock([row.meterReadingId]);
          //   break;
          case 'log':
            this.uData = { ...row };
            break;
          default:
            break;
        }
      },
      // 页面操作
      async handleClick(action, data) {
        const params = this.$refs.search.getFormData();
        if (!params.projectId) return this.$message.error('请选择物业项目');
        if (!params.receivableMonth) return this.$message.error('请选择应收月份');
        // if (!params.meterType) return this.$message.error('请选择仪表分类');
        // if (!params.meterBusinessType) return this.$message.error('请选择业务分类');

        switch (action) {
          case 'import':
            await this.upload({ ...params, file: data });
            await this.getTableData();
            break;
          case 'exportTemplate':
            this.exportTemplate(params);
            break;
          case 'importMeterReading':
            await this.upload({ ...params, file: data, typeName: 'receivable-meter-share-reading' });
            await this.getTableData();
            break;
          case 'exportMeterReadingTemplate':
            this.exportTemplate({ ...params, typeName: 'receivable-meter-share-reading' });
            break;
          case 'export':
            this.exportFile({ ...params, typeName: 'receivable-meter-share-reading' });
            break;
          default:
            break;
        }
      },
    },
  };
</script>
