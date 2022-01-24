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
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" :disabled="selectArr.length === 0" @click="handleClick('save')">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData';
  import { FIELD_PUBLIC_LIST, FIELD_BUSINESS_LIST, FIELD_PLAN_LIST, TAB_ARR } from '../constant/fields';
  import { PUBLIC_COLUMNS, BUSINESS_COLUMNS, PLAN_COLUMNS } from '../constant/columns';
  import Api from '../../../service/api';

  export default {
    props: {
      projectId: {
        default: '',
      },
    },
    data() {
      return {
        loading: false,
        dialogVisible: true,
        curTab: '',
        tabArr: [],
        selectArr: [],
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
            prop: 'buildingName',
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
    watch: {
      curTab(val) {
        switch (val) {
          case '1':
            this.formData.fieldList = FIELD_PUBLIC_LIST;
            this.columns = [...this.basicColumns, ...PUBLIC_COLUMNS];
            break;
          case '2':
            this.formData.fieldList = FIELD_BUSINESS_LIST;
            this.columns = [...this.basicColumns, ...BUSINESS_COLUMNS];
            break;
          case '3':
            this.formData.fieldList = FIELD_PLAN_LIST;
            this.columns = [...this.basicColumns, ...PLAN_COLUMNS];
            break;
          default:
            break;
        }
        this.formData.data = { projectId: this.projectId };
        this.searchFunc(this.formData.data);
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
      this.formData.data.projectId = this.projectId;
      this.searchFunc(this.formData.data);
      this.getList();
      const chargeObjectList = await useDictionary('SPTPE');
      this.tabArr = this.tabArr.map((item) => {
        const index = Object.values(chargeObjectList).findIndex((it) => item.label.indexOf(it.label) !== -1);
        return {
          ...item,
          valueType: Object.values(chargeObjectList)[index].value,
        };
      });
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      tabClick() {
        this.selectArr = [];
        this.$refs.tableRef.clearSelection();
      },
      async searchFunc(params) {
        this.loading = true;
        if (this.curTab === '1') params.manageAttribute = 'MANAGED';
        const { data } = await Api.coreApi(params, this.tabArr.find((item) => item.value === this.curTab).list);
        this.loading = false;
        this.tableData = data;
      },
      async getList() {
        const PromiseBuilding = this.getSelectData({
          params: { projectId: this.projectId },
          apiName: 'buildingsList',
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
            this.searchFunc(this.formData.data);
            break;
          case 'reset':
            this.formData.data = { projectId: this.projectId };
            break;
          case 'save':
            this.$emit(
              'action',
              this.selectArr.map((item) => {
                let spaceFullName;
                switch (this.curTab) {
                  case '1':
                    spaceFullName = item.name;
                    break;
                  case '2':
                    spaceFullName = `${item.buildingName}-${item.floorNo}-${item.no}`;
                    break;
                  case '3':
                    spaceFullName = `${item.buildingName}-${item.floorNo}-${item.roomNo}`;
                    break;
                  default:
                    break;
                }
                return {
                  ...item,
                  id: null,
                  spaceFullName,
                  spaceId: item.id,
                  spaceType: this.tabArr.find((it) => it.value === this.curTab).valueType,
                };
              })
            );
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
        this.selectArr = val;
        const filterArr = val.filter((i) => !Object.prototype.hasOwnProperty.call(i, 'ownerName'));
        filterArr.forEach(async (item) => {
          const { data } = await Api.coreApi(
            {
              projectId: this.formData.data.projectId,
              spaceId: item.id,
              spaceType: this.tabArr.find((it) => it.value === this.curTab).valueType,
            },
            'getOwnerName'
          );
          const index = this.selectArr.findIndex((it) => it.id === item.id);
          this.selectArr[index].ownerName = data ? data.name : null;
        });

        if (val.length !== 0) {
          Api.baseApi(
            val.map((item) => {
              let spaceFullName;
              switch (this.curTab) {
                case '1':
                  spaceFullName = item.name;
                  break;
                case '2':
                  spaceFullName = `${item.buildingName}-${item.floorNo}-${item.no}`;
                  break;
                case '3':
                  spaceFullName = `${item.buildingName}-${item.floorNo}-${item.roomNo}`;
                  break;
                default:
                  break;
              }
              return {
                ...item,
                spaceFullName,
                spaceId: item.id,
                spaceType: this.tabArr.find((it) => it.value === this.curTab).valueType,
              };
            }),
            'checkItems'
          );
        }
      },
    },
  };
</script>
