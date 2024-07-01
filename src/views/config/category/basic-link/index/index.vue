<template>
  <div>
    <search-form ref="search" />
    <div class="table-content">
      <page-operation @behavior="handleTable" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import { isRelationProductTable } from './service/interactors';
  import { useProject, useProjectList } from '@/hooks/event/useProject';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        uData: null,
      };
    },
    async mounted() {
      if (Object.values(this.$route.params).length > 0) {
        this.$refs.search.$refs.search.formData.data.projectId = this.$route.params.projectId;
        this.$refs.search.$refs.search.formData.data.productId = this.$route.params.productId;
        this.$refs.search.$refs.search.formData.data.chargeObjectNo = this.$route.params.chargeObjectNo;
      } else {
        await useProjectList();
        this.$refs.search.$refs.search.formData.data.projectId = useProject().projectId;
      }
      this.$refs.search.$refs.search.handleClick('search');
    },
    methods: {
      ...mapActions('isEnable', ['enableData']),
      ...mapActions('upload', ['exportFile']),
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      async handleTable(action, row) {
        const params = this.$refs.search.getFormData();
        switch (action) {
          case 'export':
            this.exportFile(params);
            break;
          case 'edit':
            this.uData = { ...row, isEdit: true, action };
            this.dialogShow = true;
            break;
          case 'delete':
            this.enableData({
              params: { id: row.id },
            });
            break;
          case 'detail':
            this.uData = { ...row, action };
            this.dialogShow = true;
            break;
          case 'editStartTime':
            const detailData = await isRelationProductTable(row);
            const arr = detailData.filter(
              (i) =>
                !i.isEnergy &&
                i.effectStartDate &&
                new Date(i.effectStartDate).getFullYear() === new Date().getFullYear() &&
                new Date(i.effectStartDate).getMonth() === new Date().getMonth()
            );
            if (arr.length === 0) {
              this.$message.warning('请先在“关联”菜单进行收费项起止时间设置');
              return;
            }
            this.uData = { ...row, action };
            this.dialogShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
