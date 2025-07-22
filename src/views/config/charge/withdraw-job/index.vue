<template>
  <div>
    <!-- <search-form-prefix /> -->
    <div class="table-content">
      <page-operation @behavior="handleAction" />
      <page-table @action="handleAction" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogForm from './component/DialogForm.vue';

  export default {
    components: {
      pageTable,
      DialogForm,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        uData: null,
      };
    },
    methods: {
      ...mapActions('isEnable', ['enableData']),
      /**
       * @create 新增
       * @edit 修改
       */
      handleAction(action, row) {
        switch (action) {
          case 'edit':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          case 'create':
            this.uData = null;
            this.dialogShow = true;
            break;
          case 'enable':
            this.enableData({
              params: {
                ...row,
                stateFlag: row.stateFlag === 0 ? row.id : 0,
              },
              message: row.stateFlag === 0 ? '禁用成功' : '启用成功',
            });
            break;
          default:
            break;
        }
      },
    },
  };
</script>
