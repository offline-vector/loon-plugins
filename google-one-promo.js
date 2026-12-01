// Google One AI 重写脚本
// 规则: g1.ios.20tb.m.v2 -> com.google.GoogleMobile.30tb.m

let body = $response.body;

if (body && typeof body === 'string') {
    const original = body;
    body = body.replace(/g1\.ios\.20tb\.m\.v2/g, 'com.google.GoogleMobile.30tb.m');

    if (body !== original) {
        console.log('[Google-One-Promo] Successfully replaced g1.ios.20tb.m.v2 -> com.google.GoogleMobile.30tb.m');
        $done({ body: body });
    } else {
        console.log('[Google-One-Promo] No match found for g1.ios.20tb.m.v2');
        $done({});
    }
} else {
    $done({});
}
