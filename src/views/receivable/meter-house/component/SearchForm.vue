<template>
  <search-layout :data="fieldAllList" @getFormFields="(data) => (formData.fieldList = data)">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeList"
      :btnList="formData.btnList"
      @handleEvent="handleEvent"
      @handleClick="handleClick"
      inline
      label-width="80px"
    >
    </elm-form>
  </search-layout>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import { useProject, useProjectList } from '@/hooks/event/useProject';
  import { useSearch, resetSearch } from '@/hooks/event/useSearch';
  import { FIELD_LIST } from '@/components/SearchFormPrefix/searchFields';
  import dayjs from 'dayjs';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
    },
    props: {
      status: {
        type: String,
      },
    },
    data() {
      return {
        fieldAllList: [],
        listTypeList: {
          cityList: [],
          projectList: [],
          buildingsList: [],
          feeList: [],
        },
        formData: {
          ref: null,
          data: {
            cityCode: '',
            projectId: '',
            buildingId: '',
            roomNo: '',
            readingStatus: '',
            productId: '',
            receivableMonth: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [],
        },
      };
    },
    created() {
      this.formData.data.receivableMonth = dayjs().format('YYYY-MM');
      this.fieldAllList = [
        ...FIELD_LIST,
        ...[
          {
            label: '楼栋单元',
            value: 'buildingId',
            type: 'select',
            list: 'buildingsList',
            defaultProps: {
              label: 'label',
              value: 'value',
            },
            el: {
              clearable: true,
              filterable: true,
            },
          },
          {
            label: '房间号',
            value: 'roomNo',
            type: 'input',
            el: {
              clearable: true,
            },
          },
          {
            label: '收费项',
            value: 'productId',
            type: 'select',
            list: 'feeList',
            defaultProps: {
              label: 'label',
              value: 'value',
            },
            el: {
              filterable: true,
            },
          },
          {
            label: '应收月份',
            value: 'receivableMonth',
            type: 'date',
            el: {
              type: 'month',
              clearable: false,
              'value-format': 'yyyy-MM',
            },
          },
        ],
        {
          type: 'button',
          className: 'form-item--btns',
        },
      ];
      this.init();
    },

    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        // 项目列表
        const { projectId, projectList } = await useProjectList(this.formData.data);
        this.listTypeList.projectList = projectList;
        this.formData.data.projectId = projectId;
        await this.getFeeList('immediate');
        this.getBuildingsList();
        // 城市列表
        this.listTypeList.cityList = await this.getSelectData({
          apiName: 'listCitiesByCurrentEmployee',
          alias: { label: 'text', value: 'code' },
        });
      },
      async handleEvent(ev) {
        switch (ev) {
          case 'companyList':
          case 'cityList':
          case 'projectManageList':
            const { projectId, projectList } = await useProjectList(this.formData.data);
            this.listTypeList.projectList = projectList;
            this.formData.data.projectId = projectId;
            break;
          case 'projectId':
            await this.getFeeList();
            this.getBuildingsList();
            break;
          default:
            break;
        }
      },
      // 房屋楼栋
      async getBuildingsList() {
        this.listTypeList.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: this.formData.data.projectId },
          keepRest: true,
          alias: { label: ['name', 'unitName'], value: 'id' },
        });
      },
      // 收费项
      async getFeeList(key) {
        this.listTypeList.feeList = await this.getSelectData({
          apiName: 'meterfeeList',
          params: { projectId: this.formData.data.projectId },
          alias: { label: 'productName', value: 'productId' },
        });
        // 收费项默认第一个
        const feeIds = Object.keys(this.listTypeList.feeList);

        const productId = sessionStorage.getItem('productId');
        if (productId) {
          this.formData.data.productId = productId;
        } else {
          this.formData.data.productId = feeIds.length ? feeIds[0] : '';
          sessionStorage.setItem('productId', this.formData.data.productId);
        }

        if (!this.formData.data.productId) return false;
        if (key === 'immediate') useSearch(this.formData.data);
      },
      async handleClick(evName) {
        if (!this.formData.data.productId)
          return this.$message.error('该物业项目的收费对象暂无关联按户表走表计算的常规收费项，请您先关联！');
        switch (evName) {
          case 'search':
            // 查询并设置project
            useSearch(this.formData.data);
            useProject('set', this.formData.data.projectId);
            this.$emit('search', this.formData.data);
            break;
          case 'reset':
            // 重置
            await this.formData.ref.resetFields();
            this.formData.data.readingStatus = this.status;
            this.formData.data.productId = sessionStorage.getItem('productId');
            resetSearch(this.formData.data);
            this.$emit('reset', this.formData.data);
            break;
          default:
            break;
        }
      },
      getFormData() {
        return this.formData.data;
      },
    },
    watch: {
      status: {
        handler(val) {
          this.formData.data.readingStatus = val;
        },
        immediate: true,
      },
    },
    destroyed() {
      sessionStorage.removeItem('productId');
    },
  };
</script>
