<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="455px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="130px"
      @handleClick="handleClick"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { ISENABLEDLIST } from '@/enums/commonEnum';
  import { RULES, FIELD_LIST } from '../constant/fields.jsx';
  import { chargeBusinessTypeList } from '../constant/enums.js';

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
          orList: ISENABLEDLIST,
          payingChannelList: [],
          chargeBusinessTypeList,
        },
        form: {
          payChannel: '',
          shareMoneyMethod: 'DIRECT',
          accountName: '',
          accountNo: '',
          userName: '',
          password: '',
          isEnabled: true,
          chargeBusinessTypesArr: [],
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: [],
          fieldList: FIELD_LIST,
        },
      };
    },
    computed: {
      dialogTitle() {
        return '收费设置';
      },
    },
    watch: {
      'form.payChannel': {
        handler(val) {
          const showMap = {
            accountNo: ['PAY_PING_PLUS_PLUS'],
            userName: ['PAY_PING_PLUS_PLUS', 'PAY_COMM_UNION'],
            password: ['PAY_PING_PLUS_PLUS', 'PAY_COMM_UNION'],
            merchantNo: ['PAY_SUIXINGFU', 'PAY_COMM_UNION'],
          };
          this.formData.fieldList.forEach((i) => {
            if (Object.prototype.hasOwnProperty.call(showMap, i.value)) {
              i.show = showMap[i.value].includes(val);
            }
          });
        },
      },
    },
    async created() {
      this.$findItem(this.formData.fieldList, 'payChannel').el.disabled = !!this.updateRow?.isEdit;
      const [payingChannelList, fundManageList] = await Promise.all([
        this.getSelectData({
          apiName: 'orgList',
          alias: { label: 'name', value: 'code' },
        }),
        useDictionary('MNYMTH'),
      ]);
      this.listTypeInfo = {
        ...this.listTypeInfo,
        payingChannelList,
        fundManageList,
      };
      this.form = {
        ...this.form,
        ...this.updateRow,
        chargeBusinessTypesArr: this.updateRow.chargeBusinessTypes?.split(',') ?? [],
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                // 修改
                if (this.updateRow?.isEdit) {
                  await this.handleUpdate({
                    params: {
                      ...this.form,
                      id: this.updateRow.id,
                      chargeBusinessTypes: this.form.chargeBusinessTypesArr?.join(','),
                    },
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.form,
                      chargeBusinessTypes: this.form.chargeBusinessTypesArr?.join(','),
                    },
                  });
                }
                this.handleClick('cancel');
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$nextTick(() => {
              this.$emit('input', false);
            });
            break;
          default:
            break;
        }
      },
    },
  };
</script>
