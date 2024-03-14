<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <dialog-create v-if="dialogCreateData.show" v-model="dialogCreateData.show" :dialogData="dialogCreateData" />
    <dialog-allot v-if="dialogAllotData.show" v-model="dialogAllotData.show" :id="dialogAllotData.id"></dialog-allot>
    <dialog-preview
      v-if="dialogPreviewData.show"
      v-model="dialogPreviewData.show"
      :htmlContent="dialogPreviewData.htmlContent"
    ></dialog-preview>
    <dialog-logo-manage v-if="dialogLogoManageShow" v-model="dialogLogoManageShow"></dialog-logo-manage>
  </div>
</template>

<script>
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogCreate from './component/DialogCreate.vue';
  import DialogAllot from './component/DialogAllot.vue';
  import DialogPreview from './component/DialogPreview.vue';
  import DialogLogoManage from './component/DialogLogoManage.vue';

  export default {
    name: 'chargeDetail',
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogCreate,
      DialogAllot,
      DialogPreview,
      DialogLogoManage,
    },
    data() {
      return {
        dialogCreateData: {
          show: false,
          data: {},
        },
        dialogAllotData: {
          show: false,
          data: {},
        },
        dialogPreviewData: {
          show: false,
          htmlContent: '',
        },
        detailVisible: false,
        dialogLogoManageShow: false,
      };
    },
    methods: {
      /**
       * @create 新建
       * @edit 修改
       */
      async handleEvent(type, value) {
        switch (type) {
          case 'create':
            this.dialogCreateData = {
              isEdit: false,
              show: true,
              data: {},
            };
            break;
          case 'edit':
            this.dialogCreateData = {
              isEdit: true,
              show: true,
              data: value,
            };
            break;
          case 'allot':
            this.dialogAllotData = {
              show: true,
              id: value?.id,
            };
            break;
          case 'preview':
            this.dialogPreviewData = {
              show: true,
              htmlContent: value?.contentHtml,
            };
            break;
          case 'logoManage':
            this.dialogLogoManageShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
