<template>
  <div>
    <search-form ref="search" :pageType="pageType" />
    <div class="table-content">
      <el-tabs type="card" v-model="pageType" class="tabs-card mb-15">
        <el-tab-pane name="0">
          <span slot="label">待锁定<span class="badge ml-5">1</span></span>
        </el-tab-pane>
        <el-tab-pane name="1">
          <span slot="label">已锁定<span class="badge ml-5">1</span></span>
        </el-tab-pane>
        <el-tab-pane name="2">
          <span slot="label">已生成应收<span class="badge ml-5">1</span></span>
        </el-tab-pane>
      </el-tabs>
      <page-operation @behavior="handleTable" :pageType="pageType" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-tip v-if="dialogTipShow" v-model="dialogTipShow" :type="type"></dialog-tip>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogTip from './component/DialogTip.vue';
  import { unlock } from './service/interactors';

  export default {
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      DialogTip,
      pageOperation,
    },
    data() {
      return {
        dialogShow: false,
        uData: null,
        dialogTipShow: false,
        type: '',
        pageType: '0',
      };
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleTable(action, row) {
        switch (action) {
          case 'lock':
          case 'receivable':
            this.type = action;
            this.dialogTipShow = true;
            break;
          case 'create':
            this.uData = null;
            this.dialogShow = true;
            break;
          case 'edit':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          case 'delete':
            unlock(row.id);
            break;
          case 'detail':
            this.uData = { ...row, detail: true };
            this.dialogShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
