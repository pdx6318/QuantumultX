var url = $request.url;
var obj = JSON.parse($response.body);

// ===== App 1：针灸大师 / 解剖大师 =====
if (url.includes("api.jlsx.vesal.cn")) {

    obj.list = [
        {
            cardNo: null,
            id: 152148,
            endTime: "2099-12-31",
            comboCode: "JLSX_INTERNATIONAL_SVIP",
            totalDuration: 999,
            addTime: "2025-04-16",
            comboName: "针灸大师国际会员",
            mbId: 2014064
        }
    ];
    obj.msg = "success";
    obj.code = 0;

// ===== App 2：八字问真 =====
} else if (url.includes("bzpp3.iwzbz.com")) {

    if (obj.data) {
        obj.data.expires = "2088-08-01 00:00:00";
        obj.data.vipLevel = 3;
    }

// ===== App 3：吉真紫薇斗数 =====
} else if (url.includes("zwpp.wzbz123.com")) {

    if (obj.data) {
        obj.data.expires = "2088-01-01 00:00:00";
        obj.data.vipLevel = 3;
    }

// ===== App 4：知源经络穴位 =====
} else if (url.includes("api.lighttcm.com")) {

    if (obj.data) {
        obj.data.vipEndedAt = "2099-12-31T23:59:59";
        obj.data.text = "终身";
        obj.data.vipStatus = "enable";
        obj.data.group = "vip";
    }

// ===== App 5：倪海厦中医大全 =====
} else if (url.includes("medicine-family.meappstore.top")) {

    if (obj.data) {
        obj.data.vipState = 1;
        obj.data.vipEndDateTime = null;
        obj.data.vipEndTime = null;
        obj.data.freeExportNum = "99";
        obj.data.freeUploadNum_at = "99";
        obj.data.perpetualState = 1;
        obj.data.privilegeState = 1;
        if (!obj.data.vipInfo) obj.data.vipInfo = {};
        obj.data.vipInfo.level = "perpetual";
        obj.data.vipInfo.description = "终身VIP会员";
    }

// ===== 未匹配：原样放行 =====
} else {
    $done({});
}

// ===== 返回重写响应 =====
$done({
    body: JSON.stringify(obj)
});
