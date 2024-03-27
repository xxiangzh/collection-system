<template>
  <div>
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      :initProjectId="true"
      :showCity="false"
    />
    <div style="background-color: #fff; padding: 15px; border-top: 1px solid #eeeeee">
      <page-operation @action="handleEvent" />
    </div>
    <page-table @action="handleEvent" />
    <dialog-form @action="handleEvent" :dialogData="dialogFormData" />
    <no-edit-table v-if="dialogHistoryData.show" v-model="dialogHistoryData.show" :dialogData="dialogHistoryData"></no-edit-table>
    <dialog-history-detail
      v-if="dialogHistoryDetailData.show"
      v-model="dialogHistoryDetailData.show"
      :updateRow="dialogHistoryDetailData.data"
    ></dialog-history-detail>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import DialogForm from './component/DialogForm.vue';
  import { OR } from '@/enums/commonEnum';
  import DialogHistoryDetail from './component/DialogHistoryDetail.vue';

  export default {
    components: {
      pageTable,
      pageOperation,
      DialogForm,
      DialogHistoryDetail,
    },
    data() {
      return {
        dialogFormData: {
          show: false,
          title: '',
          type: '',
          data: {},
        },
        dialogHistoryData: {
          show: false,
          data: {},
        },
        dialogHistoryDetailData: {
          show: false,
          data: {},
        },
        listTypeInfo: {
          isEnabledList: OR,
        },
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '启用状态',
              value: 'isEnabled',
              type: 'select',
              list: 'isEnabledList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
          ],
        },
      };
    },
    methods: {
      ...mapActions('saves', ['saveData']),
      ...mapActions('updates', ['updateData']),
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('isEnable', ['enableData']),
      /**
       * @add 新建
       * @update 编辑
       * @save 保存
       * @del 删除
       * @enable 启用/禁用
       */
      async handleEvent(type, value, val) {
        switch (type) {
          case 'add':
            this.dialogFormData.type = type;
            this.dialogFormData.show = true;
            this.dialogFormData.title = '新建模板';
            break;
          case 'update':
            this.dialogFormData.type = type;
            this.dialogFormData.show = true;
            this.dialogFormData.data = value;
            this.dialogFormData.title = '编辑模板';
            break;
          case 'save':
            this.dialogFormData.type === 'add' && (await this.saveData({ params: value }));
            this.dialogFormData.type === 'update' && (await this.updateData({ params: value }));
            this.dialogFormData.show = false;
            break;
          case 'del':
            this.deleteData({ id: value.id });
            break;
          case 'enable':
            this.enableData({ params: { id: value.id, isEnabled: val } });
            break;
          case 'history':
            this.dialogHistoryData = {
              show: true,
              title: '历史记录',
              params: {
                ...value,
              },
              showPagination: false,
              typeName: 'monthclose-history-version',
              columns: [
                {
                  label: '版本号',
                  prop: 'templateVersion',
                  minWidth: 150,
                  showOverflowTooltip: true,
                  render: (h, { row }) => {
                    return (
                      <el-button
                        type="text"
                        onClick={() => {
                          this.handleEvent('historyDetail', row);
                        }}
                      >
                        {row.templateVersion}
                      </el-button>
                    );
                  },
                },
                {
                  label: '日期',
                  prop: 'createTime',
                  minWidth: 150,
                  showOverflowTooltip: true,
                },
                {
                  label: '修改用户',
                  prop: 'createBy',
                  minWidth: 150,
                  showOverflowTooltip: true,
                },
              ],
            };
            break;
          case 'historyDetail':
            this.dialogHistoryDetailData = {
              show: true,
              data: { ...value },
            };
            break;
          default:
            break;
        }
      },
    },
  };
</script>
