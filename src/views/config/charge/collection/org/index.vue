<template>
  <div class="collection-org">
    <search-form-prefix
      :field-list="formData.fieldList"
      :list-type-info="listTypeInfo"
      :data="formData.data"
      @init="init"
      class="search-form-line"
    />
    <div class="table-content">
      <div class="operate-button">
        <el-button v-permission="'EXPORT'" @click="handleClick('export')">导出</el-button>
      </div>
      <el-row :gutter="15" v-loading="isLoading">
        <el-col :span="8">
          <div class="bg-purple">
            <ul class="collection-org-header">
              <li>广州银联</li>
              <li
                >{{ uData.isEnabledName
                }}<el-switch v-model="uData.isEnabled" class="ml-10" @change="handleSwitchChange(uData)" :disabled="!uData.id">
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
              <li>托收日期：</li>
              <li>
                <template v-if="uData.id && uData.collectionDates">
                  <span>{{ uData.collectionDates }}</span>
                </template>
              </li>
            </ul>
            <ul>
              <li>托收时间：</li>
              <li>
                <template v-if="uData.id && uData.collectionTime">
                  <span>{{ uData.collectionTime }}</span>
                </template>
              </li>
            </ul>
            <ul>
              <li>优先级：</li>
              <li>{{ uData.priority }}</li>
            </ul>
            <ul>
              <li>是否托收违约金：</li>
              <li>{{ (OR[uData.isCollectPenal] && OR[uData.isCollectPenal].label) || '' }}</li>
            </ul>
            <div class="collection-org-footer">
              <el-button type="primary" v-permission="'CREATE_GZYL'" @click="handleClick('org-edit')">{{
                uData.id ? '修改' : '新建'
              }}</el-button>
            </div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="bg-purple w-85">
            <ul class="collection-org-header">
              <li>金融联</li>
              <li
                >{{ bankData.isEnabledName }}
                <el-switch
                  v-model="bankData.isEnabled"
                  class="ml-10"
                  @change="handleSwitchChange(bankData)"
                  :disabled="!bankData.id"
                >
                </el-switch
              ></li>
            </ul>
            <ul>
              <li>所在城市：</li>
              <li>{{ bankData.bankCity }}</li>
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
              <li>托收日期：</li>
              <li>
                <template v-if="bankData.id && bankData.collectionDates">
                  <span>{{ bankData.collectionDates }}</span>
                </template>
              </li>
            </ul>
            <ul>
              <li>优先级：</li>
              <li>{{ bankData.priority }}</li>
            </ul>
            <div class="collection-org-footer">
              <el-button type="primary" v-permission="'CREATE_JRL'" @click="handleClick('bank-edit')">{{
                bankData.id ? '编辑' : '新建'
              }}</el-button>
            </div>
          </div>
        </el-col>
        <el-col :span="8">
          <div class="bg-purple w-85">
            <ul class="collection-org-header">
              <li>通联</li>
              <li
                >{{ TLData.isEnabledName }}
                <el-switch v-model="TLData.isEnabled" class="ml-10" @change="handleSwitchChange(TLData)" :disabled="!TLData.id">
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
              <li>托收日期：</li>
              <li>
                <template v-if="TLData.id && TLData.collectionDates">
                  <span>{{ TLData.collectionDates }}</span>
                </template>
              </li>
            </ul>
            <ul>
              <li>托收时间：</li>
              <li>
                <template v-if="TLData.id && TLData.collectionTime">
                  <span>{{ TLData.collectionTime }}</span>
                </template>
              </li>
            </ul>
            <ul>
              <li>优先级：</li>
              <li>{{ TLData.priority }}</li>
            </ul>
            <ul>
              <li>是否托收违约金：</li>
              <li>{{ (OR[TLData.isCollectPenal] && OR[TLData.isCollectPenal].label) || '' }}</li>
            </ul>
            <div class="collection-org-footer">
              <el-button type="primary" v-permission="'CREATE_TL'" @click="handleClick('tl-edit')">{{
                TLData.id ? '编辑' : '新建'
              }}</el-button>
            </div>
          </div>
        </el-col>
      </el-row>
    </div>
    <dialog-form v-if="dialogShow" v-model="dialogShow" :update-row="{ ...uData }"></dialog-form>
    <dialog-form-bank
      v-if="dialogBankShow"
      v-model="dialogBankShow"
      :update-row="{ ...bankData }"
      :select-list="selectList"
    ></dialog-form-bank>
    <dialog-form-tl
      v-if="dialogTlShow"
      v-model="dialogTlShow"
      :update-row="{ ...TLData }"
      :select-list="selectList"
    ></dialog-form-tl>
  </div>
</template>

<script>
  import { mapState, mapActions } from 'vuex';
  import { ISENABLEDLIST, DATE, OR } from '@/enums/commonEnum';
  // import { getByProject } from './service/interactors';
  import DialogForm from './component/DialogForm.vue';
  import DialogFormBank from './component/DialogFormBank.vue';
  import DialogFormTl from './component/DialogFormTl.vue';
  import { useProjectList } from '@/hooks/event/useProject';

  export default {
    components: {
      DialogForm,
      DialogFormBank,
      DialogFormTl,
    },
    data() {
      return {
        DATE,
        OR,
        listTypeInfo: {},
        formData: {
          data: {
            // isEnabled: false,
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
        alias: { label: 'city', value: 'city' },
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
          this.uData = uData?.id
            ? {
                ...this.uData,
                ...uData,
                isEnabledName: ISENABLEDLIST[uData?.isEnabled]?.label || '',
                collectionDateArr: [uData.collectionDate, uData.collectionDate2, uData.collectionDate3].filter((i) => i),
              }
            : {};

          this.bankData = bankData?.id
            ? {
                ...this.bankData,
                ...bankData,
                isEnabledName: ISENABLEDLIST[bankData?.isEnabled]?.label || '',
                collectionDateArr: [bankData.collectionDate, bankData.collectionDate2, bankData.collectionDate3].filter((i) => i),
              }
            : {};

          this.TLData = TLData?.id
            ? {
                ...this.TLData,
                ...TLData,
                isEnabledName: ISENABLEDLIST[TLData?.isEnabled]?.label || '',
                collectionDateArr: [TLData.collectionDate, TLData.collectionDate2, TLData.collectionDate3].filter((i) => i),
              }
            : {};
        },
        deep: true,
      },
    },
    methods: {
      ...mapActions('upload', ['exportFile']),
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      // 获取托收时间
      async init() {
        // const data = await getByProject();
        // const collectionTime = {
        //   collectionDate: data.payDate, // 托收日
        //   periodType: data.period, // 托收结算周期
        //   collectionTime: !data.periodText
        //     ? ''
        //     : data.period === 'MONTH'
        //     ? `每${data.periodText}${data.payDate}日`
        //     : `每${data.periodText}首月${data.payDate}日`,
        // };
        // this.collectionTime = collectionTime;
      },
      // 启动禁用
      handleSwitchChange(obj) {
        this.handleSave({
          params: obj,
          isNoTooltip: true,
        });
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
          case 'export':
            const { projectList } = await useProjectList();
            this.exportFile({ projectIdList: Object.keys(projectList) });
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
    // background: #fff;
    // padding: 15px;
    // font-size: 14px;
    // color: $--color-text-primary;
    // min-height: calc(100vh - 170px);
    .search-form {
      // padding: 0px !important;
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
          width: 120px;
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
          width: 120px;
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
