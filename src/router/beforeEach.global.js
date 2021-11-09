import router from '@/router';
import store from '@/store';
import { SET_SEARCH_KEYS } from '@/store/mutation-types/common.js';
import { setToken, setSystemId } from '@/utils/auth';
import { Loading, MessageBox } from 'element-ui';
import { clearPending } from '@/utils/pending';
import defaultSettings from '@/configs/defaultSettings.js';

const isLocalhost = import.meta.env.VITE_MODE_API_KEY === 'localhost';
const isLocalMenu = import.meta.env.VITE_USE_LOCAL_MENU === 'true';

router.beforeEach(async (to, from, next) => {
  /* 重置参数 */
  clearPending();
  store.commit(`common/${SET_SEARCH_KEYS}`, {});
  store.dispatch(`common/defaultQuery`);
  store.commit(`table/SET_TABLE_DATA`, []);

  if (to.meta.title) {
    document.title = `${defaultSettings.title}-${to.meta.title}`;
  }

  /* 本地设置 */
  if (isLocalhost) {
    setToken();
    setSystemId();
    await store.dispatch(`user/getUserInfo`);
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
  if (inited) {
    if (!store.state.menu.menuPath.includes(to.path)) return next('/error-page/403');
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
  if (!store.state.menu.menuPath.includes(to.path)) return next('/error-page/403');
  if (systemId) {
    next({ path: to.path, replace: true });
  } else {
    next();
  }
});
