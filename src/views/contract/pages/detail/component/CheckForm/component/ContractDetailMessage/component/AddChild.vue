<template>
  <el-dialog
    @close="$emit('input', false)"
    title="添加子项"
    lock-scroll
    class="normal-dialog"
    width="1000px"
    :visible.sync="dialogVisible"
  >
    <el-tabs v-model="curTab" type="card" @tab-click="tabClick">
      <el-tab-pane v-for="{ label, value } in tabArr" :key="value" :label="label" :name="value" />
    </el-tabs>
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      @handleClick="handleClick"
      :list-type-info="listTypeInfoList"
      inline
      label-width="100px"
    />
    <elm-table
      v-loading="loading"
      border
      ref="tableRef"
      max-height="400"
      :columns="columns"
      :data="tableData"
      :highlight-current-row="true"
      @selection-change="selectTable"
      cell-class-name="noMarginBottom"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      @pageChange="pageChange"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" :disabled="selectArr.length === 0" @click="handleClick('save')">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  // import { useDictionary } from '@/hooks/data/useDictsData';
  import { deepClone } from '@/utils/util';
  // import CommonApi from '@/views/contract/service/api';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { FIELD_PUBLIC_LIST, FIELD_BUSINESS_LIST, FIELD_PLAN_LIST, TAB_ARR } from '../constant/fields';
  import { PUBLIC_COLUMNS, BUSINESS_COLUMNS, PLAN_COLUMNS } from '../constant/columns';
  import Api from '../../../service/api';

  export default {
    props: {
      projectId: {
        default: '',
      },
      contractId: {
        default: '',
      },
    },
    data() {
      return {
        isPageChange: false,
        total: 0,
        loading: false,
        dialogVisible: true,
        curTab: '',
        tabArr: [],
        selectArr: [],
        selectTotalArr: [],
        selectionLock: true,
        selectConfirmArr: [],
        selectTotalConfirmArr: [],
        tableData: [{}],
        columns: [],
        basicColumns: [
          {
            type: 'selection',
          },
          {
            label: '序号',
            type: 'index',
            width: 50,
          },
          {
            label: '楼栋单元',
            prop: 'buildUnitName',
          },
        ],
        formData: {
          ref: null,
          rules: {},
          data: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [],
        },
        listTypeInfoList: {
          buildingsList: {},
        },
      };
    },
    computed: {
      params: {
        get() {
          return this.$store.state.common.tableQuery;
        },
        set(value) {
          this.$store.commit(`common/${SET_QUERY}`, value);
        },
      },
    },
    watch: {
      curTab(val) {
        switch (val) {
          case '1':
            this.formData.fieldList = FIELD_PUBLIC_LIST;
            this.columns = [...this.basicColumns, ...PUBLIC_COLUMNS];
            this.formData.data = { projectId: this.projectId, contractId: this.contractId, manageAttribute: 'MANAGED' };
            break;
          case '2':
            this.formData.fieldList = FIELD_BUSINESS_LIST;
            this.columns = [...this.basicColumns, ...BUSINESS_COLUMNS];
            this.formData.data = { projectId: this.projectId, contractId: this.contractId };
            break;
          case '3':
            this.formData.fieldList = FIELD_PLAN_LIST;
            this.columns = [...this.basicColumns, ...PLAN_COLUMNS];
            this.formData.data = { projectId: this.projectId, contractId: this.contractId };
            break;
          default:
            break;
        }
        this.handleClick('search');
      },
      selectArr() {
        if (!this.isPageChange) {
          const hasSelectNoTable = this.selectTotalArr.filter(
            (it) =>
              !this.tableData.find(
                (i) => `${i.chargeObjectId}${i.chargeObjectType}` === `${it.chargeObjectId}${it.chargeObjectType}`
              )
          );
          const hasConfirmNoTable = this.selectTotalConfirmArr.filter(
            (it) => !this.tableData.find((i) => `${i.chargeObjectId}${i.chargeObjectType}` === it)
          );
          this.selectTotalConfirmArr = [...hasConfirmNoTable, ...this.selectConfirmArr];
          this.selectTotalArr = [...hasSelectNoTable, ...this.selectArr];
        }
      },
    },
    async created() {
      let curType = null;
      switch (this.$route.query.contractType) {
        case 'MULTI':
          curType = '/contract/multi';
          break;
        case 'RENT':
          curType = '/contract/rent';
          break;
        default:
          break;
      }
      this.tabArr = TAB_ARR[curType ?? this.$route.meta.activeMenu];
      this.curTab = this.tabArr[0].value;
      this.getList();
      // const chargeObjectList = await useDictionary('SPTPE');
      // this.tabArr = this.tabArr.map((item) => {
      //   const index = Object.values(chargeObjectList).findIndex((it) => item.label.indexOf(it.label) !== -1);
      //   return {
      //     ...item,
      //     valueType: Object.values(chargeObjectList)[index]?.value,
      //   };
      // });
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async pageChange() {
        this.isPageChange = true;
        this.selectTotalConfirmArr = [...new Set([...this.selectTotalConfirmArr, ...this.selectConfirmArr])];
        await this.searchFunc();
        this.tableData.forEach((it) => {
          const item = this.selectTotalArr.find(
            (i) => `${i.chargeObjectId}${i.chargeObjectType}` === `${it.chargeObjectId}${it.chargeObjectType}`
          );
          if (item) this.$refs.tableRef.toggleRowSelection(it);
        });
        this.isPageChange = false;
      },
      tabClick() {
        this.selectArr = [];
        this.selectTotalConfirmArr = [];
        this.selectTotalArr = [];
        this.$refs.tableRef.clearSelection();
      },
      async searchFunc() {
        this.loading = true;
        const { data } = await Api.baseApi(
          { ...this.formData.data, ...this.params },
          this.tabArr.find((item) => item.value === this.curTab).list
        );
        this.tableData = data.records;
        this.total = data.total;
        this.loading = false;
      },
      async getList() {
        const PromiseBuilding = this.getSelectData({
          params: { projectId: this.projectId },
          apiName: 'buildingsList',
          alias: { label: ['name', 'unitName'], value: 'id' },
        });
        const PromisePlanhouse = this.getSelectData({
          params: { projectId: this.projectId },
          apiName: 'planhouseList',
          alias: { label: 'buildingFloorRoom', value: 'id' },
        });
        this.listTypeInfoList.buildingsList = await PromiseBuilding;
        this.listTypeInfoList.planhouseList = await PromisePlanhouse;
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.$store.dispatch(`common/defaultQuery`, { pageNo: 1 });
            this.searchFunc();
            break;
          case 'reset':
            this.formData.data = {
              projectId: this.projectId,
              contractId: this.contractId,
              manageAttribute: this.curTab === '1' ? 'MANAGED' : '',
            };
            break;
          case 'save':
            // const { data } = await CommonApi.baseApi(this.selectTotalArr, 'listByChargeObjectList');
            // this.$emit(
            //   'action',
            //   this.selectTotalArr.map((item, index) => {
            //     return {
            //       ...item,
            //       chargeList: data[index],
            //     };
            //   })
            // );
            this.$emit('action', this.selectTotalArr);
            this.$emit('input', false);
            break;
          case 'cancel':
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
      selectTable(val) {
        if (this.selectionLock && !this.isPageChange) {
          this.selectionLock = false;
          const filterArr = val.filter((i) => !Object.prototype.hasOwnProperty.call(i, 'ownerName'));
          filterArr.forEach(async (item) => {
            const { data } = await Api.coreApi(
              {
                projectId: this.formData.data.projectId,
                spaceId: item.chargeObjectId,
                spaceType: this.tabArr.find((it) => it.value === this.curTab).valueType,
              },
              'getOwnerName'
            );
            const index = this.selectArr.findIndex((it) => it.id === item.id);
            this.selectArr[index].ownerName = data ? data.name : null;
          });
          this.selectArr = deepClone(val);
          // 筛选出已关联其它合同未确认(isOnOtherContractArr)与已关联其它合同已确认过(selectConfirmArr)的子项
          this.selectConfirmArr = this.selectConfirmArr.filter((it) =>
            this.selectArr.find((i) => `${i.chargeObjectId}${i.chargeObjectType}` === it)
          );
          const isOnOtherContractArr = this.selectArr.filter(
            (it) =>
              it.isOnOtherContract === true && !new Set(this.selectConfirmArr).has(`${it.chargeObjectId}${it.chargeObjectType}`)
          );
          if (isOnOtherContractArr.length > 0) {
            const tips = `${isOnOtherContractArr
              .map((i) => i.chargeObjectName)
              .join('、')}已关联其它合同，确认需要关联新的合同吗？`;
            this.$confirm(tips, '提示', {
              confirmButtonText: '确定',
              cancelButtonText: '取消',
              customClass: 'danger-msg',
              center: true,
              roundButton: true,
              beforeClose: (act, instance, done) => {
                if (act === 'cancel') {
                  this.selectArr = val.filter((it) => {
                    const item = isOnOtherContractArr.find(
                      (i) => `${i.chargeObjectId}${i.chargeObjectType}` === `${it.chargeObjectId}${it.chargeObjectType}`
                    );
                    if (item) this.$refs.tableRef.toggleRowSelection(it, false);
                    return !item;
                  });
                } else {
                  this.selectConfirmArr = [
                    ...new Set([
                      ...this.selectConfirmArr,
                      ...isOnOtherContractArr.map((i) => `${i.chargeObjectId}${i.chargeObjectType}`),
                    ]),
                  ];
                }
                this.selectionLock = true;
                done();
              },
            });
          } else {
            this.selectionLock = true;
          }
        } else if (this.isPageChange) {
          this.selectConfirmArr = deepClone(this.selectTotalConfirmArr);
        }
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .el-dialog__body {
    padding: 25px 40px !important;
  }
  ::v-deep .el-dialog__footer {
    margin: 0;
  }
  ::v-deep .el-form-item {
    &:first-child {
      .el-form-item__label {
        width: auto !important;
      }
    }
  }
</style>
