<template>
  <div class="collection-code">
    <div class="collection-code-form">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="[]"
        :list-type-info="listTypeInfoList"
        @handleEvent="handleEvent"
        label-width="120px"
      >
      </elm-form>
    </div>
    <div class="collection-code-qr">
      <div class="dialog_body" ref="codeRef">
        <div class="dialog_body_firstTitle">托收签约</div>
        <div class="dialog_body_secondTitle">{{ formData.data.projectName || '暂无项目' }}</div>
        <div class="dialog_body_code">
          <vue-qr :logoSrc="logoSrc" :text="codeUrl || '暂无信息'" :size="200" :margin="10"></vue-qr><br />
        </div>
        <div class="dialog_body_tip"> 请使用微信扫码进行托收签约 </div>
      </div>
    </div>
    <div class="collection-code-button">
      <el-button type="primary" @click="handleClick('save')">下 载</el-button>
    </div>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import html2canvas from 'html2canvas';
  import vueQr from 'vue-qr';
  import logo from '@/assets/head.png';
  import { useProjectList } from '@/hooks/event/useProject';
  import { ownerMobileUrl } from '@/configs/baseUrl';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {},
        listTypeInfoList: {
          cityList: {},
          projectList: [],
        },
        formData: {
          ref: null,
          data: {
            cityCode: '',
            projectId: '',
            projectName: '',
          },
          fieldList: [
            {
              label: '所在城市',
              value: 'cityCode',
              type: 'select',
              event: 'cityList',
              list: 'cityList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '物业项目',
              value: 'projectId',
              type: 'select',
              list: 'projectList',
              event: 'projectId',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
              },
            },
          ],
        },
        logoSrc: logo,
        codeUrl: '',
      };
    },
    components: {
      vueQr,
    },
    async created() {
      const { projectId, projectList } = await useProjectList(this.formData.data);
      this.listTypeInfoList.projectList = projectList;
      this.formData.data.projectId = projectId;
      this.formData.data.projectName = this.listTypeInfoList.projectList[projectId]?.label;
      this.codeUrl = `${ownerMobileUrl()}#/collectionSign?projectId=${this.formData.data.projectId}`;
      // 城市列表
      const cityList = await this.getSelectData({
        apiName: 'listCitiesByCurrentEmployee',
        alias: { label: 'text', value: 'code' },
      });
      this.listTypeInfoList.cityList = cityList;
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      handleClick() {
        html2canvas(this.$refs.codeRef, {
          useCORS: true,
        }).then((canvas) => {
          const imgData = canvas.toDataURL('image/png');
          const img = new Image();
          img.src = imgData;
          img.onload = () => {
            const a = document.createElement('a');
            a.href = imgData;
            a.download = `${this.formData.data.projectName}托收签约二维码.png`;
            a.click();
          };
        });
      },
      async handleEvent(ev, val) {
        this.$emit('handleEvent', ev, val);
        switch (ev) {
          case 'cityList':
            const { projectId, projectList } = await useProjectList(this.formData.data);
            this.listTypeInfoList.projectList = projectList;
            this.formData.data.projectId = projectId;
            this.formData.data.projectName = this.listTypeInfoList.projectList[projectId]?.label;
            break;
          case 'projectId':
            this.formData.data.projectName = this.listTypeInfoList.projectList[val]?.label;
            this.codeUrl = `${ownerMobileUrl()}#/collectionSign?projectId=${this.formData.data.projectId}`;
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  .collection-code {
    background: #fff;
    padding: 20px;
    &-qr {
      display: flex;
      justify-content: center;
    }
    &-form {
      display: flex;
      justify-content: center;
      margin-left: -120px;
    }
    &-button {
      text-align: center;
      margin-top: 20px;
    }
  }
  .dialog_body {
    width: 500px;
    height: 450px;
    background: #fff url('@/assets/img/code_bg.png') no-repeat center center;
    text-align: center;
    .dialog_body_firstTitle {
      color: #ec6d36;
      font-size: 45px;
      line-height: 80px;
      font-weight: 700;
    }
    &_secondTitle {
      color: #ec6d36;
      font-weight: 700;
      font-size: 20px;
      line-height: 40px;
    }
    &_code {
      margin-top: 40px;
      // margin-bottom: 40px;
    }
    &_tip {
      color: #f6c5ab;
      line-height: 40px;
    }
  }
</style>
