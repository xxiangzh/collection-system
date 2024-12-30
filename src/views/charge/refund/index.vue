<template>
  <div>
    <search-form-prefix
      ref="search"
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      @handleEvent="handleEvent"
      @init="init"
      @reset="
        () => {
          reset++;
        }
      "
    >
      <template v-slot:form-refundWayList>
        <SelectWithAll
          :reset="reset"
          :label="formData.fieldList.find((i) => i.value === 'refundWayList').label"
          :optionList="Object.values(listTypeInfo.refundWayList)"
          @handleSelectChange="
            (val) => {
              formData.data.refundWayList = val;
            }
          "
        />
      </template>

      <template v-slot:form-businessTypeList>
        <SelectWithAll
          :reset="reset"
          :label="formData.fieldList.find((i) => i.value === 'businessTypeList').label"
          :optionList="Object.values(listTypeInfo.businessTypeList)"
          @handleSelectChange="
            (val) => {
              formData.data.businessTypeList = val;
            }
          "
        />
      </template>
    </search-form-prefix>
    <div class="table-content">
      <page-operation @action="handleClick" />
      <page-table @action="handleClick" ref="table" />
    </div>
    <dialog-check v-if="dialogCheckData.show" v-model="dialogCheckData.show" :dialogData="dialogCheckData" />
    <no-edit-table v-if="dialogLogData.show" v-model="dialogLogData.show" :dialogData="dialogLogData"></no-edit-table>
    <dialog-refund
      v-if="dialogRefundData.show"
      v-model="dialogRefundData.show"
      :dialogData="dialogRefundData.data"
    ></dialog-refund>
    <DialogRefundPreview v-if="previewData.show" v-model="previewData.show" :dialogData="previewData"></DialogRefundPreview>
    <DialogComfirm
      v-if="dialogComfirmData.show"
      v-model="dialogComfirmData.show"
      :dialogData="dialogComfirmData"
      @success="$refs.table.reset()"
    />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProject } from '@/hooks/event/useProject';
  import { FIELD_LIST } from './constant/fields';
  import { COLUMNS_DETAIL } from './constant/columns';
  import { collectionTypes, parkCollectionTypes, customerStatusList } from '@/enums/commonEnum';

  import pageTable from './component/Table.vue';
  import pageOperation from './component/Operation.vue';
  import SelectWithAll from '@/components/SelectWithAll/index.vue';
  import DialogCheck from './component/DialogCheck.vue';
  import DialogRefund from './component/DialogRefund.vue';
  import DialogRefundPreview from '@/components/DialogRefundPreview/index.vue';
  import DialogComfirm from './component/DialogComfirm.vue';

  export default {
    name: 'shareRule',

    components: {
      pageTable,
      pageOperation,
      SelectWithAll,
      DialogCheck,
      DialogRefund,
      DialogRefundPreview,
      DialogComfirm,
    },

    data() {
      return {
        reset: 0, // 用于监控重置操作
        listTypeInfo: {
          refundWayList: {},
          businessTypeList: { ...collectionTypes, ...parkCollectionTypes },
          approveList: [], // 审核状态
          buildingsList: [],
          customerStatusList,
          categoryList: [],
          productList: [],
        },
        formData: {
          ref: null,
          data: {
            refundWayList: [],
            businessTypeList: [],
            buildingIdList: [],
            categoryIdList: [],
            productIdList: [],
          },
          rules: {},
          fieldList: FIELD_LIST,
        },
        dialogCheckData: {
          show: false,
          title: '',
          data: {},
        },
        dialogLogData: {
          show: false,
          data: {},
        },
        dialogRefundData: {
          show: false,
          data: {},
        },
        previewData: {
          show: false,
        },
        dialogComfirmData: {
          show: false,
          title: '',
          data: [],
        },
      };
    },
    methods: {
      ...mapActions('deletes', ['deleteData']),
      ...mapActions('selects', ['getSelectData']),

      /**
       * @confirm 确认
       * @logs 日志
       */
      handleClick(action, value) {
        const { collectionTime, checkStatus } = this.$store.state.common.keywords;
        const { checkedAll, exceptArr, selectArr } = this.$refs.table;

        switch (action) {
          case 'log':
            this.dialogLogData = {
              show: true,
              params: {
                serialNo: value.no,
              },
              showPagination: false,
              typeName: 'charge-logs',
            };
            break;
          case 'detail':
            this.dialogLogData = {
              show: true,
              title: '退款明细',
              params: {
                serialNo: value.no,
              },
              columns: COLUMNS_DETAIL,
              showPagination: false,
              typeName: 'get-refund-details',
              type: action,
            };
            break;
          case 'refund':
            this.dialogRefundData.show = true;
            this.dialogRefundData.data = { ...value };
            break;
          case 'invoicing':
            this.previewData = {
              show: true,
              title: '查看收据',
              data: {
                no: value?.no,
                type: 'RECEIPT',
              },
            };
            break;
          case 'confirm':
            this.dialogCheckData = {
              data: value,
              show: true,
              title: '退款驳回',
            };
            break;
          // 审核
          case 'examine':
            this.dialogComfirmData = {
              data: [value],
              show: true,
              title: '审核',
              type: 'examine',
              width: '300px',
            };
            break;
          // 反审
          case 'reExamine':
            this.dialogComfirmData = {
              data: [value],
              show: true,
              title: '反审',
              type: 'reExamine',
              width: '300px',
            };
            break;
          // 批量审核
          case 'examineBatch':
            if (!collectionTime) {
              this.$message.warning('请先选择退款时间');
              return;
            }
            if (!checkedAll && selectArr.length === 0) {
              this.$message.warning('请选择需要操作的数据');
              return;
            }
            if (checkedAll && checkStatus !== 'NOAPPROVE') {
              this.$message.warning('请先选择审核状态为待审核');
              return;
            }
            // // 判读选中的数据是否都是待审核状态
            // if (this.dialogSelectData.some((item) => item.checkStatus !== 'NOAPPROVE')) {
            //   this.$message.warning('只可以审核未审核的数据');
            //   return;
            // }
            this.dialogComfirmData = {
              data: selectArr,
              otherData: {
                checkedAll,
                exceptArr,
                keywords: this.$store.state.common.keywords,
              },
              show: true,
              title: '批量审核',
              type: 'examineBatch',
            };
            break;
          // 批量反审
          case 'reExamineBatch':
            if (!collectionTime) {
              this.$message.warning('请先选择退款时间');
              return;
            }
            if (!checkedAll && selectArr.length === 0) {
              this.$message.warning('请选择需要操作的数据');
              return;
            }
            if (checkedAll && checkStatus !== 'APPROVED') {
              this.$message.warning('请先选择审核状态为审核通过');
              return;
            }
            // // 判读选中的数据是否都是已审核状态
            // if (this.dialogSelectData.some((item) => item.checkStatus !== 'APPROVED')) {
            //   this.$message.warning('只可以反审已审核的数据');
            //   return;
            // }
            this.dialogComfirmData = {
              data: selectArr,
              otherData: {
                checkedAll,
                exceptArr,
                keywords: this.$store.state.common.keywords,
              },
              show: true,
              title: '批量反审',
              type: 'reExamineBatch',
            };
            break;
          default:
            break;
        }
      },

      /* ---------------------- searchform 方法 ---------------------*/
      // 获取下拉框数据
      async getSelect(projectId) {
        const [buildingsList] = await Promise.all([
          this.getSelectData({
            apiName: 'buildingsList',
            params: { projectId },
          }),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, buildingsList };
        // 重置参数
        this.formData.data = {
          ...this.formData.data,
          buildingIdList: [],
        };
      },
      async getSelect1(projectId) {
        const [productList] = await Promise.all([
          this.getSelectData({
            apiName: 'productListSimple',
            alias: { label: 'productName', value: 'productId' },
            params: { projectId, categoryIdList: this.formData.data.categoryIdList, orderBuzCodeList: [] },
          }),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, productList };
        // 重置参数
        this.formData.data = {
          ...this.formData.data,
          productIdList: [],
        };
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'collectionTime':
            if (!val) {
              this.$refs.search.formData.data.chargeTimeStart = undefined;
              this.$refs.search.formData.data.chargeTimeEnd = undefined;
            } else {
              this.$refs.search.formData.data.chargeTimeStart = val[0];
              this.$refs.search.formData.data.chargeTimeEnd = val[1];
            }
            break;
          case 'projectId':
            this.getSelect(val);
            this.getSelect1(val);
            break;
          case 'categoryIdList':
            this.getSelect1(this.formData.data.projectId);
            break;
          default:
            break;
        }
      },
      async init() {
        const [refundWayList, approveList, categoryList] = await Promise.all([
          useDictionary('RFDWY'),
          useDictionary('APPRST'),
          this.getSelectData({
            apiName: 'categoryListSimple',
            alias: { label: 'name', value: 'id' },
            params: {
              orderBuzCodeList: [],
            },
          }),
          this.getSelect(useProject().projectId),
          this.getSelect1(useProject().projectId),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, refundWayList, approveList, categoryList };
        // 要求将审核中和审核不通过的状态排除（未提供新的字典项）
        this.listTypeInfo.approveList?.APPROVING && Reflect.deleteProperty(this.listTypeInfo.approveList, 'APPROVING');
        this.listTypeInfo.approveList?.REJECTED && Reflect.deleteProperty(this.listTypeInfo.approveList, 'REJECTED');
      },
    },
  };
</script>

<style lang="scss" scoped></style>
