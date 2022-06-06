<template>
  <div>
    <search-form @check="(params) => (searchParams = params)" />
    <div class="table-content">
      <page-operation :disableCheck="disableCheck" @action="handleCheck" />
      <page-table :checkResult="checkResult" @action="handleTable" />
    </div>
    <!-- <dialog-preview v-if="previewData.show" v-model="previewData.show" :dialogData="previewData"></dialog-preview> -->
    <!-- <no-edit-table v-if="dialogData.show" v-model="dialogData.show" :dialogData="dialogData"></no-edit-table> -->
  </div>
</template>

<script>
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import { fetch } from './service/interactors';

  export default {
    name: 'dataCheck',
    components: {
      pageTable,
      SearchForm,
      pageOperation,
      // DialogPreview,
    },
    data() {
      return {
        searchParams: {},
        selectionRow: [],
        checkResult: {},
      };
    },
    computed: {
      disableCheck() {
        return !this.searchParams.receivableMonth || this.selectionRow.length === 0;
      },
    },
    methods: {
      handleTable(selectionRow = []) {
        if (selectionRow.length === 0) {
          return;
        }
        this.selectionRow = selectionRow;
      },
      async handleCheck() {
        console.log(1);
        const params = {
          idList: this.selectionRow.map((item) => item.id),
          receivableMonth: this.searchParams.receivableMonth,
          projectId: this.searchParams.projectId,
        };
        const data = await fetch(params, 'dataCheck');
        console.log(data, 'data');
        this.checkResult = data;
      },
    },
  };
</script>
