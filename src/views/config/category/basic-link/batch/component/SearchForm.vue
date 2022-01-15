<template>
  <el-form :label-position="labelPosition" label-width="120px" :model="form" size="small">
    <el-form-item label="楼栋单元">
      <el-select v-model="form.buildingId" placeholder="请选择楼栋单元" clearable filterable :style="{ width: '100%' }">
        <el-option
          :label="item.label"
          :value="item.value"
          v-for="item in listTypeInfo.buildingsList"
          :key="item.value"
        ></el-option>
      </el-select>
    </el-form-item>
    <!-- <el-form-item label="收费项">
      <el-select v-model="form.productId" placeholder="请选择收费项" clearable filterable :style="{ width: '100%' }">
        <el-option :label="item.label" :value="item.value" v-for="item in listTypeInfo.feeTypeList" :key="item.value"></el-option>
      </el-select>
    </el-form-item> -->
    <el-form-item label="房屋类型">
      <el-select v-model="form.chargeObjectType" placeholder="请选择房屋类型" :style="{ width: '100%' }">
        <el-option
          :label="item.label"
          :value="item.value"
          v-for="item in listTypeInfo.roomTypeList"
          :key="item.value"
        ></el-option>
      </el-select>
    </el-form-item>
    <el-row :gutter="12">
      <el-col :span="19">
        <el-form-item label="关键字">
          <el-input v-model="form.roomNo" placeholder="请输入房号" clearable></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="4">
        <el-button type="primary" @click="handleClick">查询</el-button>
      </el-col>
    </el-row>
  </el-form>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData.js';

  export default {
    props: {
      isCancel: {
        type: Boolean,
        default: false,
      },
    },
    data() {
      return {
        labelPosition: 'left',
        listTypeInfo: {
          buildingsList: [],
          feeTypeList: [],
          roomTypeList: [],
        },
        form: {
          buildingId: '',
          chargeObjectType: '',
          productId: '',
          roomNo: '',
        },
      };
    },
    async created() {
      this.listTypeInfo.buildingsList = await this.getSelectData({
        apiName: 'buildingsList',
        params: { projectId: useProject().projectId },
        keepRest: true,
        alias: { label: ['name', 'unitName'], value: 'id' },
      });
      // TODO: 房屋类别只要规划房屋/经营房屋数据
      const roomTypeList = await useDictionary('SPTPE');
      this.listTypeInfo.roomTypeList = {
        PLANHOUSE: roomTypeList.PLANHOUSE,
        MANAGEHOUSE: roomTypeList.MANAGEHOUSE,
      };
      this.listTypeInfo.feeTypeList = await this.getSelectData({
        apiName: this.isCancel ? 'relationCancelfeeList' : 'relationfeeList',
        params: { projectId: useProject().projectId },
      });
      this.form.chargeObjectType = 'PLANHOUSE';
      this.handleClick();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      handleClick() {
        this.$emit('search', this.form);
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .el-form-item--small.el-form-item {
    margin-bottom: 10px;
  }
</style>
