<template>
  <!-- TODO: 场景特殊，后续再考虑优化为使用 search-form-prefix -->
  <search-layout :data="fieldAllList" @getFormFields="(data) => (formData.fieldList = data)" @handleClick="handleClick">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeList"
      @handleEvent="handleEvent"
      inline
      label-width="initial"
    >
    </elm-form>
  </search-layout>
</template>

<script>
  import { mapActions } from 'vuex';
  import dayjs from 'dayjs';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import { useProject, useProjectList } from '@/hooks/event/useProject';
  import { useSearch } from '@/hooks/event/useSearch';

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
        isInit: true,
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
            buildingIdList: [],
            roomNo: '',
            readingStatus: '',
            productId: '',
            receivableMonth: '',
            productName: '',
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
        {
          label: '所在城市',
          value: 'cityCode',
          type: 'select',
          event: 'cityList',
          list: 'cityList',
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            placeholder: '请选择',
            style: { width: '120px' },
            clearable: true,
          },
        },
        {
          label: '物业项目',
          value: 'projectId',
          type: 'select',
          list: 'projectList',
          event: 'projectId',
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            filterable: true,
          },
        },
        {
          label: '收费项',
          value: 'productId',
          type: 'select',
          event: 'productId',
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
        {
          label: '楼栋单元',
          value: 'buildingIdList',
          type: 'select',
          list: 'buildingsList',
          event: 'buildingIdList',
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
          label: '房间号',
          value: 'roomNo',
          type: 'input',
          hidden: true,
          el: {
            clearable: true,
          },
        },
        {
          label: '门牌号',
          value: 'streetNo',
          type: 'input',
          hidden: true,
          el: {
            clearable: true,
          },
        },
        {
          type: 'button',
          className: 'form-item--btns',
        },
      ];
      this.init();
      this.isInit = false;
    },

    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        // 项目列表
        const { projectId, projectList } = await useProjectList(this.formData.data);
        this.listTypeList.projectList = projectList;
        this.formData.data.projectId = projectId;

        // 收费项
        await this.getFeeList();
        if (this.formData.data.productId) {
          useSearch(this.formData.data);
        }

        // 楼栋
        this.getBuildingsList();

        // 城市列表
        this.listTypeList.cityList = await this.getSelectData({
          apiName: 'listCitiesByCurrentEmployee',
          alias: { label: 'text', value: 'code' },
        });
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'companyList':
          case 'cityList':
          case 'projectManageList':
            const { projectId, projectList } = await useProjectList(this.formData.data);
            this.listTypeList.projectList = projectList;
            this.formData.data.projectId = projectId;
            await this.getFeeList();
            this.getBuildingsList();
            break;
          case 'projectId':
            await this.getFeeList();
            this.getBuildingsList();
            break;
          case 'buildingIdList':
            await this.getFeeList();
            break;
          case 'productId':
            this.formData.data.productName = this.listTypeList.feeList[val].label;
            break;
          default:
            break;
        }
      },
      // 房屋楼栋
      async getBuildingsList() {
        this.formData.data.buildingIdList = [];
        this.listTypeList.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: this.formData.data.projectId },
          keepRest: true,
        });
      },
      // 收费项
      async getFeeList() {
        if (!this.formData.data.projectId) return;
        return new Promise(async (resolve) => {
          this.listTypeList.feeList = await this.getSelectData({
            apiName: 'relationRoomFeeList',
            params: { projectId: this.formData.data.projectId, buildingIdList: this.formData.data.buildingIdList },
            alias: { label: 'name', value: 'id' },
          });
          // 收费项默认第一个
          const feeIds = Object.keys(this.listTypeList.feeList);
          !feeIds.includes(this.formData.data.productId) && (this.formData.data.productId = feeIds.length ? feeIds[0] : '');
          this.handleEvent('productId', this.formData.data.productId);
          resolve(true);
        });
      },
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            // if (!this.formData.data.productId)
            //   return this.$message.error('该物业项目的计费对象暂无关联按户表走表计算的常规收费项，请您先关联！');
            // 查询并设置project
            useSearch(this.formData.data);
            useProject('set', this.formData.data.projectId);
            this.$emit('search', this.formData.data);
            break;
          case 'reset':
            const { projectList } = await useProjectList({});
            this.listTypeList.projectList = projectList;
            // 重置
            this.formData.data.cityCode = '';
            this.formData.data.buildingIdList = [];
            this.formData.data.roomNo = '';
            // this.formData.data.productId = '';
            this.formData.data.streetNo = '';
            await this.getFeeList();
            useSearch(this.formData.data);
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
          if (this.isInit === false) {
            this.handleClick('search');
          }
        },
        immediate: true,
      },
    },
  };
</script>
