<template>
  <div class="collection-org">
    <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" @init="init" />
    <el-row :gutter="15" v-loading="isLoading">
      <el-col :span="8">
        <div class="bg-purple">
          <ul class="collection-org-header">
            <li>广州银联</li>
            <li
              >{{ uData.isEnabledName
              }}<el-switch v-model="uData.isEnabled" class="ml-10" @change="handleSwitchChange(0)" :disabled="!uData.id">
              </el-switch
            ></li>
          </ul>
          <ul>
            <li>子商户号：</li>
            <li>{{ uData.shopperNo }}</li>
          </ul>
          <ul>
            <li>商户名称：</li>
            <li>{{ uData.shopperName }}</li>
          </ul>
          <ul>
            <li>用户名：</li>
            <li>{{ uData.shopperAccount }}</li>
          </ul>
          <ul>
            <li>托收时间：</li>
            <li>{{ uData.id ? uData.collectionTime : '' }}</li>
          </ul>
          <div class="collection-org-footer">
            <el-button type="primary" @click="handleClick('org-edit')">{{ uData.id ? '编辑' : '新建' }}</el-button>
          </div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="bg-purple w-85">
          <ul class="collection-org-header">
            <li>金融联</li>
            <li
              >{{ bankData.isEnabledName }}
              <el-switch v-model="bankData.isEnabled" class="ml-10" @change="handleSwitchChange(1)" :disabled="!bankData.id">
              </el-switch
            ></li>
          </ul>
          <ul>
            <li>所属城市：</li>
            <li>{{ bankData.bankCityName }}</li>
          </ul>
          <ul>
            <li>托收代码：</li>
            <li>{{ bankData.collectionCode }}</li>
          </ul>
          <ul>
            <li>银行代码：</li>
            <li>{{ bankData.bankName }}</li>
          </ul>
          <ul>
            <li>代办机构号：</li>
            <li>{{ bankData.agentOrgNo }}</li>
          </ul>
          <ul>
            <li>公司代码：</li>
            <li>{{ bankData.shopperNo }}</li>
          </ul>
          <ul>
            <li>公司名称：</li>
            <li>{{ bankData.shopperName }}</li>
          </ul>
          <ul>
            <li>托收时间：</li>
            <li>{{ bankData.id ? bankData.collectionTime : '' }}</li>
          </ul>
          <div class="collection-org-footer">
            <el-button type="primary" @click="handleClick('bank-edit')">{{ bankData.id ? '编辑' : '新建' }}</el-button>
          </div>
        </div>
      </el-col>
      <el-col :span="8">
        <div class="bg-purple w-85">
          <ul class="collection-org-header">
            <li>通联</li>
            <li
              >{{ TLData.isEnabledName }}
              <el-switch v-model="TLData.isEnabled" class="ml-10" @change="handleSwitchChange(2)" :disabled="!bankData.id">
              </el-switch
            ></li>
          </ul>
          <ul>
            <li>商户名称：</li>
            <li>{{ TLData.shopperName }}</li>
          </ul>
          <ul>
            <li>商户号：</li>
            <li>{{ TLData.shopperNo }}</li>
          </ul>
          <ul>
            <li>用户名：</li>
            <li>{{ TLData.shopperAccount }}</li>
          </ul>
          <ul>
            <li>托收时间：</li>
            <li>{{ TLData.id ? TLData.collectionTime : '' }}</li>
          </ul>
          <div class="collection-org-footer">
            <el-button type="primary" @click="handleClick('tl-edit')">{{ TLData.id ? '编辑' : '新建' }}</el-button>
          </div>
        </div>
      </el-col>
    </el-row>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="uData"></dialog-form>
    <dialog-form-bank
      v-if="dialogBankShow"
      v-model="dialogBankShow"
      :update-row="bankData"
      :select-list="selectList"
    ></dialog-form-bank>
    <dialog-form-tl v-if="dialogTlShow" v-model="dialogTlShow" :update-row="TLData" :select-list="selectList"></dialog-form-tl>
  </div>
</template>

