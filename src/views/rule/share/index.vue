<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleTableClick('share')" />
      <page-table @action="handleTable" />
    </div>
    <new-dialog v-if="newDialogshow" v-model="newDialogshow" :update-row="dialogRow"></new-dialog>
    <share-dialog v-if="shareDialogShow" v-model="shareDialogShow" :update-row="shareRow"></share-dialog>
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import newDialog from './component/newDialog.vue';
  import shareDialog from './component/shareDialog.vue';

  export default {
    name: 'share',

    components: {
      SearchForm,
      pageOperation,
      pageTable,
      newDialog,
      shareDialog,
    },

    data() {
      return {
        newDialogshow: false,
        shareDialogShow: false,
      };
    },

    mounted() {},

    methods: {
      handleTable() {},
      handleTableClick(action, row) {
        switch (action) {
          case 'create':
            this.dialogRow = null;
            this.newDialogshow = true;
            break;
          case 'edit':
            this.dialogRow = { ...row, isEdit: true };
            this.newDialogshow = true;
            break;
          case 'detail':
            this.dialogRow = { ...row, detail: true, isEdit: true };
            this.newDialogshow = true;
            break;
          case 'delete':
            this.deleteData({ id: row.id });
            break;
          case 'share':
            this.shareRow = { ...row };
            this.shareDialogShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped></style>
