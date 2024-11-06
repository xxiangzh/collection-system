<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    @init="init"
    ref="search"
  >
    <template #form-productIdList>
      <el-cascader
        v-model="formData.data.productIdList"
        :options="listTypeInfo.productSelectList"
        :props="productListProps"
        collapse-tags
        clearable
        placeholder="请选择收费项"
      >
        <template slot-scope="{ node, data }">
          {{ (node && node.level) > 1 ? `${data.code ? `(${data.code}) ` : ''}${data.name}` : data.name }}
        </template>
      </el-cascader>
    </template>
  </search-form-prefix>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { customerStatusList } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    data() {
      return {
        productListProps: {
          multiple: true,
          children: 'products',
          label: 'name',
          value: 'id',
          emitPath: false,
        },

        listTypeInfo: {
          buildingsList: [],
          productSelectList: [],
          customerStatusList,
        },
        formData: {
          ref: null,
          data: {
            chargeObjectName: '',
            buildingIdList: [],
            productIdList: [],
          },
          fieldList: [
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入楼栋/房号/公区',
              },
            },
            {
              label: '应收月份',
              value: 'receivableMonth',
              type: 'date',
              el: {
                type: 'month',
                clearable: true,
                'value-format': 'yyyy-MM',
              },
            },
            {
              label: '楼栋单元',
              value: 'buildingIdList',
              type: 'select',
              list: 'buildingsList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
                multiple: true,
                'collapse-tags': true,
              },
            },
            {
              label: '收费项',
              value: 'productIdList',
              type: 'slot',
              slotName: 'form-productIdList',
              hidden: true,
            },
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '业主名称',
              value: 'ownerName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '业主状态',
              value: 'ownerStatus',
              type: 'select',
              list: 'customerStatusList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
          ],
        },
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      handleEvent(ev, value) {
        if (ev === 'projectId') {
          this.getSelect(value);
        }
      },

      // 获取下拉框数据
      async getSelect(projectId) {
        const [productSelectList, buildingsList] = await Promise.all([
          this.getSelectData({
            apiName: 'feeCategoriesProducts',
            params: {
              projectId,
              orderBuzCode: '01,02',
            },
            keepRest: true,
            format: false,
          }),
          this.getSelectData({
            apiName: 'buildingsList',
            params: { projectId },
            keepRest: true,
          }),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, productSelectList, buildingsList };
        // 重置参数
        this.formData.data = {
          ...this.formData.data,
          productIdList: [],
          buildingIdList: [],
        };
      },
      init() {
        this.getSelect(useProject().projectId);
      },
    },
  };
</script>