<script>
  import { mapState, mapActions } from 'vuex';
  import { ISENABLEDLIST } from '@/enums/commonEnum';
  import { getByProject } from './service/interactors';
  import DialogForm from './component/DialogForm.vue';
  import DialogFormBank from './component/DialogFormBank.vue';
  import DialogFormTl from './component/DialogFormTl.vue';

  export default {
    components: {
      DialogForm,
      DialogFormBank,
      DialogFormTl,
    },
    data() {
      return {
        listTypeInfo: {},
        formData: {
          data: {
            isEnabled: false,
          },
          fieldList: [],
        },
        ISENABLEDLIST,
        dialogShow: false,
        dialogBankShow: false,
        dialogTlShow: false,
        uData: {},
        bankData: {},
        TLData: {},
        selectList: {
          citysList: [],
          banksList: [],
        },
      };
    },
    computed: {
      ...mapState({
        tableData: (state) => state.table.tableData,
        isLoading: (state) => state.common.isLoading,
      }),
    },
    async created() {
      this.selectList.citysList = await this.getSelectData({
        apiName: 'listCitiesByBank',
        alias: { label: 'city', value: 'code' },
      });

      this.selectList.banksList = await this.getSelectData({
        apiName: 'bankList',
        alias: { label: 'name', value: 'code' },
        params: { collectionOrg: 'FINANCE_UNION' },
      });
    },

    watch: {
      tableData: {
        async handler() {
          const uData = this.tableData.find((i) => i.collectionOrg === 'GUANGZHOU_UNION');
          const bankData = this.tableData.find((i) => i.collectionOrg === 'FINANCE_UNION');
          const TLData = this.tableData.find((i) => i.collectionOrg === 'COMMON_UNION');

          this.uData = {
            ...this.uData,
            ...uData,
            isEnabledName: ISENABLEDLIST[uData?.isEnabled]?.label || '',
          };

          this.bankData = {
            ...this.bankData,
            ...bankData,
            bankCityName: this.selectList.citysList[bankData?.bankCity]?.label,
            isEnabledName: ISENABLEDLIST[bankData?.isEnabled]?.label || '',
          };

          this.TLData = {
            ...this.TLData,
            ...TLData,
            isEnabledName: ISENABLEDLIST[TLData?.isEnabled]?.label || '',
          };
        },
        deep: true,
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      // 获取托收时间
      async init() {
        const data = await getByProject();
        const collectionTime = {
          collectionDate: data.payDate, // 托收日
          periodType: data.period, // 托收结算周期
          collectionTime: !data.periodText
            ? ''
            : data.period === 'MONTH'
            ? `每${data.periodText}${data.payDate}日`
            : `每${data.periodText}首月${data.payDate}日`,
        };
        this.uData = { ...this.uData, ...collectionTime };
        this.bankData = { ...this.bankData, ...collectionTime };
        this.TLData = { ...this.TLData, ...collectionTime };
      },
      // 启动禁用
      handleSwitchChange(val) {
        if (val === 0) {
          if (this.bankData?.id) this.bankData.isEnabled = !this.uData.isEnabled;
          if (this.TLData?.id) this.TLData.isEnabled = !this.uData.isEnabled;
        } else if (val === 1) {
          if (this.uData?.id) this.uData.isEnabled = !this.bankData.isEnabled;
          if (this.TLData?.id) this.TLData.isEnabled = !this.bankData.isEnabled;
        } else {
          if (this.uData?.id) this.uData.isEnabled = !this.TLData.isEnabled;
          if (this.bankData?.id) this.bankData.isEnabled = !this.TLData.isEnabled;
        }
        if (this.uData.id) {
          this.handleSave({
            params: this.uData,
            isNoTooltip: true,
          });
        }
        if (this.bankData.id) {
          this.handleSave({
            params: this.bankData,
            isNoTooltip: true,
          });
        }
        if (this.TLData.id) {
          this.handleSave({
            params: this.TLData,
            isNoTooltip: true,
          });
        }
        this.$message.success('设置成功');
      },
      /**
       * @create 新增
       * @edit 修改
       * @delete 删除
       */
      async handleClick(action) {
        switch (action) {
          case 'org-edit':
            this.dialogShow = true;
            break;
          case 'bank-edit':
            this.dialogBankShow = true;
            break;
          default:
            this.dialogTlShow = true;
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
    min-height: calc(100vh - 170px);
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
