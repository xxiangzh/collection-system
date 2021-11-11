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
      // 页面操作
      handleClick(action) {
        switch (action) {
          case 'lock':
            this.$confirm(
              `<span>{{ detail.projectName }}</span
      >锁定抄表读数 <span>{{ detail.totalCount }}</span> 条，其中用量为0的仪表 <span>{{ detail.zeroCount }}</span> 条。请确认是否锁定！`,
              '抄表读数锁定',
              {
                confirmButtonText: '锁定',
                cancelButtonText: '取消',
                customClass: 'danger-msg',
                dangerouslyUseHTMLString: true,
              }
            )
              .then(async () => {})
              .catch((err) => {
                console.log(err);
              });
            // this.dialogTipShow = true;
            break;
          case 'unlock':
            this.$confirm(`确认要解锁仪表读数？<br />解锁之后可以修改，并重新锁定。`, '抄表读数锁定', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              customClass: 'danger-msg',
              dangerouslyUseHTMLString: true,
            })
              .then(async () => {})
              .catch((err) => {
                console.log(err);
              });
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
