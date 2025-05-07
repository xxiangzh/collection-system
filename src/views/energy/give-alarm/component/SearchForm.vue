<template>
  <search-form-prefix
    ref="search"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    @reset="reset"
    resetSearchFields
    :initSearch="false"
    :initProjectList="false"
    :noInitParams="noInitParamsFinal"
    @handleResult="handleResult"
  >
  </search-form-prefix>
</template>

<script>
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/searchFields';
  // import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'SearchForm',
    props: {
      data: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        listTypeInfo: {
          meterTypeList: [
            // 业务类型：1户表 2缴费 3公区 4分摊
            { label: '收费（户表）', value: 1 },
            { label: '非收费（支付表）', value: 2 },
            { label: '非收费（公区）', value: 3 },
            { label: '收费（分摊）', value: 4 },
          ],
          subMeterTypeList: [
            { label: '电表', value: 'ELECTRICITY' },
            { label: '水表', value: 'WATER' },
            { label: '燃气表', value: 'GAS' },
          ],
          buildingsList: [],
          stateTypeList: [
            { label: '未抄表', value: -1 },
            { label: '待复核', value: 0 },
            { label: '待生成应收', value: 1 },
            { label: '已生成应收', value: 2 },
            { label: '反冲待复核', value: 3 },
            { label: '已完成', value: 4 },
          ],
          feeList: [],
        },
        formData: {
          ref: null,
          data: this.data,
          fieldList: FIELD_LIST,
        },
        noInitParams: {},
      };
    },
    computed: {
      noInitParamsFinal() {
        return {
          ...this.noInitParams,
          meterType: this.data.meterType,
          state: this.data.state,
        };
      },
    },
    async created() {
      // useDictionary('METTP').then((data) => {
      //   this.listTypeInfo.meterTypeList = data;
      // });
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      init() {
        this.handleResult();
        this.getSelect(useProject().projectId);
      },
      reset() {
        this.getFeeList();
      },
      handleResult() {
        this.noInitParams = { projectId: this.data.projectId };
        useProject('set', this.data.projectId);
      },
      async getSelect(projectId) {
        const [buildingsList] = await Promise.all([
          this.getSelectData({
            apiName: 'buildingsList',
            params: { projectId },
          }),
          this.getFeeList(),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, buildingsList };
      },
      // 收费项
      async getFeeList() {
        this.listTypeInfo.feeList = await this.getSelectData({
          apiName: 'relationRoomFeeList',
          params: {
            projectId: this.formData.data.projectId || useProject().projectId,
            buildingIdList: this.formData.data.buildingId ? [this.formData.data.buildingId] : [],
          },
          alias: { label: 'name', value: 'id' },
        });
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.formData.data.buildingId = null;
            this.formData.data.productId = null;
            this.getSelect(val);
            break;
          case 'buildingId':
            this.formData.data.buildingId = val || null;
            this.formData.data.productId = null;
            this.getFeeList();
            break;
          case 'createTime':
            this.formData.data.createTimeStart = val ? val[0] : '';
            this.formData.data.createTimeEnd = val ? val[1] : '';
            break;
          case 'updateTime':
            this.formData.data.updateTimeStart = val ? val[0] : '';
            this.formData.data.updateTimeEnd = val ? val[1] : '';
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped></style>
