<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible.sync="dialogVisible"
    width="415px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="95px"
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
        return this.form.isEdit ? '修改' : '新建';
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      this.getSelectData({
        apiName: 'bankList',
        params: { collectionOrg: this.form?.collectionOrg, projectId: this.form?.projectId },
        alias: { label: 'name', value: 'code' },
      }).then((data) => {
        this.listTypeInfo.bankList = data;
      });
      if (this.form.isEdit) {
        this.formData.fieldList = FIELD_LIST;
        this.form.products = this.form.products?.map((item) => item.productId);
        this.form.spaceId = `${this.form.chargeObjectId}${this.form.chargeObjectType}`;
        await this.getSpaceList();
        // await this.getSpaceList(this.form.chargeObjectName);
        await this.getCollectionProductList(this.form);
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
      // 线下银行不需要code
      this.$findItem(this.formData.fieldList, 'bankCode').show = this.updateRow.collectionOrg !== 'OFFLINE_BANK';
      this.$findItem(this.formData.fieldList, 'bankName').show = this.updateRow.collectionOrg === 'OFFLINE_BANK';
      // 线下银行签约协议号和身份证号为非必填
      this.$findItem(this.formData.fieldList, 'signCode').required = this.updateRow.collectionOrg !== 'OFFLINE_BANK';
      this.$findItem(this.formData.fieldList, 'certNo').required = this.updateRow.collectionOrg !== 'OFFLINE_BANK';
      // 修改时，禁用表单一些栏目
      const disabledArr = ['spaceId', 'customerName'];
      for (const item of this.formData.fieldList) {
        if (disabledArr.includes(item.value)) {
          item.el = {
            ...item.el,
            disabled: this.form.isEdit,
          };
        }
      }
      this.formData.fieldList.find((i) => i.value === 'spaceId').el['remote-method'] = (name) => this.getSpaceList(name);
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('updates', ['updateData']),
      ...mapActions('saves', ['saveData']),
      async handleEvent(evName, value) {
        switch (evName) {
          case 'spaceId':
            this.form.customerName = '';
            this.form.certNo = '';
            this.listTypeInfo.customerNameList = this.listTypeInfo.spaceList[value].customers;
            const { projectId, sourceId, type, fullName } = this.listTypeInfo.spaceList[value];
            this.form.chargeObjects = [
              {
                projectId,
                chargeObjectId: sourceId,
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
            await this.getCollectionProductList(this.form.chargeObjects[0]);
            this.form.products = Object.values(this.listTypeInfo.collectionProductList).map((i) => i.productId);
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
            const products = this.form.products.map((item) => ({
              productId: item,
              productName: this.listTypeInfo.collectionProductList.find((i) => i.productId === item).productName,
            }));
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
        const _item = this.formData.fieldList.find((i) => i.value === 'spaceId');
        _item.el.loading = true;
        this.listTypeInfo.spaceList = await this.getSelectData({
          apiName: 'spaceList',
          params: { projectId: this.form.projectId, isOnlyHouse: true, name },
          isCancel: true,
          keepRest: true,
          alias: { label: 'fullName', value: ['sourceId', 'type'] },
        });
        _item.el.loading = false;
      },
      async getCollectionProductList(item) {
        const { projectId, chargeObjectId, chargeObjectType, customerId, customerType } = item;
        const { data: collectionProductList } = await Api.baseApi(
          {
            chargeObjectId,
            chargeObjectType,
            projectId,
            customerId,
            customerType,
          },
          'collectionProductList'
        );
        this.listTypeInfo.collectionProductList = [
          ...collectionProductList,
          ...(this.updateRow.products?.filter((it) => !collectionProductList.find((i) => i.productId === it.productId)) ?? []),
        ];
      },
    },
  };
</script>
