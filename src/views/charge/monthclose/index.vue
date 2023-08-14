<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <dialog-log @action="handleEvent" v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData" />
    <DialogEnable
      @action="handleEvent"
      v-if="dialogEnableData.show"
      v-model="dialogEnableData.show"
      :dialogData="dialogEnableData"
    />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogLog from './component/DialogLog.vue';
  import DialogEnable from './component/DialogEnable.vue';
  import Api from './service/api';

  export default {
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogLog,
      DialogEnable,
    },
    data() {
      const dialogOBJ = {};
      ['dialogLogData', 'dialogEnableData'].forEach((item) => {
        dialogOBJ[item] = {
          show: false,
          title: '',
          data: {},
        };
      });
      return {
        ...dialogOBJ,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      /**
       * @logs 日志
       * @enable 月结
       * @disable 反月结
       */
      async handleEvent(type, value) {
        switch (type) {
          case 'logs':
            this.dialogLogData.data = value;
            this.dialogLogData.show = true;
            break;
          case 'settle':
          case 'resettle':
            this.$confirm(
              `确定${type === 'resettle' ? '反' : ''}月结${value.closeMonth}吗?`,
              `${type === 'resettle' ? '反' : ''}月结`,
              {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                customClass: 'danger-msg',
                center: true,
                roundButton: true,
                beforeClose: async (act, instance, done) => {
                  try {
                    if (act === 'confirm') {
                      instance.confirmButtonLoading = true;
                      await Api.baseApi(
                        {
                          id: value.id,
                          isManual: 1,
                        },
                        type === 'resettle' ? 'disable' : 'enable'
                      );
                      this.$message.success('操作成功');
                      this.getTableData();
                      done();
                    } else {
                      done();
                      instance.confirmButtonLoading = false;
                    }
                  } finally {
                    instance.confirmButtonLoading = false;
                  }
                },
              }
            );
            break;
          case 'enable':
          case 'disable':
            this.dialogEnableData = {
              ...this.dialogEnableData,
              type,
              show: true,
              title: type === 'enable' ? '启用月结' : '禁用月结',
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
