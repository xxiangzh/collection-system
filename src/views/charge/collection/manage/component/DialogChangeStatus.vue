<template>
  <el-dialog
    @close="handleClick('cancel')"
    title="托收状态处理"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible="true"
    width="420px"
    append-to-body
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="100px"
    >
      <template slot="form-tips">
        <div class="tips"> 风险提示：请确认托收机构以上处理中状态已托收失败，若存在错误可能造成重复扣款！ </div>
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick :loading="saveLoading"> 确认 </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import Api from '../service/api';

  export default {
    props: ['dialogData'],
    data() {
      return {
        saveLoading: false,
        listTypeInfo: {
          collectionStatusList: [],
          collectionOrgList: [],
          payChannelList: [],
        },
        formData: {
          ref: null,
          data: {
            payChannel: 'COL_FINANCE_UNION',
            collectionStatusText: '托收中',
            afterCollectionStatusText: '托收失败',
          },
          rules: [],
          fieldList: [
            {
              label: '物业项目',
              value: 'projectName',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '托收机构',
              value: 'payChannel',
              type: 'select',
              list: 'payChannelList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                disabled: true,
              },
            },
            {
              label: '当前状态',
              value: 'collectionStatusText',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            {
              label: '报盘日期',
              value: 'submitTime',
              type: 'date',
              required: true,
              el: {
                clearable: true,
                type: 'date',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': '00:00:00',
              },
            },
            {
              label: '修改后状态',
              value: 'afterCollectionStatusText',
              type: 'input',
              el: {
                disabled: true,
              },
            },
            // {
            //   label: '托收状态',
            //   value: 'collectionStatus',
            //   type: 'select',
            //   list: 'collectionStatusList',
            //   defaultProps: {
            //     label: 'label',
            //     value: 'value',
            //   },
            //   el: {
            //     clearable: true,
            //     filterable: true,
            //     disabled: true,
            //   },
            // },
            {
              label: '失败原因',
              value: 'errorMessage',
              type: 'input',
              required: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '',
              value: 'tips',
              type: 'slot',
            },
          ],
        },
      };
    },
    async created() {
      this.formData.data = { ...this.formData.data, ...this.dialogData.data };
      const [collectionStatusList, collectionOrgList] = await Promise.all([useDictionary('CLLTST'), useDictionary('COLORG')]);
      // 支付机构 = COL_ + 托收机构
      const payChannelList = Object.keys(collectionOrgList).reduce((res, key) => {
        res[`COL_${key}`] = {
          ...collectionOrgList[key],
          value: `COL_${key}`,
        };
        return res;
      }, {});
      this.listTypeInfo = {
        ...this.listTypeInfo,
        collectionStatusList,
        collectionOrgList,
        payChannelList,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),

      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              const valid = await this.formData.ref.validate();
              if (valid) {
                this.saveLoading = true;
                const { projectId, payChannel, submitTime, errorMessage } = this.formData.data;
                const params = {
                  projectId,
                  payChannel,
                  submitTime,
                  errorMessage,
                };
                const { data: count } = await Api.omsApi(params, 'updatePayRequestFailCount');
                if (!(count > 0)) {
                  this.$message.warning('没有符合条件的数据');
                  throw new Error();
                }
                await this.$confirm(
                  `提交后会有 <span class="primary-color">${count}</span> 条单据从 <span class="primary-color">托收中</span> 状态变为 <span class="primary-color">托收失败</span> ，是否确认提交？`,
                  '提示',
                  {
                    dangerouslyUseHTMLString: true,
                    confirmButtonText: '提交',
                    cancelButtonText: '返回',
                    customClass: 'danger-msg small-btn',
                    type: 'warning',
                  }
                );
                await Api.omsApi(params, 'updatePayRequestFail');
                setTimeout(() => {
                  this.getTableData();
                  this.$message.success('操作成功');
                  this.handleClick('cancel');
                }, 500);
              }
            } catch (error) {
              this.saveLoading = false;
              console.log(error);
            }
            break;
          case 'cancel':
            this.saveLoading = false;
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  .tips {
    background: #fef6f4;
    border-radius: 2px;
    font-size: 12px;
    color: #f55021;
    line-height: 17px;
    padding: 10px;
  }
</style>
