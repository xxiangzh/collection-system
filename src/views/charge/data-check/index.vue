<template>
  <div>
    <search-form @check="(params) => (searchParams = params)" ref="search" />
    <div class="table-content">
      <page-operation :disableCheck="disableCheck" @action="handleCheck" />
      <page-table :checkResult="checkResult" :isLoading="loading" @action="handleTable" />
    </div>
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import { fetch } from './service/interactors';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'dataCheck',
    components: {
      pageTable,
      SearchForm,
      pageOperation,
    },
    data() {
      return {
        searchParams: {},
        selectionRow: [],
        checkResult: {},
        loading: false,
      };
    },
    computed: {
      disableCheck() {
        return !this.searchParams.receivableMonth || this.selectionRow.length === 0;
      },
    },
    watch: {
      $route: {
        handler() {
          this.getResult();
        },
      },
    },
    mounted() {
      this.getResult();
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
          this.$message.success(data);
          this.checkResult = { type: 'checking' };
          this.loading = false;
        } catch (error) {
          console.log(error);
          this.loading = false;
        }
      },
      getResult() {
        if (typeof this.$route.query.checkResult === 'object') {
          const { item, checkResult } = this.$route.query;
          const OBJ = {};
          Object.keys(checkResult).forEach((it) => {
            OBJ[it] = {
              ...checkResult[it],
              errorDetails: checkResult[it].errorDetails
                ? checkResult[it].errorDetails.map((i) => `${i.chargeObjectName} | ${i.customerName}`).join(', ')
                : '',
            };
          });
          this.checkResult = { ...OBJ };
          this.$nextTick(() => {
            this.$refs.search.$refs.search.formData.data.projectId = item.projectId;
            useProject('set', item.projectId);
            this.$refs.search.$refs.search.formData.data.receivableMonth = item.receivableMonth;
          });
        }
      },
    },
  };
</script>
