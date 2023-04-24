<template>
  <el-form ref="form" :model="form" inline label-width="70px">
    <el-form-item label="收费项" label-width="55px">
      <el-cascader
        v-model="form.productIdList"
        style="width: 220px"
        :options="listTypeInfo.productSelectList"
        :props="productListProps"
        collapse-tags
        clearable
        placeholder="请选择收费项"
      />
    </el-form-item>
    <el-button type="primary" @click="handleClick">查询</el-button>
  </el-form>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    props: {
      pageType: {
        type: String,
        default: 'building',
      },
      orderBuzCode: {
        // 收费项类别，01常规，02多经
        type: String,
        default: '01,02',
      },
    },
    data() {
      return {
        listTypeInfo: {
          productSelectList: [],
        },
        form: {
          productIdList: [],
        },
        productListProps: {
          multiple: true,
          children: 'products',
          label: 'name',
          value: 'id',
          emitPath: false,
        },
      };
    },
    watch: {
      pageType() {
        this.resetFormData();
      },
    },
    async created() {
      this.listTypeInfo.productSelectList = await this.getSelectData({
        apiName: 'feeCategoriesProducts',
        params: {
          projectId: useProject().projectId,
          orderBuzCode: this.orderBuzCode,
        },
        keepRest: true,
        format: false,
      });
      this.resetFormData();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      resetFormData() {
        this.form = this.$options.data().form;
        this.handleClick();
      },
      handleClick() {
        this.$emit('search', this.form);
      },
    },
  };
</script>
