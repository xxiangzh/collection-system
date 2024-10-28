<template>
  <elm-form
    :ref-obj.sync="formData.ref"
    :data="formData.data"
    :field-list="formData.fieldList"
    :rules="formData.rules"
    :list-type-info="listTypeInfo"
    :btnList="formData.btnList"
    inline
    label-position="left"
    label-width="auto"
    @handleClick="handleClick"
    class="search-form"
  >
    <template slot="form-endDate">
      <div>
        <el-date-picker
          v-model="formData.data.endDateStart"
          clearable
          type="date"
          placeholder="范围开始时间"
          value-format="yyyy-MM-dd"
          :picker-options="{
            disabledDate: (time) => {
              return formData.data.endDateEnd ? time.getTime() > new Date(`${formData.data.endDateEnd}`).getTime() : false;
            },
          }"
          :style="{ width: '140px' }"
        >
        </el-date-picker>
        -
        <el-date-picker
          v-model="formData.data.endDateEnd"
          clearable
          type="date"
          placeholder="范围结束时间"
          value-format="yyyy-MM-dd"
          :picker-options="{
            disabledDate: (time) => {
              return formData.data.endDateStart ? time.getTime() < new Date(`${formData.data.endDateStart}`).getTime() : false;
            },
          }"
          :style="{ width: '140px' }"
        >
        </el-date-picker>
      </div>
    </template>
  </elm-form>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { OR } from '@/enums/commonEnum';

  export default {
    data() {
      return {
        listTypeInfo: {
          orList: OR,
          buildingsList: [],
        },
        formData: {
          ref: null,
          data: {
            buildingId: '',
            chargeObjectName: '',
            withEndTimeFlag: '',
            endDate: [],
            endDateStart: '',
            endDateEnd: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [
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
                // multiple: true,
                // 'collapse-tags': true,
              },
            },
            {
              label: '房间号',
              value: 'chargeObjectName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '是否设置结束时间',
              value: 'withEndTimeFlag',
              type: 'select',
              list: 'orList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '结束时间范围',
              type: 'slot',
              value: 'endDate',
            },
            {
              type: 'button',
              className: 'form-item--btns',
            },
          ],
        },
      };
    },
    async created() {
      const [buildingsList] = await Promise.all([
        this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: useProject().projectId },
        }),
      ]);
      this.listTypeInfo = { ...this.listTypeInfo, buildingsList };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async handleClick(evName) {
        switch (evName) {
          case 'search':
            this.getTableList();
            break;
          case 'reset':
            this.formData.data.endDateStart = '';
            this.formData.data.endDateEnd = '';
            await this.formData.ref.resetFields();
            this.getTableList();
            break;
          default:
            break;
        }
      },
      getTableList() {
        this.$emit('update', this.formData.data);
      },
    },
  };
</script>

<style lang="scss" scoped>
  .search-form::v-deep .el-form-item__label-wrap {
    margin-left: 0 !important;
  }
</style>
