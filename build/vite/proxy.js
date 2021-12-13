const httpsRE = /^https:\/\//;
/**
 * Generate proxy
 * @param list 代理的列表数据
 */
export function createProxy(list) {
  const ret = {};
  for (const [prefix, target] of list) {
    const isHttps = httpsRE.test(target);
    // https://github.com/http-party/node-http-proxy#options
    ret[prefix] = {
      target,
      changeOrigin: true,
      ws: true,
      rewrite: (path) => path.replace(new RegExp(`^\\${prefix}`), ''),
      // https is require secure=false
      ...(isHttps ? { secure: false } : {}),
    };
  }
  console.log(ret, 'ret');
  return ret;
}
