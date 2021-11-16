<template>
  <div class="collection-org">
    <search-form />
    <el-row :gutter="15" v-loading="isLoading">
      <el-col :span="12">
        <div class="bg-purple">
          <ul class="collection-org-header">
            <li>广州银联</li>
            <li>优先<el-switch v-model="uData.isPrior" class="ml-10" @change="handleSwitchChange(0)"> </el-switch></li>
          </ul>
          <ul>
            <li>子商户号：</li>
            <li>{{ uData.shopperNo || '-' }}</li>
          </ul>
          <ul>
            <li>商户名称：</li>
            <li>{{ uData.shopperName || '-' }}</li>
          </ul>
          <ul>
            <li>用户名：</li>
            <li>{{ uData.shopperAccount || '-' }}</li>
          </ul>
          <ul>
            <li>托收时间：</li>
            <li>{{ uData.collectionTime || '-' }}</li>
          </ul>
          <ul>
            <li>状态：</li>
            <li>{{ uData.isEnabledName || '-' }}</li>
          </ul>
          <div class="collection-org-footer">
            <el-button type="primary" @click="handleClick('org-edit')">{{ uData.id ? '编辑' : '新建' }}</el-button>
          </div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="bg-purple w-85">
          <ul class="collection-org-header">
            <li>金融联</li>
            <li>优先<el-switch v-model="bankData.isPrior" class="ml-10" @change="handleSwitchChange(1)"> </el-switch></li>
          </ul>
          <ul>
            <li>所属城市：</li>
            <li>{{ bankData.bankCity || '-' }}</li>
          </ul>
          <ul>
            <li>托收代码：</li>
            <li>{{ bankData.collectionCode || '-' }}</li>
          </ul>
          <ul>
            <li>银行代码：</li>
            <li>{{ bankData.bankCode || '-' }}</li>
          </ul>
          <ul>
            <li>代办机构号：</li>
            <li>{{ bankData.agentOrgNo || '-' }}</li>
          </ul>
          <ul>
            <li>公司代码：</li>
            <li>{{ bankData.shopperNo || '-' }}</li>
          </ul>
          <ul>
            <li>公司名称：</li>
            <li>{{ bankData.shopperName || '-' }}</li>
          </ul>
          <ul>
            <li>托收时间：</li>
            <li>{{ bankData.collectionTime || '-' }}</li>
          </ul>
          <ul>
            <li>状态：</li>
            <li>{{ bankData.isEnabledName || '-' }}</li>
          </ul>
          <div class="collection-org-footer">
            <el-button type="primary" @click="handleClick('bank-edit')">{{ bankData.id ? '编辑' : '新建' }}</el-button>
          </div>
        </div>
      </el-col>
    </el-row>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-form-bank v-if="dialogBankShow" v-model="dialogBankShow" :update-row="bankData"></dialog-form-bank>
  </div>
</template>

<script>
  import { mapState } from 'vuex';
  import { ISENABLEDLIST } from '@/enums/commonEnum';
  import SearchForm from './component/SearchForm.vue';
  import DialogForm from './component/DialogForm.vue';
  import DialogFormBank from './component/DialogFormBank.vue';

  export default {
    components: {
      SearchForm,
      DialogForm,
      DialogFormBank,
    },
    data() {
      return {
        ISENABLEDLIST,
        dialogShow: false,
        dialogBankShow: false,
        uData: {
          isEnabledName: '',
          isPrior: false,
        },
        bankData: {
          isEnabledName: '',
          isPrior: false,
        },
      };
    },
    computed: {
      ...mapState({
        tableData: (state) => state.table.tableData,
        isLoading: (state) => state.common.isLoading,
      }),
    },
    created() {
      this.uData = this.tableData && this.tableData.length ? this.tableData[0] : this.uData;
      this.bankData = this.tableData && this.tableData.length ? this.tableData[1] : this.bankData;
    },
    methods: {
      // ...mapActions('isEnable', ['enableData']),
      handleSwitchChange(val) {
        if (val === 0) {
          this.bankData.isPrior = !this.uData.isPrior;
        } else {
          this.uData.isPrior = !this.bankData.isPrior;
        }
      },
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      handleClick(action) {
        switch (action) {
          case 'org-edit':
            this.dialogShow = true;
            break;
          case 'bank-edit':
            this.dialogBankShow = true;
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .collection-org {
    background: #fff;
    padding: 15px;
    font-size: 14px;
    color: #1b355a;
    height: calc(100vh - 170px);
    .search-form {
      padding: 0px !important;
    }
    .bg-purple {
      padding: 25px;
      background: #f8f8f8;
      min-height: 500px;
      position: relative;
    }
    ul {
      display: flex;
      align-items: center;
      justify-self: start;
      li {
        margin-bottom: 20px;
        &:first-child {
          text-align: right;
          width: 70px;
        }

        &:last-child {
          text-align: right;
          font-weight: bolder;
          padding-left: 24px;
        }
      }
    }
    .w-85 {
      li {
        margin-bottom: 20px;
        &:first-child {
          width: 85px;
          margin-left: -10px;
        }
      }
    }
    &-header {
      margin-bottom: 25px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      li {
        &:first-child {
          font-size: 18px;
          font-weight: bolder;
          width: auto !important;
        }
      }
    }
    &-footer {
      border-top: 1px solid #e2e2e2;
      padding: 15px 0;
      display: flex;
      justify-content: center;
      position: absolute;
      bottom: 0px;
      left: 0px;
      right: 0px;
    }
  }
</style>
