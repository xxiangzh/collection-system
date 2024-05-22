<template>
  <div class="table" v-loading="isLoading">
    <div style="margin-bottom: 10px">
      <el-button v-if="!isEdit" type="primary" @click="isEdit = true" v-permission="'UPDATE'" :disabled="tableData.length === 0"
        >修改</el-button
      >
      <div v-else>
        <el-button type="primary" @click="handleSave">保存</el-button>
        <el-button @click="cancel">取消</el-button>
      </div>
    </div>
    <elm-vxe-table
      border
      @pageChange="getTableData"
      :columns="columns"
      :data="tableData"
      :total="total"
      :listQuery.sync="params"
      :queryParams="GLOBAL.queryField"
      :highlight-current-row="false"
      max-height="633"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions, mapState } from 'vuex';
  import { SET_QUERY } from '@/store/mutation-types/common';
  import { deepClone } from '@/utils/util';
  import { COLUMNS } from '../constant/columns';
  import Api from '../service/api';

  export default {
    name: 'PageTable',
    computed: {
      ...mapState({
        total: (state) => state.table.total,
        isLoading: (state) => state.common.isLoading,
      }),
      tableData: {
        get() {
          return this.$store.state.table.tableData;
        },
        set(v) {
          this.$store.commit('table/SET_TABLE_DATA', v);
        },
      },
      params: {
        get() {
          return this.$store.state.common.tableQuery;
        },
        set(value) {
          this.$store.commit(`common/${SET_QUERY}`, value);
        },
      },
    },
    data() {
      return {
        isEdit: false,
        CLONE_DATA: [],
        columns: COLUMNS,
      };
    },
    watch: {
      isEdit(val) {
        if (val) {
          this.CLONE_DATA = deepClone(this.tableData);
          this.tableData = this.tableData.map((item) => {
            return { ...item, isEdit: val };
          });
        }
      },
      '$store.state.common.tableQuery': {
        handler() {
          this.isEdit = false;
        },
        deep: true,
      },
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      cancel() {
        this.tableData = deepClone(this.CLONE_DATA);
        this.isEdit = false;
      },
      async handleSave() {
        await Api.baseApi(this.tableData, 'ruleSave');
        this.tableData = this.tableData.map((item) => {
          return { ...item, isEdit: false };
        });
        this.getTableData();
        this.isEdit = false;
      },
    },
  };
</script>
