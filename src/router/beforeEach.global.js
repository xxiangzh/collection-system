import { Loading, MessageBox } from 'element-ui';
import router from '@/router';
import store from '@/store';
import { SET_SEARCH_KEYS } from '@/store/mutation-types/common.js';
import { setToken, setSystemId } from '@/utils/auth';
import { clearPending } from '@/utils/pending';
import defaultSettings from '@/configs/defaultSettings.js';

const isLocalhost = import.meta.env.VITE_MODE_API_KEY === 'localhost';
const isLocalMenu = import.meta.env.VITE_USE_LOCAL_MENU === 'true';

router.beforeEach(async (to, from, next) => {
  /* 重置参数 */
  if (to.name === 'templateIdc' || to.name === 'templatePrint' || from.path === to.path) {
    // templatePrint || 路由不变切换时（例如只增加地址参数）
    next();
  } else {
    await clearPending();
    store.commit(`common/${SET_SEARCH_KEYS}`, {});
    store.dispatch(`common/resetQuery`);
    store.commit(`table/SET_TABLE_DATA`, []);
    store.commit(`statistics/SET_STATIST_DATA`, {});

    /* 本地设置 */
    if (isLocalhost) {
      setToken();
      setSystemId();
      document.title = `${defaultSettings.title}`;
      const { inited } = router;
      if (inited) return next();
      await store.dispatch(`menu/getBtnAuth`); // 用于本地环境获取按钮权限
      await store.dispatch(`user/getUserInfo`);
      router.inited = true;
      if (isLocalMenu) return next();
    }

    const systemId = to.query?.system_id;
    if (systemId) setSystemId(systemId);

    store.commit(`user/SET_ACCESS_TOKEN`);
    store.watch(
      (state) => {
        return state.user.token;
      },
      () => {
        MessageBox.confirm('信息已变更，点击确定刷新页面', '提示', {
          confirmButtonText: '确定',
          type: 'warning',
        })
          .then(() => {
            window.location.reload();
          })
          .catch(() => {
            window.location.reload();
          });
      }
    );

    /* 防止二次请求菜单 */
    const { inited } = router;
    const toPath = to.matched[to.matched.length - 1].path;
    if (inited) {
      if (!store.state.menu.menuPath.includes(toPath)) return next('/error-page/403');
      return next();
    }

    /* 请求菜单数据 */
    const loadingInstance = Loading.service({
      lock: true,
      text: '拼命加载中',
    });
    await store.dispatch(`menu/getAuth`);
    await store.dispatch(`user/getUserInfo`);
    router.inited = true;
    loadingInstance.close();
    if (!store.state.menu.menuPath.includes(toPath)) return next('/error-page/403');
    if (systemId) {
      next({ path: to.path, replace: true });
    } else {
      next();
    }
  }
});

router.onError((error) => {
  console.log('routerError', error);
  MessageBox.confirm('信息已变更，点击确定刷新页面', '提示', {
    confirmButtonText: '确定',
    type: 'warning',
  })
    .then(() => {
      window.location.reload();
    })
    .catch(() => {
      window.location.reload();
    });
});
