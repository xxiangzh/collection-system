<template>
  <div>
    <div class="div-section" v-for="item in collapseList" :key="item.id">
      <el-collapse v-model="activeNames">
        <el-collapse-item :title="item.name" :name="item.id">
          <component :ref="item.ref" :is="item.componentName" v-bind="$attrs" v-on="$listeners" />
        </el-collapse-item>
      </el-collapse>
    </div>
  </div>
</template>

<script>
  import ContractBasicMessage from './component/ContractBasicMessage.vue';
  import ReceiptsBills from './component/ReceiptsBills.vue';
  import SettlementTerms from './component/SettlementTerms.vue';
  import ContractDetailMessage from './component/ContractDetailMessage/index.vue';
  import ListFee from './component/ListFee.vue';

  const FORM_LIST = [
    {
      id: 1,
      name: '合同基本信息',
      componentName: ContractBasicMessage,
      ref: 'ContractBasicMessage',
    },
    {
      id: 2,
      name: '收款及票据',
      componentName: ReceiptsBills,
      ref: 'ReceiptsBills',
    },
    {
      id: 3,
      name: '结算条款及其他信息',
      componentName: SettlementTerms,
      ref: 'SettlementTerms',
    },
    {
      id: 4,
      name: '合同详细信息',
      componentName: ContractDetailMessage,
      ref: 'ContractDetailMessage',
    },
    {
      id: 5,
      name: '费用清单',
      componentName: ListFee,
      ref: 'ListFee',
    },
  ];

  export default {
    components: {
      ContractBasicMessage,
      ReceiptsBills,
      SettlementTerms,
      ContractDetailMessage,
      ListFee,
    },
    props: {
      formList: {
        type: Array,
        default: () => [1, 2, 3, 4, 5],
      },
    },
    data() {
      return {
        activeNames: [1, 2, 3, 4, 5],
        collapseList: [],
      };
    },
    created() {
      this.collapseList = FORM_LIST.filter((item) => new Set(this.formList).has(item.id));
    },
  };
</script>

<style lang="scss" scoped>
  $titlePadding: 15px;
  $titleFontSize: 18px;
  .title-style {
    font-size: $titleFontSize;
    font-weight: bold;
    color: $--color-text-primary;
    line-height: 50px;
  }
  ::v-deep .el-collapse-item__header {
    @extend .title-style;
    padding-left: $titlePadding;
    border-bottom: 1px solid #eee;
  }
  ::v-deep .el-collapse-item__arrow {
    margin-right: $titlePadding;
  }
  ::v-deep .el-collapse-item__wrap {
    padding: 25px 40px;
  }
  ::v-deep .elm-form.el-form--inline {
    flex-wrap: wrap;
  }
  ::v-deep .spaceBetween {
    justify-content: space-between;
    align-items: flex-start;
    flex-wrap: wrap;
    .el-form-item {
      width: 28%;
      .el-form-item__content > .el-select,
      .el-input,
      .el-select,
      .el-date-editor--daterange {
        width: 100%;
      }
    }
  }
  ::v-deep .flex-grow {
    flex-grow: 0.835;
  }
  ::v-deep .remark {
    .el-form-item__content {
      .el-textarea {
        width: 100%;
      }
    }
  }
  ::v-deep .div-section {
    margin-bottom: 20px;
    background: white;
  }
</style>
