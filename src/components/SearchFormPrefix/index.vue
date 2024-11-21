<template>
  <search-layout :data="fieldAllList" @getFormFields="(data) => (formData.fieldList = data)" @handleClick="handleClick">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfoList"
      @handleEvent="handleEvent"
      inline
      :label-width="labelWidth"
    >
      <template #[item.slotName] v-for="item in formData.fieldList.filter((i) => i.type === 'slot')">
        <slot :name="item.slotName" />
      </template>
    </elm-form>
  </search-layout>
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchLayout from '@/components/SearchLayout/index.vue';
  import { useProject, useProjectList } from '@/hooks/event/useProject';
  import { useSearch, resetSearch } from '@/hooks/event/useSearch';
  import { deepClone } from '@/utils/util';

  export default {
    name: 'SearchForm',
    components: {
      SearchLayout,
    },
    props: {
      fieldList: {
        // 页面组件传来的表单项
        type: Array,
        default: () => [],
      },
      data: {
        // 页面组件传来的默认值
        type: Object,
        default: () => {},
      },
      listTypeInfo: {
        type: Object,
        default: () => {},
      },
      labelWidth: {
        type: String,
        default: 'initial',
      },
      initSearch: {
        // 是否一进页面就搜索
        type: Boolean,
        default: true,
      },
      initProjectId: {
        // 是否初始化物业项目，true时不默认项目
        type: Boolean,
        default: false,
      },
      resetSearchFields: {
        // 用于重置表单项，不需要组件内的固定表单项时配置为true
        type: Boolean,
        default: false,
      },
      noInitParams: {
        // 用于在重置初始化参数之后，恢复需要默认的参数值
        type: Object,
        default: () => {
          return {};
        },
      },
      initProjectList: {
        // 是否初始化物业项目列表
        type: Boolean,
        default: true,
      },
      projectMultiKey: {
        type: String,
        default: '',
      },
      showCity: {
        type: Boolean,
        default: true,
      },
    },
    data() {
      return {
        fieldAllList: [],
        listTypeInfoList: {
          cityList: {},
          projectList: [],
        },
        formData: {
          ref: null,
          data: {
            cityCode: '',
            projectId: '',
            cityList: [],
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [],
        },
        initParams: {}, // 初始化查询参数
        tableData: {},
        FIELD_LIST: [
          {
            show: this.showCity,
            label: '所在城市',
            value: 'cityList',
            type: 'select',
            event: 'cityList',
            list: 'cityList',
            defaultProps: {
              label: 'label',
              value: 'value',
            },
            el: {
              clearable: true,
              placeholder: '请选择',
              style: { width: '165px' },
              multiple: true,
              'collapse-tags': true,
              tagMaxWidth: '82px',
            },
          },
          {
            label: '物业项目',
            value: this.projectMultiKey || 'projectId',
            type: 'select',
            list: 'projectList',
            event: 'projectId',
            defaultProps: {
              label: 'label',
              value: 'value',
            },
            el: {
              filterable: true,
              multiple: Boolean(this.projectMultiKey),
              clearable: Boolean(this.projectMultiKey),
              'collapse-tags': true,
            },
          },
        ],
      };
    },
    async created() {
      if (this.projectMultiKey) {
        this.$set(this.formData.data, this.projectMultiKey, []);
      }
      // 拼接默认表单项initFields与页面组件传过来的表单项fieldList
      this.fieldAllList = [...this.initFields, ...this.fieldList];

      this.listTypeInfoList = { ...this.listTypeInfoList, ...this.listTypeInfo };
      this.fieldList.forEach((item) => {
        // 若页面组件没传初始值，则遍历表单项进行初始值赋值，默认为空。
        // 如需默认初始值，请在页面组件添加，亦或通过ref传入该组件
        if (!Object.prototype.hasOwnProperty.call(this.data, item.value)) {
          this.$set(this.formData.data, item.value, '');
        }
      });
      // 备份初始值
      this.initParams = deepClone(this.formData.data);
      await this.init();
    },
    computed: {
      initFields() {
        return this.resetSearchFields ? [] : this.FIELD_LIST;
      },
    },
    watch: {
      listTypeInfo: {
        handler() {
          this.listTypeInfoList = { ...this.listTypeInfoList, ...this.listTypeInfo };
        },
        deep: true,
      },
      data: {
        handler(val) {
          if (val) {
            this.$set(val, 'cityCode', this.formData.data.cityCode);
            this.$set(val, 'projectId', this.formData.data.projectId);
            this.formData.data = val;
          }
        },
        deep: true,
        immediate: true,
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        if (this.initProjectList) {
          // 项目列表
          const { projectId, projectList } = await this.useProjectList(this.formData.data);
          this.listTypeInfoList.projectList = projectList;

          // initProjectId 项目需要清除图标并无默认值
          this.fieldAllList = this.fieldAllList.map((item) => {
            if (item.value === 'projectId') item.el.clearable = this.initProjectId;
            return item;
          });
          if (this.projectMultiKey) {
            this.formData.data[this.projectMultiKey] = this.initProjectId ? [] : [projectId];
          } else {
            this.formData.data.projectId = this.initProjectId ? '' : projectId;
          }
        }
        if (this.initSearch) {
          this.tableData = await useSearch(this.formData.data);
          this.$emit('init', this.tableData);
        } else {
          // 不在组件里进行搜索
          await this.$store.commit(`common/SET_SEARCH_KEYS`, this.formData.data);
        }
        // 城市列表
        if (this.initProjectList) {
          const cityList = await this.getSelectData({
            apiName: 'listCitiesByCurrentEmployee',
            alias: { label: 'text', value: 'code' },
          });
          this.listTypeInfoList.cityList = cityList;
        }
        // 公司列表-项管中心-暂时注掉
        // this.listTypeInfoList.companyList = await this.getSelectData({ apiName: 'companyList' });
        // this.listTypeInfoList.projectManageList = await this.getSelectData({ apiName: 'projectManageList' });
      },
      async handleEvent(ev, val) {
        this.$emit('handleEvent', ev, val);
        switch (ev) {
          case 'companyList':
          case 'cityList':
          case 'projectManageList':
            const { projectId, projectList } = await this.useProjectList(this.formData.data);
            this.listTypeInfoList.projectList = projectList;
            if (this.projectMultiKey) {
              if (ev === 'cityList') {
                this.formData.data[this.projectMultiKey] = [];
              } else {
                this.formData.data[this.projectMultiKey] = this.initProjectId ? [] : [projectId];
              }
            } else {
              this.formData.data.projectId = this.initProjectId ? '' : projectId;
            }
            // this.formData.data.projectId = projectId;
            break;
          default:
            break;
        }
      },
      async handleClick(evName, val = {}) {
        switch (evName) {
          case 'search':
            // 查询并设置project
            const data = await useSearch(Object.values(val)?.length > 0 ? { ...this.formData.data, ...val } : this.formData.data);
            if (this.initProjectList) {
              useProject('set', this.formData.data.projectId);
            }
            this.$emit('handleResult', data);
            break;
          case 'reset':
            // 重置
            await this.formData.ref.resetFields();
            this.$emit('reset');
            // 重置一些没有挂在form组件里的属性（例如时间可能会被分成开始时间、结束时间，resetFields无法重置这个开始时间、结束时间）
            // 若需要清除的属性没初始化（即不在initParams中，例如没初始化开始时间、结束时间）
            // 则需在页面组件通过ref方式重置该组件对应属性
            Object.keys(this.formData.data).forEach((key) => {
              this.formData.data[key] = this.initParams[key];
            });
            // 恢复需要保留的参数noInitParams
            Object.keys(this.noInitParams).forEach((key) => {
              this.formData.data[key] = this.noInitParams[key];
            });
            const result = await resetSearch(
              this.formData.data,
              !this.initProjectList || this.initProjectId || Boolean(this.projectMultiKey)
            );
            // 重置城市-重新请求项目数据
            if (this.initProjectList) {
              const { projectList } = await this.useProjectList({});
              this.listTypeInfoList.projectList = projectList;
            }
            this.$emit('handleResult', result); // 获取查询结果
            break;
          default:
            break;
        }
      },
      useProjectList(data) {
        return useProjectList({
          cityCode: data.cityCode,
          cityList: data.cityList,
        });
      },
    },
  };
</script>
