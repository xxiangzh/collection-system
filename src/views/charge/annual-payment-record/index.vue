<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <DialogCreate v-if="dialogCreateData.show" v-model="dialogCreateData.show" :dialogData="dialogCreateData" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import Api from './service/api';
  import DialogCreate from './component/DialogCreate.vue';

  export default {
    components: {
      SearchForm,
      pageTable,
      pageOperation,
      DialogCreate,
    },
    data() {
      return {
        dialogCreateData: {
          show: false,
          data: {},
        },
      };
    },

    methods: {
      ...mapActions('table', ['getTableData']),

      /**
       * @productNamesDetail 收费项明细
       * @print 打印
       *
       */
      async handleEvent(type, value) {
        switch (type) {
          case 'change':
            this.$confirm('请确认礼品奖励已发放业主，确认后领取状态将不支持修改，是否确认提交？', '提示', {
              dangerouslyUseHTMLString: true,
              confirmButtonText: '确认',
              cancelButtonText: '取消',
              customClass: 'danger-msg small-btn',
            }).then(async () => {
              await Api.baseApi({ id: value.id }, 'change');
              this.$message.success('操作成功');
              this.getTableData();
            });
            break;
          case 'new':
            this.dialogCreateData = {
              show: true,
              data: {},
              title: '活动缴费',
              width: '545px',
            };
            break;
          default:
            console.log(value);
            break;
        }
      },
    },
  };
</script>
