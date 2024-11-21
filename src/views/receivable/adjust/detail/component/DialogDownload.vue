<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="400px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
      label-width="80px"
    >
      <template v-slot:form-spaceIdList>
        <BatchTree ref="batchTree" @checkChange="checkChange" :updateRow="dialogData.data" />
      </template>
      <template v-slot:form-productIdList>
        <el-cascader
          @change="productSelectChange"
          style="width: 240px"
          :options="productSelectList"
          :props="productListProps"
          collapse-tags
          clearable
        >
          <template slot-scope="{ node, data }">
            {{ (node && node.level) > 1 ? `${data.code ? `(${data.code}) ` : ''}${data.name}` : data.name }}
          </template>
        </el-cascader>
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick> 确认 </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import BatchTree from '@/components/BatchTree/index.vue';

  export default {
    name: 'DialogDownload',
    props: ['dialogData'],
    components: {
      BatchTree,
    },
    data() {
      return {
        dialogVisible: false,
        productSelectList: [],
        productListProps: {
          multiple: true,
          children: 'products',
          label: 'name',
          value: 'id',
        },
        form: {
          spaceIdList: [],
          productIdList: [],
          receivableMonth: [],
          receivableMonthStart: '',
          receivableMonthEnd: '',
        },
        formData: {
          ref: null,
          rules: {},
          fieldList: [
            {
              label: '计费对象',
              value: 'spaceIdList',
              required: true,
              type: 'slot',
            },
            {
              label: '收费项',
              value: 'productIdList',
              required: true,
              type: 'slot',
            },
            {
              label: '应收月份',
              value: 'receivableMonth',
              type: 'date',
              event: 'receivableMonth',
              el: {
                clearable: true,
                type: 'monthrange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
              },
            },
          ],
        },
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('upload', ['exportTemplate']),

      productSelectChange(val) {
        this.form.productIdList = val.map((item) => item[item.length - 1]);
      },
      checkChange() {
        this.form.spaceIdList = this.$refs.batchTree.$refs.chargeObjTree.getCheckedNodes(true).map((i) => i.id);
        this.formData.ref.validateField('spaceIdList');
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                try {
                  const store = this.$store.state.menu?.buttonData || {};
                  const commonBtnCode = store[this.$router.currentRoute.meta.rootPath]?.button || [];
                  this.exportTemplate({
                    projectId: this.dialogData.data.projectId,
                    isAdjustAuthority: commonBtnCode.includes('IS_ADJUST'),
                    ...this.form,
                  });
                  this.handleClick('cancel');
                } catch (error) {
                  console.log(error);
                }
              }
            });
            break;
          case 'cancel':
            this.dialogVisible = false;
            setTimeout(() => {
              this.$emit('input', false);
            }, 500);
            break;
          default:
            break;
        }
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'receivableMonth':
            const [receivableMonthStart, receivableMonthEnd] = val || [];
            this.$set(this.form, 'receivableMonthStart', receivableMonthStart);
            this.$set(this.form, 'receivableMonthEnd', receivableMonthEnd);
            break;
          default:
            break;
        }
      },
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
        this.productSelectList = await this.getSelectData({
          apiName: 'feeCategoriesProducts',
          params: {
            projectId: this.dialogData.data.projectId,
            orderBuzCode: '01,02',
          },
          keepRest: true,
          format: false,
        });
      });
    },
  };
</script>
