<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <dialog-log @action="handleEvent" :dialogData="dialogLogData" />
    <dialog-form @action="handleEvent" :dialogData="dialogFormData" />
  </div>
</template>

<script>
  import { mapState } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogLog from './component/DialogLog.vue';
  import DialogForm from './component/DialogForm.vue';
  import { handleSave } from './service/interactors';
  import { FIELD_LIST, FIELD_LIST_ENABLE, FIELD_LIST_DISABLE } from './constant/fields';

  export default {
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogLog,
      DialogForm,
    },
    data() {
      return {
        dialogFormData: {
          show: false,
          title: '',
          type: '',
          data: {},
          fieldList: [],
        },
        dialogLogData: {
          show: false,
          data: {},
        },
      };
    },
    computed: {
      ...mapState('user', ['userData']),
    },
    methods: {
      /**
       * @add 新建
       * @logs 日志
       * @enable 月结
       * @disable 反月结
       * @save 保存
       */
      async handleEvent(type, value) {
        switch (type) {
          case 'logs':
            this.dialogLogData.data = value;
            this.dialogLogData.show = true;
            break;
          case 'add':
            this.dialogFormData = {
              ...this.dialogFormData,
              type,
              show: true,
              title: '新建月结',
              data: {},
              fieldList: FIELD_LIST,
            };
            break;
          case 'enable':
            this.dialogFormData = {
              ...this.dialogFormData,
              type,
              show: true,
              title: '生成月结',
              data: value,
              fieldList: FIELD_LIST_ENABLE,
            };
            break;
          case 'disable':
            this.dialogFormData = {
              ...this.dialogFormData,
              type,
              show: true,
              title: '反月结',
              data: value,
              fieldList: FIELD_LIST_DISABLE,
            };
            break;
          case 'save':
            const { id, openType, isEnabled, periodStartTime, periodEndTime, closeMonth, projectId } = value;
            await handleSave(
              isEnabled
                ? { id, openType }
                : { id, periodStartTime, periodEndTime, closeMonth, projectId, tenantId: this.userData.tenantId },
              this.dialogFormData.type
            );
            this.dialogFormData.show = false;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
