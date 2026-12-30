
/**
 * @author 派大星  pdx
 * @function 获取应用的cookie或token通用脚本
 * @date 2024-05-02 12:00:00
*获取token2026-12-05 10:00:00
*/
// 获取Cookie/Token通用脚本 - 圈X原生版
const req_url = $request.url;
const req_headers = $request.headers;
const req_body = $request.body;

console.log("当前版本 20241201（圈X原生精简版）");

try {
  getCookieORToken();
} catch (e) {
  console.log('脚本运行出现错误：' + e.message);
}
$done();

function getCookieORToken() {

  // ===== 搜货 =====
  if (req_url.includes("sapph5api.leqilucky.com/NoAuth/SaleIndex/SaleProductInfo")) {
    console.log('搜货 开始获取');
    const getQuery = (name) => {
      const m = req_url.match(new RegExp("[?&]" + name + "=([^&]+)"));
      return m ? decodeURIComponent(m[1]) : "";
    };
    const msg = 'uname=' + getQuery("uname") + '&ukey=' + getQuery("ukey") 
              + '&tokenid=' + getQuery("tokenid") + '&productID=' + getQuery("productID");
    if (msg && msg.length > 10) {
      $prefs.setValueForKey(msg, 'pdx_shjx_token');
      $notify('搜货获取成功✅', '', msg);
      console.log(msg);
    }
  }

  // ===== 16会选 =====
  if (req_url.includes("6.16huixuan.com/api/UserAmount/index")) {
    console.log('16会选 开始获取');
    let msg = '';
    const cookie = req_headers["Cookie"] || req_headers["cookie"] || "";
    const m = cookie.match(/PHPSESSID=[^;]+/);
    if (m) {
      const token = m[0].replace('PHPSESSID=', '');
      $prefs.setValueForKey(token, 'pdx_sl_token');
      msg += 'token:' + token;
    }
    try {
      const b = typeof req_body === 'string' ? req_body : JSON.stringify(req_body);
      const id = JSON.parse(b).id;
      if (id != null) {
        $prefs.setValueForKey(String(id), 'pdx_sl_id');
        msg += (msg ? ' | ' : '') + 'id:' + id;
      }
    } catch(e) { console.log("id解析失败:" + e.message); }
    if (msg) $notify('16会选 获取成功✅', '', msg);
  }

  // ===== VIP =====
  if (req_url.includes("myy2.com/h5/17/userCenter")) {
    console.log('VIP 开始');
    const token = req_headers["Cookie"];
    console.log("获取到token：" + token);
    if (token && token.includes("JSESSIONID")) {
      $prefs.setValueForKey(token, 'pdx_vip_token2');
      $notify('VIP token 获取成功✅', '', token);
    }
  }

  // ===== 返赞 =====
  if (req_url.includes("api.51fanzan.com/golds/logs")) {
    console.log('返赞 开始');
    const token = req_headers["token"];   // ✅ 加了 const
    console.log("获取到token：" + token);
    if (token && token.includes("ey")) {
      $prefs.setValueForKey(token, 'pdx_fz_token');
      $notify('返赞 token 获取成功✅', '', token);
    }
  }

  // ===== 幸运锚点 =====
  if (req_url.includes("wa.abby-club.com/api/PrizeWin/winnerList")) {
    console.log('幸运锚点 开始');
    const token = req_headers["auth-token"];  // ✅ 加了 const
    console.log("获取到token：" + token);
    if (token) {
      $prefs.setValueForKey(token, 'pdx_xymd_token');
      $notify('幸运锚点 token 获取成功✅', '', token);
    }
  }

  // ===== 石油惠客厅 =====
  if (req_url.includes("points-shandong.sprucesmart.com/points/app/exchange/product/queryProductList")) {
    console.log('石油惠客厅 开始');
    let token = "";
    Object.keys(req_headers).forEach(k => {
      if (k.toLowerCase() === "authorization") token = req_headers[k];
    });
    console.log("获取到token：" + token);
    if (token) {
      $prefs.setValueForKey(token, 'pdx_zyhkt_token');
      $notify('石油惠客厅 token 获取成功✅', '', token);
    }
  }
}
