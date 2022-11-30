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
      label-width="120px"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
    >
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { OR } from '@/enums/commonEnum';
  import { RULES, FIELD_LIST } from '../constant/fields.jsx';
  import Api from '../service/api';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
      selectList: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          orList: OR,
          bankList: [],
          spaceList: {},
          collectionProductList: [],
          customerNameList: [],
        },
        form: {
          projectName: '',
          chargeObjectName: '',
          productNames: '',
          customerName: '',
          certNo: '',
          collectionOrgText: '',
          bankCode: '',
          bankAccountName: '',
          bankAccount: '',
          products: [],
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
        return this.form.isEdit ? '修改' : '新增';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
        protocolNo: this.updateRow.signCode,
      };
      this.listTypeInfo = {
        ...this.listTypeInfo,
        ...this.selectList,
      };
      if (this.form.isEdit) {
        this.formData.fieldList = FIELD_LIST;
        this.form.products = this.form.products?.map((item) => item.productId);
        await this.getSpaceList();
        // await this.getSpaceList(this.form.chargeObjectName);
        await this.getCollectionProductList(this.form.chargeObjectId);
      } else {
        this.formData.fieldList = [
          ...FIELD_LIST,
          {
            label: '手机号',
            value: 'mobile',
            type: 'input',
            required: true,
          },
        ];
        this.getSpaceList();
      }
      // 修改时，禁用表单一些栏目
      const disabledArr = ['chargeObjectId', 'customerName'];
      for (const item of this.formData.fieldList) {
        if (disabledArr.includes(item.value)) {
          item.el = {
            ...item.el,
            disabled: this.form.isEdit,
          };
        }
      }
      this.formData.fieldList.find((i) => i.value === 'chargeObjectId').el['remote-method'] = (name) => this.getSpaceList(name);
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('updates', ['updateData']),
      ...mapActions('saves', ['saveData']),
      async handleEvent(evName, value) {
        switch (evName) {
          case 'chargeObjectId':
            this.form.customerName = '';
            this.form.certNo = '';
            this.listTypeInfo.customerNameList = this.listTypeInfo.spaceList[value].customers;
            const { projectId, type, fullName } = this.listTypeInfo.spaceList[value];
            await this.getCollectionProductList(value);
            this.form.products = Object.values(this.listTypeInfo.collectionProductList).map((i) => i.productId);
            this.form.chargeObjects = [
              {
                projectId,
                chargeObjectId: value,
                chargeObjectType: type,
                chargeObjectName: fullName,
              },
            ];
            break;
          case 'customerName':
            const {
              certNo,
              id: customerId,
              type: customerType,
            } = this.listTypeInfo.customerNameList.find((i) => i.name === value);
            this.form.certNo = certNo;
            this.form.chargeObjects = [
              {
                ...this.form.chargeObjects[0],
                customerId,
                customerType,
              },
            ];
            break;
          case 'bankCode':
            this.form.bankName = this.listTypeInfo.bankList[value].label;
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            const products = this.form.products.map((item) => {
              return {
                productId: item,
                productName: this.listTypeInfo.collectionProductList.find((i) => i.id === item).productName,
              };
            });
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                // 修改
                if (this.updateRow?.isEdit) {
                  await this.updateData({
                    params: {
                      ...this.form,
                      id: this.updateRow.id,
                      products,
                    },
                  });
                } else {
                  const {
                    data: { requestSerialNo },
                  } = await Api.baseApi({}, 'getVerifyCode');
                  this.form.chargeObjects[0].customerName = this.form.customerName;
                  await this.saveData({
                    params: {
                      ...this.form,
                      requestSerialNo,
                      // 证件类型默认0，账户类型默认00，验证码随便传
                      certType: '0',
                      bankAccountType: '00',
                      isNeedVerify: false,
                      verifyCode: '123456',
                      products,
                    },
                  });
                }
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
      // 计费对象输入搜索
      async getSpaceList(name) {
        const _item = this.formData.fieldList.find((i) => i.value === 'chargeObjectId');
        _item.el.loading = true;
        this.listTypeInfo.spaceList = await this.getSelectData({
          apiName: 'spaceList',
          params: { projectId: this.form.projectId, isOnlyHouse: true, name },
          isCancel: true,
          keepRest: true,
          alias: { label: 'fullName', value: 'sourceId' },
        });
        _item.el.loading = false;
      },
      async getCollectionProductList(value) {
        const { projectId, type } = this.listTypeInfo.spaceList[value];
        const { data: collectionProductList } = await Api.baseApi(
          {
            chargeObjectId: value,
            chargeObjectType: type,
            projectId,
          },
          'collectionProductList'
        );
        this.listTypeInfo.collectionProductList = collectionProductList;
      },
    },
  };
</script>
