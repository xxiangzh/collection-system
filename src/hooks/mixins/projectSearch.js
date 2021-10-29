import { useSearch } from '@/hooks/event/useSearch';
import { useProjectList } from '@/hooks/event/useProject';
import { mapActions } from 'vuex';

export default {
  data() {
    return {
      projectSearchFields: [
        {
          label: '公司',
          value: 'companyId',
          type: 'select',
          list: 'companyList',
          hidden: true,
          event: 'companyList',
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            clearable: true,
          },
        },
        {
          label: '城市',
          value: 'cityCodes',
          type: 'slot',
          hidden: true,
        },
        {
          label: '项管中心',
          value: 'masterOrgId',
          type: 'select',
          event: 'projectManageList',
          list: 'projectManageList',
          hidden: true,
          defaultProps: {
            label: 'label',
            value: 'value',
          },
          el: {
            clearable: true,
          },
        },
        {
          label: '物业项目',
          value: 'projectId',
          type: 'select',
          list: 'projectList',
          defaultProps: {
            label: 'label',
            value: 'value',
          },
        },
      ],
      projectSearchList: {
        companyList: [],
        cityList: [],
        projectManageList: [],
        projectList: [],
      },
      projectSearchData: {
        companyId: null,
        cityCodes: '',
        masterOrgId: null,
        projectId: '',
      },
      alias: {
        cityCodes: 'cityCodes',
      },
    };
  },
  methods: {
    ...mapActions('selects', ['getSelectData']),
    async projectInit() {
      // 请求ProjectList数据
      const { projectId, projectList } = await useProjectList(this.formData.data);
      this.listTypeInfo.projectList = projectList;
      this.formData.data.projectId = projectId;
      await useSearch(this.formData.data);

      // 公司项管中心数据
      this.listTypeInfo.companyList = await this.getSelectData({ apiName: 'companyList' });
      this.listTypeInfo.projectManageList = await this.getSelectData({ apiName: 'projectManageList' });
    },
    handleCityChange(val) {
      this.formData.data.cityCode = val.cityCode;
      this.handleSearchChange('cityList');
    },
    async handleSearchChange(ev) {
      switch (ev) {
        case 'companyList':
        case 'cityList':
        case 'projectManageList':
          const { projectId, projectList } = await useProjectList(this.formData.data);
          this.listTypeInfo.projectList = projectList;
          this.formData.data.projectId = projectId;
          break;
        default:
          break;
      }
    },
  },
};
