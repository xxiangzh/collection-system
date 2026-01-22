<template>
  <div>
    <search-form ref="searchRef" />
    <div class="table-content">
      <page-operation @action="handleAction" />
      <page-table @action="handleAction" />
    </div>
    <dialog-add v-if="dialogAddShow" v-model="dialogAddShow" :update-row="uData"></dialog-add>
    <dialog-update-detail
      v-if="dialogUpdateDetailShow"
      v-model="dialogUpdateDetailShow"
      :update-row="uData"
    ></dialog-update-detail>
    <dialog-confirm v-if="dialogConfirmShow" v-model="dialogConfirmShow" :update-row="uData"></dialog-confirm>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogAdd from './component/DialogAdd.vue';
  import DialogUpdateDetail from './component/DialogUpdateDetail.vue';
  import DialogConfirm from './component/DialogConfirm.vue';

  export default {
    components: {
      pageTable,
      SearchForm,
      pageOperation,
      DialogAdd,
      DialogUpdateDetail,
      DialogConfirm,
    },
    data() {
      return {
        dialogAddShow: false,
        dialogUpdateDetailShow: false,
        dialogConfirmShow: false,
        uData: null,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async handleAction(action, row) {
        switch (action) {
          case 'create':
            {
              const projectId = this.$refs.searchRef.formData.data.projectIdList;
              this.uData = { projectId: projectId?.length === 1 ? projectId[0] : '', isCreate: true };
              this.dialogAddShow = true;
            }
            break;
          case 'update':
            this.uData = { id: row.id, isEdit: true };
            this.dialogUpdateDetailShow = true;
            break;
          case 'detail':
            this.uData = { id: row.id, isDetail: true };
            this.dialogUpdateDetailShow = true;
            break;
          case 'confirm':
            this.uData = { ...row };
            this.dialogConfirmShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss"></style>
