<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @behavior="handleClick" />
      <page-table @action="handleTable" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-tip v-if="dialogTipShow" v-model="dialogTipShow"></dialog-tip>
  </div>
</template>

<script>
  // import { mapActions } from 'vuex';
  import store from '@/store';
  import storeJS from './service/store';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogTip from './component/DialogTip.vue';
  import { unlock } from './service/interactors';

  export default {
    beforeRouteEnter(to, from, next) {
      store.registerModule(to.meta.namespace, storeJS);
      next();
    },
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
      };
    },
    created() {
      console.log(this.$store);
    },
    methods: {
      handleClick(action) {
        switch (action) {
          case 'lock':
            this.dialogTipShow = true;
            break;
          case 'unlock':
            break;
          default:
            break;
        }
      },
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleTable(action, row) {
        switch (action) {
          case 'edit':
            this.uData = { ...row, isEdit: true };
            this.dialogShow = true;
            break;
          case 'lock':
            unlock(row.id);
            break;
          case 'unlock':
            break;
          case 'log':
            this.uData = { ...row };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
