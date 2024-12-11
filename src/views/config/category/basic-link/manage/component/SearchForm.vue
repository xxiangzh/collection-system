<template>
  <el-form :label-position="labelPosition" label-width="120px" :model="form" size="small" class="my-form">
    <el-form-item label="楼栋单元" v-if="pageType === 'building'">
      <el-input v-model="form.name" placeholder="请输入楼栋单元" clearable></el-input>
    </el-form-item>
    <el-form-item label="楼栋单元" v-if="pageType === 'room'">
      <el-select v-model="form.buildingId" placeholder="请选择楼栋单元" clearable filterable :style="{ width: '100%' }">
        <el-option
          :label="item.label"
          :value="item.value"
          v-for="item in listTypeInfo.buildingsList"
          :key="item.value"
        ></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="房屋类型" v-if="pageType === 'room'">
      <el-select v-model="form.chargeObjectType" placeholder="请选择房屋类型" :style="{ width: '100%' }">
        <el-option
          :label="item.label"
          :value="item.value"
          v-for="item in listTypeInfo.roomTypeList"
          :key="item.value"
        ></el-option>
      </el-select>
    </el-form-item>
    <el-form-item label="客户名称" v-if="pageType === 'room'">
      <el-input v-model="form.customerName" placeholder="请输入客户名称" clearable></el-input>
    </el-form-item>
    <el-form-item label="房间号" v-if="pageType === 'room'">
      <el-input v-model="form.roomNo" placeholder="请输入房号" clearable></el-input>
    </el-form-item>
    <el-button type="primary" @click="handleClick">查询</el-button>
  </el-form>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData.js';

  export default {
    props: {
      pageType: {
        type: String,
        default: 'building',
      },
    },
    data() {
      return {
        labelPosition: 'left',
        listTypeInfo: {
          buildingsList: [],
          roomTypeList: [],
        },
        form: {
          name: '',
          buildingId: '',
          chargeObjectType: '',
          customerName: '',
          roomNo: '',
        },
      };
    },
    watch: {
      pageType() {
        this.resetFormData();
      },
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

      this.resetFormData();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      resetFormData() {
        this.form = this.$options.data().form;
        this.form.chargeObjectType = 'PLANHOUSE';
        this.handleClick();
      },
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
  .my-form::v-deep .el-form-item:nth-last-of-type(1) {
    display: inline-block;
    width: calc(100% - 70px);
    margin-right: 10px;
  }
</style>
