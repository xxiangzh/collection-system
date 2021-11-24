<template>
  <div>
    <search-form :status="meterState" ref="search" />
    <div class="table-content">
      <el-tabs type="card" v-model="meterState" class="tabs-card mb-15">
        <el-tab-pane :name="i.value" v-for="i in meterStatusData" :key="i.value">
          <span slot="label"
            >{{ i.label }}<span class="badge ml-5">{{ i.num }}</span></span
          >
        </el-tab-pane>
      </el-tabs>
      <page-table @action="handleTable" @behavior="handleClick" :status="meterState" />
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-tip v-if="dialogTipShow" v-model="dialogTipShow"></dialog-tip>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogTip from './component/DialogTip.vue';
  import { unlock } from './service/interactors';

  export default {
    // beforeRouteEnter(to, from, next) {
    //   store.registerModule(to.meta.namespace, storeJS);
    //   next();
    // },
    components: {
      pageTable,
      SearchForm,
      DialogForm,
      DialogTip,
    },
    data() {
      return {
        dialogShow: false,
        uData: null,
        dialogTipShow: false,
        meterState: '0',
        meterStatusData: [
          {
            label: '待锁定',
            value: '0',
            num: 100,
          },
          {
            label: '已锁定',
            value: '1',
            num: 100,
          },
          {
            label: '已生成应收',
            value: '2',
            num: 100,
          },
        ],
      };
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      // 页面操作
      handleClick(action, file) {
        const data = this.$refs.search.getFormData();
        if (!data.projectId) return this.$message.error('请选择物业项目');
        if (!data.productId) return this.$message.error('请选择收费项');
        if (!data.receivableMonth) return this.$message.error('请选择应收月份');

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
          case 'import':
            this.upload({ ...data, file });
            break;
          case 'exportTemplate':
            this.exportTemplate(data);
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
