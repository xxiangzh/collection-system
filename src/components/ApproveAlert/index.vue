<template>
  <div class="code_alert" v-if="code && isExistApproval">
    <i class="el-icon-warning"></i>
    <span>修改审核中，</span>
    <span class="view" @click="routeLink">查看进度</span>
    <i class="el-icon-arrow-right"></i>
  </div>
  <div class="codes_alert" v-else-if="codes.length && checkData.count">
    <i class="el-icon-warning"></i>
    <span>{{ checkData.count }}个{{ checkData.name }}审核中，</span>
    <span class="view" @click="routeLink">去查看</span>
    <i class="el-icon-arrow-right"></i>
  </div>
</template>

<script>
  import { mapState } from 'vuex';
  import Api from './service/api';
  import { useProject } from '@/hooks/event/useProject';
  import approveConfigs from '@/configs/approveConfigs';

  function getValueByPath(obj, path) {
    try {
      let value = obj;
      const arr = path.split('.');
      for (let i = 0; i < arr.length; i++) {
        const reg = /\[([0-9]*)\]$/;
        const matchRes = arr[i].match(reg);
        if (matchRes) {
          const values = value[arr[i].replace(reg, '')];
          const [, index] = matchRes;
          if (index === '') {
            // eslint-disable-next-line no-shadow
            value = values.map((obj) => getValueByPath(obj, arr.slice(i + 1).join('.'))).join(',');
            break;
          } else {
            value = values[index];
          }
        } else {
          value = value[arr[i]];
        }
      }
      return typeof value === 'object' ? '' : value;
    } catch (error) {
      console.error(error);
      return '';
    }
  }

  export default {
    props: {
      code: {
        type: String,
        default: '',
      },
      codes: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        isExistApproval: false,
      };
    },
    computed: {
      ...mapState({
        checkData: (state) => state.statistics.checkData,
      }),
    },
    async created() {
      if (this.code) {
        const objectId = this.getObjectId();
        if (objectId) {
          const { data } = await Api.reviewApi(
            {
              projectId: useProject().projectId,
              objectId,
              operatorTypeCode: this.code,
            },
            'checkExistApproval'
          );
          this.isExistApproval = data;
          if (data) {
            const parent = this.getParent();
            console.log(parent);
            try {
              parent.$set(parent.updateRow, 'detail', true);
              // eslint-disable-next-line no-empty
            } catch (error) {}
          }
        }
      }
    },
    methods: {
      getObjectId() {
        const { headersData } = approveConfigs;
        const { textPath, alertTextPath } = headersData[this.code]?.find((item) => item.fieldName === 'approveObjectId') ?? {};
        const path = alertTextPath ?? textPath;
        const parent = this.getParent();
        const data = parent?.updateRow ?? parent?.dialogData?.data;
        console.log(data, path);
        if (data && path) {
          return getValueByPath({ data }, path);
        }
      },
      getParent() {
        let parent = this.$parent;
        while (parent && !parent.$options?.name?.startsWith('Dialog')) {
          parent = parent.$parent;
        }
        return parent;
      },
      getDialog() {
        let parent = this.$parent;
        while (parent && !parent.$options?.name === 'ElDialog') {
          parent = parent.$parent;
        }
        return parent;
      },
      routeLink() {
        const parent = this.getParent();
        if (parent) {
          parent.$emit('input', false);
        }
        this.$closeDialog();
        this.$router.push({
          path: `/approve/manage`,
          query: {},
        });
      },
    },
  };
</script>

<style lang="scss" scoped>
  .code_alert,
  .codes_alert {
    width: 100%;
    height: 25px;
    background: #fef7ed;
    line-height: 25px;
    padding: 0 8px;
    color: #333;
    z-index: 9;

    .view,
    .el-icon-warning,
    .el-icon-arrow-right {
      color: #f18e01;
      margin-right: 5px;
    }

    .view {
      cursor: pointer;
    }
  }
  .code_alert {
    position: absolute;
    top: 54px;
    left: 0;
  }
  .codes_alert {
    margin-bottom: 10px;
  }
</style>
