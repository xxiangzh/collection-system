<template>
  <div>
    <search-form @check="(params) => (searchParams = params)" />
    <div class="table-content">
      <page-operation :disableCheck="disableCheck" @action="handleCheck" />
      <page-table :checkResult="checkResult" :isLoading="loading" @action="handleTable" />
    </div>
    <DialogCheck v-if="dialogCheckData.show" v-model="dialogCheckData.show" :dialogData="dialogCheckData" />
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import DialogCheck from './component/DialogCheck.vue';
  import { fetch } from './service/interactors';
  import { deepClone } from '@/utils/util';

  export default {
    name: 'dataCheck',
    components: {
      pageTable,
      SearchForm,
      pageOperation,
      DialogCheck,
    },
    data() {
      return {
        searchParams: {},
        selectionRow: [],
        checkResult: {},
        loading: false,
        dialogCheckData: {
          data: {},
          show: false,
          title: '',
        },
      };
    },
    computed: {
      disableCheck() {
        return !this.searchParams.receivableMonth || this.selectionRow.length === 0;
      },
    },
    methods: {
      handleTable(selectionRow = []) {
        this.selectionRow = selectionRow;
      },
      async handleCheck() {
        try {
          const params = {
            idList: this.selectionRow.map((item) => item.id),
            receivableMonth: this.searchParams.receivableMonth,
            projectId: this.searchParams.projectId,
          };
          this.loading = true;
          const data = await fetch(params, 'dataCheck');
          this.loading = false;
          this.checkResult = deepClone(data);

          const dialogKeyArr = ['02', '08', '09', '10']; // 需要展示弹窗的row
          const selectDialogRow = this.selectionRow.filter((i) => dialogKeyArr.includes(i.id));
          selectDialogRow.forEach((i) => {
            this.checkResult[i.id].errorDetails = '';
          });
          if (selectDialogRow?.length > 0) {
            const dataArr = [];
            selectDialogRow.forEach((i) => {
              if (!data[i.id].state) {
                dataArr.push(...data[i.id].errorDetails);
              }
            });
            if (dataArr?.length > 0) {
              this.dialogCheckData = {
                show: true,
                data: dataArr,
                title: '校验结果',
              };
            }
          }
        } catch (error) {
          console.log(error);
          this.loading = false;
        }
      },
    },
  };
</script>
