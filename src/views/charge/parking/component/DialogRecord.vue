<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
    top="30px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="120px"
      @handleClick="handleClick"
    />
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { RULES, FIELD_LIST, BTN_LIST } from '../constant/fields.jsx';
  import { PAY_CHANNEL } from '@/enums/commonEnum';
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
        listTypeInfo: {
          parkingTypeList: [],
          chargeChannelList: {},
          parkingList: {},
        },
        form: {
          projectName: useProject()?.projectName,
          projectId: useProject()?.projectId,
          plateNo: '',
          productId: '',
          customerName: '',
          customerMobile: '',
          remark: '',
          chargeChannel: '',
          chargeObjectId: '',
          chargeObjectType: 'PARK',
          amount: undefined,
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: BTN_LIST,
          fieldList: FIELD_LIST,
        },
      };
    },
    computed: {
      dialogTitle() {
        return '添加收款记录';
      },
    },
    async created() {
      this.listTypeInfo.chargeChannelList = {
        CASH_MONEY: PAY_CHANNEL.CASH_MONEY,
        TRANSFER: PAY_CHANNEL.TRANSFER,
        CASH_CHINA_BANK_POS: PAY_CHANNEL.CASH_CHINA_BANK_POS,
      };
      this.listTypeInfo.parkingTypeList = await this.getSelectData({
        apiName: 'parkProduct',
        params: {
          projectId: useProject()?.projectId,
        },
        alias: { label: 'name', value: 'id' },
      });
      this.listTypeInfo.parkingList = await this.getSelectData({
        apiName: 'parksList',
        params: {
          projectId: useProject()?.projectId,
        },
        alias: { label: 'name', value: 'id' },
      });
      console.log(this.listTypeInfo.parkingList);
    },
    methods: {
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('selects', ['getSelectData']),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await this.handleSave({
                  params: {
                    ...this.form,
                  },
                });
                this.$emit('input', false);
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
