<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="860px"
    @close="handleClick('cancel')"
  >
    <div class="link-dialog">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        @handleClick="handleClick"
        @handleEvent="handleEvent"
        label-width="140px"
        class="form-col-3"
        label-position="top"
      />
      <elm-table
        border
        @pageChange="getTableList"
        :columns="columns"
        :data="tableData"
        :total="total"
        :listQuery.sync="params"
        :queryParams="GLOBAL.queryField"
        :highlight-current-row="false"
        v-if="columns.length"
        row-key="id"
        @selection-change="handleSelectionChange"
        ref="multipleTable"
      />
    </div>
    <span slot="footer" class="flex-center">
      <el-button @click="dialogVisible = false">取 消</el-button>
      <el-button type="primary" @click="handleClick('save')">确 定</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { useProject } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { QUERY_DATA } from '@/store/Enums';
  import { RULES, FIELD_LIST, ROOM_COLUMNS, CAR_COLUMNS } from '../constant/linkFields.js';
  import { linkObjectList, saveLinkObject } from '../service/interactors.js';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        return '收费类别关联';
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          chargeObjectList: [],
        },
        form: {
          productName: '',
          productId: '',
          code: '',
          projectName: '',
          projectId: '',
          chargeObjectIds: [],
        },
        formData: {
          ref: null,
          rules: RULES,
          fieldList: FIELD_LIST,
        },
        columns: [],
        tableData: [],
        total: 0,
        params: QUERY_DATA,
      };
    },
    async created() {
      // TODO: 关联对象数据字段只要规划房间/专有产权车位数据
      const chargeObjectList = await useDictionary('SPTPE');
      this.listTypeInfo.chargeObjectList = {
        PLANHOUSE: chargeObjectList.PLANHOUSE,
        EXCLUSIVELOT: chargeObjectList.EXCLUSIVELOT,
      };
      const { projectId, projectName } = await useProject();
      this.form = {
        ...this.form,
        projectId,
        projectName,
        productName: `${this.updateRow.categoryName},${this.updateRow.name}`,
        productId: this.updateRow.id,
        code: this.updateRow.code,
        resolve: this.updateRow.resolve,
      };
    },
    methods: {
      async getTableList() {
        const data = await linkObjectList({ ...this.form, ...this.params });
        this.total = data.total;
        this.tableData = data.records;
        this.$nextTick(() => {
          this.$refs.multipleTable.clearSelection();
          setTimeout(() => {
            this.tableData.forEach((row) => {
              if (row.isRelation) {
                this.$refs.multipleTable.toggleRowSelection(row, true);
              }
            });
          }, 100);
        });
      },
      handleSelectionChange(rows) {
        this.form.chargeObjectIds = rows.map((i) => i.chargeObjectId);
      },
      /**
       * @handleEvent 处理表单change事件
       * @handleClick 处理表单点击事件
       */
      handleEvent(ev, value) {
        if (ev === 'chargeObject') {
          this.columns = value === 'PLANHOUSE' ? [...ROOM_COLUMNS] : [...CAR_COLUMNS];
          this.getTableList();
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            if (!this.form.chargeObjectIds.length) return this.$message.error('您未勾选关联对象详情信息，请先选择！  ');
            await this.formData.ref.validate();
            await saveLinkObject(this.form, this.updateRow);
            this.$emit('input', false);
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style>
  .link-dialog {
    padding: 0px 30px 10px 30px;
  }
</style>
