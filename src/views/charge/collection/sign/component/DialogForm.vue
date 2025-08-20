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
  import { useDictionary } from '@/hooks/data/useDictsData.js';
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
          collectionOrgList: [],
          idTypeList: {},
        },
        form: {
          projectName: '',
          chargeObjectName: '',
          productNames: '',
          customerName: '',
          certNo: '',
          certType: '',
          collectionOrg: '',
          collectionOrgText: '',
          bankCode: '',
          bankName: '',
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

      if (this.form.isEdit) {
        this.handleEvent('collectionOrg', this.form.collectionOrg, true);
        this.formData.fieldList = FIELD_LIST;
        this.form.products = this.form.products?.map((item) => item.productId);
        this.form.spaceId = `${this.form.chargeObjectId}${this.form.chargeObjectType}`;
        await this.getSpaceList();
        // await this.getSpaceList(this.form.chargeObjectName);
        await this.getCollectionProductList(this.form);
        this.handleEvent('spaceId', this.form.spaceId, true);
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
        const index = this.formData.fieldList.findIndex((item) => item.value === 'collectionOrgText');
        this.formData.fieldList.splice(index, 1, {
          label: '托收机构',
          value: 'collectionOrg',
          type: 'select',
          event: 'collectionOrg',
          list: 'collectionOrgList',
          required: true,
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            clearable: false,
          },
        });
        this.getCollectionConfigDetail();
      }

      // 修改时，禁用表单一些栏目
      const disabledArr = ['spaceId' /* , 'customerName' */, 'certType', 'certNo'];
      for (const item of this.formData.fieldList) {
        if (disabledArr.includes(item.value)) {
          item.el = {
            ...item.el,
            disabled: this.form.isEdit,
          };
        }
      }
      this.formData.fieldList.find((i) => i.value === 'spaceId').el['remote-method'] = (name) => this.getSpaceList(name);

      const [idTypeList, certTypeList] = await Promise.all([useDictionary('IDCTTP'), useDictionary('BACTTP')]);
      // 获取证件类型
      this.listTypeInfo.idTypeList = this.form.isEdit ? { ...idTypeList, ...certTypeList } : idTypeList;
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('updates', ['updateData']),
      ...mapActions('saves', ['saveData']),
      ...mapActions('table', ['getTableData']),
      async handleEvent(evName, value, fromInit) {
        switch (evName) {
          case 'spaceId':
            if (!fromInit) {
              this.form.customerName = '';
              this.form.certType = '';
              this.form.certNo = '';
            }
            this.listTypeInfo.customerNameList = this.listTypeInfo.spaceList[value].customers;
            const { projectId, sourceId, type, fullName } = this.listTypeInfo.spaceList[value];
            this.form.chargeObjectId = sourceId;
            this.form.chargeObjectType = type;
            this.form.chargeObjectName = fullName;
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
              certTypeText,
              certNo,
              id: customerId,
              type: customerType,
              mobile: customerMobile,
            } = this.listTypeInfo.customerNameList.find((i) => i.name === value);
            this.form.certType =
              certTypeText && Object.values(this.listTypeInfo.idTypeList).find((i) => i.label === certTypeText)?.value;
            this.form.certNo = certNo;
            this.form.customerId = customerId;
            this.form.customerType = customerType;
            this.form.chargeObjects = [
              {
                ...this.form.chargeObjects[0],
                customerId,
                customerType,
                customerMobile,
              },
            ];
            await this.getCollectionProductList(this.form.chargeObjects[0]);
            this.form.products = Object.values(this.listTypeInfo.collectionProductList).map((i) => i.productId);
            break;
          case 'collectionOrg':
            this.getSelectData({
              apiName: 'bankList',
              params: { collectionOrg: this.form?.collectionOrg, projectId: this.form?.projectId },
              alias: { label: 'name', value: 'code' },
            }).then((data) => {
              const { collectionOrg, bankCode, bankName } = this.form;
              if (fromInit === true && bankCode != null && collectionOrg !== 'OFFLINE_BANK') {
                if (!data[bankCode]) {
                  data[bankCode] = {
                    label: bankName,
                    value: bankCode,
                  };
                }
              }
              console.log(data);
              this.listTypeInfo.bankList = data;
            });
            // 线下银行不需要code
            this.$findItem(this.formData.fieldList, 'bankCode').show = this.form.collectionOrg !== 'OFFLINE_BANK';
            this.$findItem(this.formData.fieldList, 'bankName').show = this.form.collectionOrg === 'OFFLINE_BANK';
            // 线下银行签约协议号和身份证号为非必填
            this.$findItem(this.formData.fieldList, 'signCode').required = this.form.collectionOrg !== 'OFFLINE_BANK';
            this.$findItem(this.formData.fieldList, 'certType').required = this.form.collectionOrg !== 'OFFLINE_BANK';
            this.$findItem(this.formData.fieldList, 'certNo').required = this.form.collectionOrg !== 'OFFLINE_BANK';
            if (fromInit !== true) {
              this.form.collectionOrgText = this.listTypeInfo.collectionOrgList.find(
                (item) => item.value === this.form.collectionOrg
              )?.label;
              this.form.bankCode = '';
              this.form.bankName = '';
            }
            this.$nextTick(this.formData.ref?.clearValidate);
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
                  const params = {
                    ...this.form,
                    requestSerialNo,
                    // // 证件类型默认0，账户类型默认00，验证码随便传
                    // certType: '0',
                    bankAccountType: '00',
                    isNeedVerify: false,
                    verifyCode: '123456',
                    products,
                  };
                  if (this.form.collectionOrg === 'OFFLINE_BANK') {
                    await Api.baseApi(params, 'saveContract');
                    this.$message.success('新增成功');
                    this.getTableData();
                  } else {
                    await this.saveData({
                      params,
                    });
                  }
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
      async getCollectionConfigDetail() {
        const list = [];
        const { data } = (await Api.baseApi({ projectId: this.form?.projectId }, 'collectionConfigDetail')) || { data: [] };
        data.sort((a, b) => (a.priority > b.priority ? -1 : 1));
        data.forEach(
          ({ collectionOrg, collectionOrgText, isEnabled }) =>
            isEnabled &&
            !list.find((item) => item.value === collectionOrg) &&
            list.push({ label: collectionOrgText, value: collectionOrg })
        );
        list.push({
          label: '线下银行',
          value: 'OFFLINE_BANK',
        });
        this.listTypeInfo.collectionOrgList = list;
        this.form.collectionOrg = list[0].value;
        this.handleEvent('collectionOrg', this.form.collectionOrg, true);
      },
    },
  };
</script>
