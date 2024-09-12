<template>
  <div>
    <div v-show="isPage" style="flex: 1; display: flex; flex-direction: column">
      <search-form :status="meterState" ref="search" />
      <div class="table-content">
        <el-tabs v-model="meterState" class="tabs-line mb-15">
          <el-tab-pane :name="i.value" v-for="i in meterStatusData" :key="i.value">
            <span slot="label"
              >{{ i.label }}<span class="badge ml-5" v-if="i.num">{{ i.num }}</span></span
            >
          </el-tab-pane>
        </el-tabs>
        <page-table @action="handleTable" @behavior="handleClick" :status="meterState" ref="table" />
      </div>
      <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
      <DialogEditReading v-if="dialogEditReadingShow" v-model="dialogEditReadingShow" :update-row="uData" />
      <dialog-more-meter v-if="dialogMoreMeterShow" v-model="dialogMoreMeterShow" :update-row="uData" />
    </div>
    <import v-if="!isPage" @cancel="handleCancel" :data="importDataList" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogMoreMeter from './component/DialogMoreMeter.vue';
  import DialogEditReading from './component/DialogEditReading.vue';
  import Import from './import.vue';
  import { getRecFun, readingRef } from './service/interactors';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      Import,
      DialogMoreMeter,
      DialogEditReading,
    },
    data() {
      return {
        dialogShow: false,
        dialogMoreMeterShow: false,
        dialogEditReadingShow: false,

        uData: null,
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
          case 'create':
            this.uData = { ...useProject(), type: action };
            this.dialogShow = true;
            break;
          case 'import':
            // this.$route.meta.title = '导入';
            const { dataList } = await this.upload({ ...params, file: data });
            this.importDataList = dataList;
            this.isPage = false;
            // this.$router.push({ path: '/receivable/meter/house/import', query: { tableData: JSON.stringify(dataList) } });
            break;
          case 'exportTemplate':
            this.exportTemplate(params);
            break;
          case 'export':
            if ((!data.meterReadingIdList || !data.meterReadingIdList.length) && !data.isFullExport)
              return this.$message.error('请选择导出对象');
            this.exportFile({
              ...data,
              exportSearchCondition: params,
            });
            break;
          case 'readingRef':
            await readingRef({
              productId: params.productId,
              projectId: params.projectId,
              receivableMonth: params.receivableMonth,
            });
            break;
          default:
            break;
        }
      },
      async handleTable(action, row) {
        switch (action) {
          case 'edit':
            this.uData = { ...row, type: action };
            this.dialogShow = true;
            break;
          // case 'lock':
          //   await getLockNumSum([row.meterReadingId]);
          //   break;
          // case 'unlock':
          //   await cancelLock([row.meterReadingId]);
          //   break;
          case 'moreMeter':
            this.uData = { ...row, meterState: this.meterState };
            this.dialogMoreMeterShow = true;
            break;
          case 'adjustMeterPeriod':
          case 'adjustMeterCurrent':
          case 'editReading':
            this.uData = { ...row, type: action };
            this.dialogEditReadingShow = true;
            break;
          case 'getRec':
            this.$confirm('是否确定生成应收？', '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              customClass: 'danger-msg',
              center: true,
              roundButton: true,
              dangerouslyUseHTMLString: true,
              beforeClose: async (act, instance, done) => {
                try {
                  if (act === 'confirm') {
                    instance.confirmButtonLoading = true;
                    const { meterReadingId, projectId } = row;
                    await getRecFun({ meterReadingId, projectId });
                    this.$message.success('操作成功');
                    await this.$refs.table.getTableData();
                  }
                  done();
                  instance.confirmButtonLoading = false;
                } catch (error) {
                  console.log(error);
                  instance.confirmButtonLoading = false;
                }
              },
            });
            break;
          default:
            break;
        }
      },
      handleCancel() {
        this.isPage = true;
        this.$route.meta.title = '户表抄表';
        this.$refs.table.getTableData();
      },
    },
  };
</script>
