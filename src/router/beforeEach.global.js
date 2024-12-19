import { Loading, Notification, MessageBox } from 'element-ui';
import router from '@/router';
import store from '@/store';
// import { SET_SEARCH_KEYS } from '@/store/mutation-types/common.js';
import { setToken, setSystemId } from '@/utils/auth';
// import { clearPending } from '@/utils/pending';
import defaultSettings from '@/configs/defaultSettings.js';
import { getVersion } from '@/api/version.js';

const isLocalhost = import.meta.env.VITE_MODE_API_KEY === 'localhost';
const isLocalMenu = import.meta.env.VITE_USE_LOCAL_MENU === 'true';

router.beforeEach(async (to, from, next) => {
  /* 重置参数 */
  if (to.name === 'templateIdc' || to.name === 'templatePrint' || from.path === to.path || to.name === 'ebank') {
    if (to.name === 'ebank') {
      await store.dispatch(`user/getUserInfo`);
    }
    // templatePrint || 路由不变切换时（例如只增加地址参数）
    next();
  } else {
    // await clearPending();
    // store.commit(`common/${SET_SEARCH_KEYS}`, {});
    // store.dispatch(`common/resetQuery`);
    // store.commit(`table/SET_TABLE_DATA`, []);
    // store.commit(`statistics/SET_STATIST_DATA`, {});

    /* 本地设置 */
    if (isLocalhost) {
      setToken();
      setSystemId();
      document.title = `${defaultSettings.title}`;
      const { inited } = router;
      if (inited) return next();
      await store.dispatch(`menu/getAuth`);
      // await store.dispatch(`menu/getBtnAuth`); // 用于本地环境获取按钮权限
      await store.dispatch(`user/getUserInfo`);
      router.inited = true;
      if (isLocalMenu) return next();
    }

    const systemId = to.query?.system_id;
    if (systemId) setSystemId(systemId);

    // eslint-disable-next-line no-use-before-define
    tokenWatchFun();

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
    if (!store.state.menu.menuPath.includes(toPath)) {
      if (to.redirectedFrom) {
        return next({ path: to.redirectedFrom, replace: true });
      } else {
        return next('/error-page/403');
      }
    }
    if (systemId) {
      next({ path: to.path, replace: true });
    } else {
      next();
    }
  }
});

function tokenWatchFun() {
  store.commit(`user/SET_ACCESS_TOKEN`);
  store.watch(
    (state) => {
      return state.user.token;
    },
    (newValue, oldValue) => {
      if (oldValue && newValue !== oldValue) {
        router.go(0);
      }
    }
  );
}

document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === 'visible') {
    console.log('Tab回到了当前页面');
    tokenWatchFun();
  }
});

let isReloading = false;
router.onError(async (error) => {
  console.log(error, '路由错误');
  console.log(error.message, 'message错误');

  // 获取服务器版本号
  const newVersion = await getVersion('new');
  // 获取当前版本号
  const curVersion = await getVersion('cur');
  // 检查版本号是否改变
  if (newVersion && curVersion && newVersion !== curVersion) {
    // 版本更新
    if (!isReloading) {
      isReloading = true;

      let count = 3;
      const interval = 1000; // 1秒间隔
      let timerId = null;

      // 初始化通知
      const notificationInstance = Notification({
        title: '警告',
        message: `检测到新版本，将在<span style="color: red">${count}</span>秒后自动刷新页面...`,
        type: 'warning',
        duration: 0, // 不自动关闭
        customClass: 'custom-notification', // 用于定制样式
        dangerouslyUseHTMLString: true,
        onClose: () => {
          // 清理定时器
          if (timerId) {
            clearInterval(timerId);
          }
        },
      });

      // 开始倒计时
      timerId = setInterval(() => {
        count -= 1;
        if (count <= 0) {
          // 停止倒计时，刷新页面
          clearInterval(timerId);
          window.location.reload();
        } else {
          // 更新通知内容
          notificationInstance.title = '警告';
          notificationInstance.message = `检测到新版本，将在<span style="color: red">${count}</span>秒后自动刷新页面...`;
        }
      }, interval);
    }
  } else {
    // 网络问题
    console.log('Version is up-to-date, continuing navigation...');
    MessageBox.confirm('网络连接丢失，我们无法加载更多内容。请确保您的设备已联网并重试。', '提示', {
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
});
