<template>
  <div class="el_form_wrap">
    <el-form inline size="small" label-width="80px">
      <el-form-item label="所在城市">
        <el-select v-model="cityCode" filterable clearable placeholder="请选择所在城市" @change="cityChange">
          <el-option v-for="item in cityList" :key="item.value" :value="item.value" :label="item.label"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item label="物业项目">
        <el-select v-model="projectId" filterable placeholder="请选择物业项目">
          <el-option v-for="item in projectList" :key="item.value" :value="item.value" :label="item.label"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="updateTable('query')">查询</el-button>
        <el-button type="default" @click="updateTable('reset')">重置</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProjectList } from '@/hooks/event/useProject';

  export default {
    data() {
      return {
        cityCode: '',
        projectId: '',
        cityList: [],
        projectList: [],
      };
    },
    created() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        const list = await this.getSelectData({
          apiName: 'listCitiesByCurrentEmployee',
          alias: { label: 'text', value: 'code' },
        });
        this.cityList = [];
        Object.values(list).forEach((item) => {
          this.cityList.push(item);
        });
        const { projectList, projectId } = await useProjectList({});
        Object.values(projectList).forEach((item) => {
          this.projectList.push(item);
        });
        this.projectId = Number(projectId);
        this.$emit('init', projectId);
      },
      async cityChange(val) {
        const obj = {
          cityCode: val,
          cityCodes: val,
          projectId: '',
        };
        const { projectList } = await useProjectList(obj);
        this.projectList = [];
        Object.values(projectList).forEach((item) => {
          this.projectList.push(item);
        });
        if (val) {
          this.projectId = this.projectList.at(0).value;
        }
      },
      updateTable(type) {
        type === 'reset' && (this.cityCode = '');
        this.cityChange();
        const obj = {
          type,
          cityCode: this.cityCode,
          projectId: this.projectId,
        };
        this.$emit('updateData', obj);
      },
    },
  };
</script>
