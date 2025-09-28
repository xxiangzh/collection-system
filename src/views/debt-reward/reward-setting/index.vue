<template>
  <div>
    <search-form />
    <div class="table-content">
      <page-operation @action="handleEvent" />
      <page-table @action="handleEvent" />
    </div>
    <DialogLog v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData" />
    <DialogProject v-if="dialogProjectData.show" v-model="dialogProjectData.show" :dialogData="dialogProjectData" />
    <DialogForm v-if="dialogFormData.show" v-model="dialogFormData.show" :dialogData="dialogFormData" />
    <DialogRewardObject
      v-if="dialogRewardObjectData.show"
      v-model="dialogRewardObjectData.show"
      :dialogData="dialogRewardObjectData"
    />
    <DialogEnable v-if="dialogEnableData.show" v-model="dialogEnableData.show" :dialogData="dialogEnableData" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchForm from './component/SearchForm.vue';
  import pageOperation from './component/Operation.vue';
  import pageTable from './component/Table.vue';
  import DialogLog from './component/DialogLog.vue';
  import DialogProject from './component/DialogProject.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogRewardObject from './component/DialogRewardObject.vue';
  import DialogEnable from './component/DialogEnable.vue';

  export default {
    components: {
      SearchForm,
      pageOperation,
      pageTable,
      DialogLog,
      DialogProject,
      DialogForm,
      DialogRewardObject,
      DialogEnable,
    },
    data() {
      const dialogOBJ = {};
      ['dialogLogData', 'dialogProjectData', 'dialogFormData', 'dialogRewardObjectData', 'dialogEnableData'].forEach((item) => {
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
      ...mapActions('isEnable', ['enableData']),
      ...mapActions('deletes', ['deleteData']),

      async handleEvent(type, value) {
        switch (type) {
          case 'create':
          case 'update':
          case 'view':
            this.dialogFormData = {
              ...this.dialogFormData,
              type,
              show: true,
              title: type === 'create' ? '新建' : type === 'update' ? '修改' : '详情',
              data: value,
            };
            break;
          case 'log':
            this.dialogLogData = {
              ...this.dialogLogData,
              show: true,
              title: '日志',
              data: value,
            };
            break;
          case 'allocation':
          case 'detail':
            this.dialogProjectData = {
              ...this.dialogProjectData,
              type,
              show: true,
              title: '分配项目',
              data: value,
            };
            break;
          case 'rewardObject':
            this.dialogRewardObjectData = {
              ...this.dialogRewardObjectData,
              show: true,
              title: '奖励对象',
              data: value,
            };
            break;
          case 'enable':
            this.enableData({
              params: { ...value },
            });
            // this.dialogEnableData = {
            //   ...this.dialogEnableData,
            //   type: value.isEnabled ? 'disable' : 'enable',
            //   show: true,
            //   title: value.isEnabled ? '禁用' : '启用',
            //   data: value,
            // };
            break;
          case 'delete':
            this.deleteData({ data: { id: value.id } });
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss">
  .reward-name {
    font-size: 16px;
    font-weight: bolder;
    color: $--color-text-primary;
    margin-bottom: 20px;
  }
</style>
