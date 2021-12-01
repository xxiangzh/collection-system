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
      border
      ref="tableRef"
      max-height="400"
      :columns="columns"
      :data="tableData"
      :highlight-current-row="true"
      @selection-change="(val) => (selectArr = val)"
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
  import { FIELD_PUBLIC_LIST, FIELD_BUSINESS_LIST } from '../constant/fields';
  import { PUBLIC_COLUMNS, BUSINESS_COLUMNS } from '../constant/columns';
  import Api from '../../../service/api';

  export default {
    props: {
      projectId: {
        default: '',
      },
    },
    data() {
      return {
        dialogVisible: true,
        curTab: '',
        tabArr: [
          {
            label: '从公共区域选择',
            value: '1',
          },
          {
            label: '从经营房屋选择',
            value: '2',
          },
        ],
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
            label: '楼层单元',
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
        this.formData.fieldList = val === '1' ? FIELD_PUBLIC_LIST : FIELD_BUSINESS_LIST;
        this.columns = val === '1' ? [...this.basicColumns, ...PUBLIC_COLUMNS] : [...this.basicColumns, ...BUSINESS_COLUMNS];
        this.formData.data = { projectId: this.projectId };
        this.searchFunc(this.formData.data);
      },
    },
    created() {
      this.curTab = this.tabArr[0].value;
      this.formData.data.projectId = this.projectId;
      this.searchFunc(this.formData.data);
      this.getList();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      tabClick() {
        this.selectArr = [];
        this.$refs.tableRef.clearSelection();
      },
      async searchFunc(params) {
        const { data } = await Api.coreApi(params, this.curTab === '1' ? 'publicareaList' : 'managehouseList');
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
                return {
                  ...item,
                  id: null,
                  spaceName: this.curTab === '1' ? item.name : `${item.buildingName}-${item.floorNo}-${item.no}`,
                  manageHouseId: this.curTab === '2' ? item.id : null,
                  publicAreaId: this.curTab === '1' ? item.id : null,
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
    },
  };
</script>
