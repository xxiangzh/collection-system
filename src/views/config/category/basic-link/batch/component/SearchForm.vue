<template>
  <el-form :label-position="labelPosition" label-width="120px" :model="form" size="small" class="my-form">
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
    <el-form-item label="收费项" v-if="isCancel">
      <el-select v-model="form.productId" placeholder="请选择收费项" :style="{ width: '100%' }" clearable filterable>
        <el-option :label="item.label" :value="item.value" v-for="item in listTypeInfo.productList" :key="item.value"></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="客户状态">
      <el-select v-model="form.customerStatus" placeholder="请选择客户状态" :style="{ width: '100%' }" filterable>
        <el-option
          :label="item.label"
          :value="item.value"
          v-for="item in listTypeInfo.customerStatusList"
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
  import { customerStatusList } from '@/enums/commonEnum';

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
          productList: [],
          customerStatusList,
        },
        form: {
          buildingId: '',
          chargeObjectType: '',
          productId: '',
          roomNo: '',
          customerStatus: true,
        },
      };
    },
    async created() {
      this.listTypeInfo.buildingsList = await this.getSelectData({
        apiName: 'buildingsList',
        params: { projectId: useProject().projectId },
        keepRest: true,
      });
      // TODO: 房屋类别只要规划房屋/经营房屋数据
      useDictionary('SPTPE').then((data) => {
        this.listTypeInfo.roomTypeList = {
          PLANHOUSE: data.PLANHOUSE,
          MANAGEHOUSE: data.MANAGEHOUSE,
        };
      });

      this.getSelectData({
        apiName: this.isCancel ? 'relationCancelfeeList' : 'relationfeeList',
        params: { projectId: useProject().projectId },
      }).then((data) => {
        this.listTypeInfo.feeTypeList = data;
      });

      this.form.chargeObjectType = 'PLANHOUSE';

      this.getSelectData({
        apiName: 'productList',
        params: { projectId: useProject().projectId },
      }).then((data) => {
        this.listTypeInfo.productList = data;
      });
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
  .my-form::v-deep .el-form-item--small.el-form-item {
    margin-bottom: 10px;
  }
</style>
