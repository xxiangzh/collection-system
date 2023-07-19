<template>
  <div>
    <search-form-prefix />
    <div style="background-color: #fff; padding: 15px; border-top: 1px solid #eeeeee">
      <page-operation @action="handleEvent" />
    </div>
    <page-table @action="handleEvent" />
    <dialog-form @action="handleEvent" :dialogData="dialogFormData" />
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
      pageOperation,
      DialogForm,
    },
    data() {
      return {
        dialogFormData: {
          show: false,
          title: '',
          type: '',
          data: {},
        },
      };
    },
    methods: {
      ...mapActions('saves', ['saveData']),
      ...mapActions('updates', ['updateData']),
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('isEnable', ['enableData']),
      /**
       * @add 新建
       * @update 编辑
       * @save 保存
       * @del 删除
       * @enable 启用/禁用
       */
      async handleEvent(type, value, val) {
        switch (type) {
          case 'add':
            this.dialogFormData.type = type;
            this.dialogFormData.show = true;
            this.dialogFormData.title = '新建模板';
            break;
          case 'update':
            this.dialogFormData.type = type;
            this.dialogFormData.show = true;
            this.dialogFormData.data = value;
            this.dialogFormData.title = '编辑模板';
            break;
          case 'save':
            this.dialogFormData.type === 'add' && (await this.saveData({ params: value }));
            this.dialogFormData.type === 'update' && (await this.updateData({ params: value }));
            this.dialogFormData.show = false;
            break;
          case 'del':
            this.deleteData({ id: value.id });
            break;
          case 'enable':
            this.enableData({ params: { id: value.id, isEnabled: val } });
            break;
          default:
            break;
        }
      },
    },
  };
</script>
