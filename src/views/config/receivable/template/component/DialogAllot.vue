<template>
  <el-dialog
    title="分配模板"
    lock-scroll
    class="dialog-allot-template"
    width="600px"
    top="5vh"
    :visible.sync="visible"
    @close="$emit('input', false)"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfoList"
      :btnList="formData.btnList"
      @handleClick="getTableDataFn"
      inline
      labelWidth="auto"
    />
    <el-transfer
      v-model="relationList"
      :data="unRelationList"
      :titles="['未分配项目', '已分配项目']"
      :props="{
        key: 'id',
        label: 'name',
        disabled: 'isRelationOther',
      }"
      :render-content="renderFunc"
    ></el-transfer>
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick>确 认</el-button>
      <el-button @click="$emit('input', false)">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { getProjectList, handleDistribution } from '../service/interactors';

  export default {
    name: 'DialogForm',
    props: {
      id: {
        type: [String, Number],
        default: '',
      },
    },
    data() {
      return {
        visible: true,
        isLoading: false,
        selection: [],
        listTypeInfoList: {},
        formData: {
          ref: null,
          data: {
            // projectName: '',
          },
          rules: {},
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: [
            {
              label: '物业项目',
              value: 'name',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
        },
        relationList: [], // 初始右边数值
        unRelationList: [], // 初始左边数值

        renderFunc(h, option) {
          console.log(h, 'h');
          const styleSearch = { color: 'red' };
          const styleUnSearch = {};
          return <span style={option.isSort ? styleSearch : styleUnSearch}>{option.name}</span>;
        },
        tableData: [],
        columns: [
          {
            type: 'selection',
            selectable: (row) => !row.isRelationOther,
          },
          {
            label: '物业项目',
            prop: 'name',
            showOverflowTooltip: true,
          },
        ],
      };
    },
    async mounted() {
      this.formData.data = { ...this.formData.data, id: this.id };
      this.getTableDataFn();
    },
    methods: {
      async getTableDataFn() {
        this.isLoading = true;
        const unRelationList = await getProjectList(this.formData.data);
        const relationList = unRelationList.filter((el) => el.isRelation).map((el) => el.id);
        if (this.formData.data.name) {
          this.handleSearchData(unRelationList);
        } else {
          [this.relationList, this.unRelationList] = [relationList, unRelationList]; // 直接赋值给 this.unRelationList 会导致右边数据不更新
        }
        this.isLoading = false;
      },

      // 将搜索到的数据进行置顶并标红
      handleSearchData(data) {
        const ids = data.map((el) => el.id);
        this.unRelationList = this.unRelationList.map((el) => {
          if (ids.includes(el.id)) {
            el.isSort = 1;
            this.$set(el, 'isSort', 1);
          } else {
            el.isSort = 0;
          }
          return el;
        });
        this.handleSort();
      },

      // 排序
      handleSort() {
        this.unRelationList.sort((a, b) => {
          if (a.isSort > b.isSort) {
            return -1;
          }
          if (a.isSort < b.isSort) {
            return 1;
          }
          return 0;
        });
        this.unRelationList = JSON.parse(JSON.stringify(this.unRelationList));
      },

      async handleClick(evName) {
        switch (evName) {
          case 'save':
            const params = {
              id: this.id,
              projectIds: this.relationList,
            };
            await handleDistribution(params);
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss">
  .dialog-allot-template {
    .el-transfer-panel__body {
      height: 400px;
    }
    .el-transfer-panel__list {
      height: 400px;
    }
  }
</style>
