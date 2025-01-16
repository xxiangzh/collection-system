<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="425px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="100px"
      @handleEvent="handleEvent"
      v-loading="loading"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" :disabled="loading">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import Api from '../service/api';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        loading: false,
        listTypeInfo: {
          subMerchantUIdList: [
            // { label: 'ZAC001', value: 'ZAC001' },
            // { label: 'FD0001', value: 'FD0001' }, // 看出参用
          ],
        },
        form: {
          accountTypeList: ['DEF00001'], // 写死
          subMerchantUId: '',
          balance: 0,
        },
        formData: {
          ref: null,
          rules: {
            amount: [
              {
                validator: (rule, value, callback) => {
                  if (!value || value === 0) {
                    callback(new Error('提现金额需大于0'));
                  } else if (this.Big(value).gt(this.form.balance)) {
                    callback(new Error('提现金额不能大于当前余额'));
                  } else {
                    callback();
                  }
                },
                trigger: 'blur',
              },
            ],
          },
          btnList: [],
          fieldList: [
            {
              label: '二级商户号',
              value: 'subMerchantUId',
              type: 'select',
              event: 'subMerchantUId',
              list: 'subMerchantUIdList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              required: true,
              el: {
                clearable: false,
              },
            },
            {
              label: '当前余额',
              value: 'balance',
              type: 'input',
              slot: 'append',
              slotName: '元',
              el: {
                disabled: true,
              },
            },
            {
              label: '提现金额',
              value: 'amount',
              type: 'inputNumber',
              required: true,
              slot: 'append',
              slotName: '元',
              el: {
                placeholder: '请输入提现金额',
                precision: 2,
                controls: false,
                clearable: true,
                min: 0,
              },
            },
          ],
        },
      };
    },
    computed: {
      dialogTitle() {
        return '二级商户提现';
      },
    },
    watch: {},
    async created() {
      const { projectId } = useProject();
      const { data } = await Api.baseApi({ projectId }, 'personInfoList');
      this.listTypeInfo = {
        ...this.listTypeInfo,
        subMerchantUIdList: data.map((item) => ({ ...item, label: `${item.no} ${item.name}`, value: item.no })),
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      async getBalance() {
        this.loading = true;
        try {
          const { accountTypeList, subMerchantUId } = this.form;
          const { data } = await Api.omsApi({ accountTypeList, subMerchantUId }, 'balance');
          const balance = data?.responseBody?.accountBalanceList?.[0]?.balance ?? 0;
          this.form.balance = this.Big(balance).div(100).toNumber();
        } catch (error) {
          this.form.balance = 0;
        }
        this.loading = false;
      },
      handleEvent(ev) {
        switch (ev) {
          case 'subMerchantUId':
            this.getBalance();
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.loading = true;
                try {
                  const { amount, subMerchantUId } = this.form;
                  const { name, pan } = this.listTypeInfo.subMerchantUIdList.find((item) => item.value === subMerchantUId) ?? {};
                  const { projectId, projectName } = useProject();
                  await Api.omsApi(
                    { amount, withdrawalPayee: subMerchantUId, name, pan, projectId, projectName },
                    'merchantWithdraw'
                  );
                  this.$message.success('操作成功');
                  this.getTableData();
                  this.handleClick('cancel');
                } catch (error) {
                  console.log(error);
                }
                this.loading = false;
              }
            });
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
