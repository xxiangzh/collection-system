<template>
  <div>
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData" />
    <dialogProject v-if="dialogProjectShow" v-model="dialogProjectShow" :update-row="uData" />
    <DialogAssign v-if="DialogAssignShow" v-model="DialogAssignShow" :update-row="uData" />
  </div>
</template>

<script>
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogProject from './component/DialogProject.vue';
  import DialogAssign from './component/DialogAssign.vue';

  export default {
    components: {
      pageTable,
      DialogForm,
      DialogProject,
      pageOperation,
      DialogAssign,
    },
    data() {
      return {
        dialogShow: false,
        dialogProjectShow: false,
        DialogAssignShow: false,
        uData: null,
      };
    },
    methods: {
      async handleTable(action, row) {
        switch (action) {
          case 'create':
            this.uData = {};
            this.dialogShow = true;
            break;
          case 'edit':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          case 'allocation':
            this.uData = { ...row };
            this.dialogProjectShow = true;
            break;
          case 'assign':
            this.uData = { ...row };
            this.DialogAssignShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
