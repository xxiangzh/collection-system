import router from '@/router';
import store from '@/store';
import { SET_SEARCH_KEYS } from '@/store/mutation-types/common.js';
import { setToken, setSystemId } from '@/utils/auth';
import { Loading } from 'element-ui';
import { clearPending } from '@/utils/pending';

const isLocalhost = import.meta.env.VITE_MODE_API_KEY === 'localhost';
const isLocalMenu = import.meta.env.VITE_USE_LOCAL_MENU === 'true';

router.beforeEach(async (to, from, next) => {
  /* 路由发生变化修改页面title */
  if (to.meta.title) {
    document.title = to.meta.title;
  }

  /* 重置参数 */
  clearPending();
  store.commit(`common/${SET_SEARCH_KEYS}`, {});
  store.dispatch(`common/defaultQuery`);
  store.commit(`table/SET_TABLE_DATA`, []);

  /* 本地设置 */
  if (isLocalhost) {
    setToken();
    setSystemId();
    await store.dispatch(`user/getUserInfo`);
    if (isLocalMenu) return next();
  }

  /* 设置token */
  // const token = to.query?.access_token;
  const systemId = to.query?.system_id;
  // if (token) setToken(token);
  if (systemId) setSystemId(systemId);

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
  next({ path: to.path, replace: true });
});
