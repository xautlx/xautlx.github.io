// 自动生成，别手改：python3 scripts/build-site-demo.py（来源 miniapp/miniprogram/lib/feature.js、rules.js、usage.js、demo.js）
(function() {
    var wx = {
        switchTab: function() {},
        reLaunch: function() {}
    };
    var defs = {}, cache = {};
    defs.tour = function(module) {
        module.exports = {
            demoReset: function() {}
        };
    };
    function req(p) {
        var k = p.replace(/^\.\//, "");
        if (!cache[k]) {
            var m = {
                exports: {}
            };
            cache[k] = m;
            defs[k](m, m.exports, req);
        }
        return cache[k].exports;
    }
    defs["feature"] = function(module, exports, require) {
        const MIN = {
            snapshot: "2.0.0",
            catKeys: "2.1.0",
            ports: "2.4.0"
        };
        function cmp(a, b) {
            const x = String(a || "").split(".").map(n => parseInt(n, 10) || 0), y = String(b || "").split(".").map(n => parseInt(n, 10) || 0);
            for (let i = 0; i < Math.max(x.length, y.length); i++) {
                const d = (x[i] || 0) - (y[i] || 0);
                if (d) return d > 0 ? 1 : -1;
            }
            return 0;
        }
        function atLeast(ver, min) {
            return !!ver && cmp(ver, min) >= 0;
        }
        function has(name, ver) {
            return !MIN[name] || atLeast(ver, MIN[name]);
        }
        module.exports = {
            MIN: MIN,
            cmp: cmp,
            atLeast: atLeast,
            has: has
        };
    };
    defs["rules"] = function(module, exports, require) {
        const feature = require("./feature");
        const SURF = [ 15, 30, 45, 60, 75, 90, 120, 240, 1440, 0 ];
        const LIMIT = [ 15, 30, 45, 60, 75, 90, 120, 240, 1440 ];
        const DAILY = [ 30, 60, 90, 120, 180, 240, 480, 720, 960, 0 ];
        const sleep = (a, b) => a ? [ {
            id: "w1",
            kind: "limit",
            name: "睡觉",
            days: [ 7, 1, 2, 3, 4 ],
            start: a[0],
            end: a[1]
        }, {
            id: "w2",
            kind: "limit",
            name: "睡觉（周末）",
            days: [ 5, 6 ],
            start: b[0],
            end: b[1]
        } ] : [];
        const TEMPLATES = [ {
            key: "preschool",
            name: "学龄前",
            short: "前",
            sub: "3–6 岁 · 看一小会儿，玩一大会儿",
            surfMin: 30,
            limitMin: 75,
            dailyMaxMin: 60,
            sleep: [ [ "20:00", "07:00" ], [ "21:00", "08:00" ] ]
        }, {
            key: "lower",
            name: "小学低年级",
            short: "低",
            sub: "1–3 年级 · 短时多歇",
            surfMin: 30,
            limitMin: 60,
            dailyMaxMin: 90,
            sleep: [ [ "21:00", "07:00" ], [ "22:00", "08:00" ] ]
        }, {
            key: "upper",
            name: "小学高年级",
            short: "高",
            sub: "4–6 年级 · 用一阵、慢一阵",
            surfMin: 30,
            limitMin: 45,
            dailyMaxMin: 120,
            sleep: [ [ "21:30", "07:00" ], [ "22:30", "08:00" ] ]
        }, {
            key: "teen",
            name: "中学以上",
            short: "中",
            sub: "初中、高中 · 留出自己安排的空间",
            surfMin: 45,
            limitMin: 30,
            dailyMaxMin: 180,
            sleep: [ [ "22:30", "06:30" ], [ "23:30", "07:30" ] ]
        }, {
            key: "onDemand",
            name: "按需开放",
            short: "需",
            sub: "任何年龄 · 平时一直限速，要用网找家长临时开放",
            surfMin: 0,
            limitMin: 1440,
            dailyMaxMin: 0,
            sleep: null
        } ];
        const tplOf = k => TEMPLATES.find(t => t.key === k) || null;
        function fromTemplate(key, net) {
            const t = tplOf(key);
            return {
                ...ADV_DEFAULT,
                ...net,
                template: key,
                surfMin: t.surfMin,
                limitMin: t.limitMin,
                dailyMaxMin: t.dailyMaxMin,
                windows: sleep(...t.sleep || [])
            };
        }
        const ADV_DEFAULT = {
            limitKbps: 100,
            kidView: "detail",
            lanFree: true,
            allowDoh: true
        };
        const advIsDefault = n => Object.keys(ADV_DEFAULT).every(k => n[k] == null || n[k] === ADV_DEFAULT[k]);
        const SPEEDS = [ {
            v: 0,
            n: "断网",
            d: "孩子 WiFi 还连着，但什么都上不了；家长在孩子 WiFi 上用小程序管理不受影响"
        }, {
            v: 100,
            n: "很慢",
            tag: "默认",
            d: "约 12KB/s：能发文字消息，图片要等很久，视频放不了"
        }, {
            v: 500,
            n: "慢",
            d: "约 60KB/s：能看图、发语音，视频基本还是放不了"
        } ];
        const speedName = v => (SPEEDS.find(x => x.v === (v == null ? 100 : v)) || SPEEDS[1]).n;
        function advSummary(n) {
            const a = [];
            if (n.limitKbps != null && n.limitKbps !== 100) a.push(n.limitKbps === 0 ? "限速时断网" : "限速时网速" + speedName(n.limitKbps));
            if (n.lanFree === false) a.push("局域网也计时");
            if (n.kidView === "simple") a.push("孩子查看极简");
            if (n.allowDoh === false) a.push("拦截加密 DNS");
            return a.join(" · ");
        }
        const BLOCK_CATS = [ {
            key: "game",
            name: "游戏"
        }, {
            key: "short-video-live",
            name: "短视频和直播"
        }, {
            key: "movie-tv-vod",
            name: "影视"
        } ];
        const OLD_CATS = {
            shortvideo: "short-video-live",
            film: "movie-tv-vod"
        };
        const catsIn = l => [ ...new Set((l || []).map(c => OLD_CATS[c] || c)) ];
        const catsOut = (l, ver) => feature.has("catKeys", ver) ? (l || []).slice() : (l || []).map(c => Object.keys(OLD_CATS).find(k => OLD_CATS[k] === c) || c);
        function blockSummary(nb, custom) {
            const b = nb || {}, cats = BLOCK_CATS.filter(c => catsIn(b.categories).includes(c.key)).map(c => c.name);
            const list = custom || [], on = list.filter(d => !(b.off || []).includes(d)).length;
            const a = cats.length ? [ cats.join("、") ] : [];
            if (list.length) a.push(on === list.length ? `自己加的 ${on} 个` : `自己加的开 ${on}/${list.length} 个`);
            return a.join(" · ");
        }
        function adjusted(net) {
            const t = tplOf(net.template);
            if (!t) return false;
            const w = sleep(...t.sleep || []);
            const same = (a, b) => JSON.stringify(a.map(x => [ x.kind, x.name, x.days.slice().sort(), x.start, x.end ])) === JSON.stringify(b.map(x => [ x.kind, x.name, x.days.slice().sort(), x.start, x.end ]));
            return net.surfMin !== t.surfMin || net.limitMin !== t.limitMin || net.dailyMaxMin !== t.dailyMaxMin || !same(net.windows || [], w);
        }
        const dur = min => min <= 90 ? min + " 分钟" : min / 60 + " 小时";
        const hours = min => min < 60 ? min + " 分钟" : min / 60 + " 小时";
        const surfLabel = m => m === 0 ? "全天一直限速" : m === 1440 ? "全天一直开放" : dur(m);
        const limitLabel = m => m === 1440 ? "全天一直限速" : dur(m);
        const dailyLabel = m => m === 0 ? "不限" : hours(m);
        const WEEK = [ "", "一", "二", "三", "四", "五", "六", "日" ];
        function daysLabel(days) {
            const d = days.slice().sort((a, b) => a - b).join(",");
            if (d === "1,2,3,4,5,6,7") return "每天";
            if (d === "1,2,3,4,5") return "周一至周五";
            if (d === "6,7") return "周六、周日";
            if (d === "1,2,3,4,7") return "周日至周四";
            if (d === "5,6") return "周五、周六";
            return days.slice().sort((a, b) => a - b).map(x => "周" + WEEK[x]).join("、");
        }
        const hm = t => {
            const d = new Date(t * 1e3);
            return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");
        };
        function usedText(min) {
            const h = Math.floor(min / 60), m = min % 60;
            return h ? `${h} 小时${m ? " " + String(m).padStart(2, "0") + " 分" : ""}` : `${m} 分`;
        }
        const ACTIONS = {
            openAll: "今天一直开放",
            limitAll: "今天一直限速"
        };
        const planOn = (n, now) => !!(n && n.plan && (n.plan.action !== "open" || !n.plan.until || n.plan.until > (now || Math.floor(Date.now() / 1e3))));
        function planText(p) {
            return p.action === "open" ? "临时开放 " + minLabel(p.minutes) : ACTIONS[p.action];
        }
        const minLabel = m => m < 60 ? m + " 分钟" : m / 60 + " 小时";
        const OPEN_MINS = [ 15, 30, 45, 60, 90, 120, 240, 360 ];
        function openOpts(now) {
            const mid = new Date(now * 1e3);
            mid.setHours(24, 0, 0, 0);
            return OPEN_MINS.map(m => {
                const end = now + m * 60;
                return {
                    m: m,
                    text: "开放 " + minLabel(m),
                    until: end >= mid.getTime() / 1e3 ? "到今晚 12 点" : "到 " + hm(end)
                };
            });
        }
        function card(n, now, parents) {
            now = now || Math.floor(Date.now() / 1e3);
            const left = s => s >= 3600 ? `${Math.floor(s / 3600)} 小时 ${Math.round(s % 3600 / 60)} 分钟` : `${Math.max(1, Math.round(s / 60))} 分钟`;
            const at = t => {
                if (!t) return "";
                const d = new Date(t * 1e3), n0 = new Date(now * 1e3), s = d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0");
                return d.toDateString() === n0.toDateString() ? s : "明天 " + s;
            };
            const by = p => {
                const x = (parents || []).find(q => q.idx === p.by);
                return x ? x.nick || "家长" : "";
            };
            const who = p => by(p) ? `${by(p)}设的` : "";
            const win = name => {
                const b = String(name || "").replace(/（.*）$/, "").trim() || "固定时段";
                return /(时间|时段)$/.test(b) ? b : b + "时间";
            };
            let o;
            switch (n.period) {
              case "smartOpen":
                o = {
                    cls: "open",
                    tag: "智能开放时段",
                    desc: n.surfMin === 1440 ? "设置里每轮不限时，一直开放" : `还能用 ${left(n.remainSec)}，用完${n.limitMin === 1440 ? "今天一直限速" : "限速 " + dur(n.limitMin)}`,
                    note: n.surfMin === 1440 ? "" : "只算真正上网的时间"
                };
                break;

              case "smartLimit":
                o = n.surfMin === 0 ? {
                    cls: "limit",
                    tag: "全天限速",
                    desc: "设置里每轮可用选了「全天一直限速」"
                } : n.limitMin === 1440 ? {
                    cls: "limit",
                    tag: "今天用完了",
                    desc: `这一轮 ${dur(n.surfMin)}用完，今天一直限速，明天 0 点恢复`
                } : {
                    cls: "limit",
                    tag: "智能限速时段",
                    desc: `休息一下，${at(now + (n.remainSec || 0))} 恢复开放`
                };
                break;

              case "fixedOpen":
                o = {
                    cls: "open",
                    tag: win(n.periodName),
                    desc: `开放到 ${at(n.next)}，之后恢复自动管理`
                };
                break;

              case "fixedLimit":
                o = {
                    cls: "limit",
                    tag: win(n.periodName),
                    desc: `${at(n.next)} 恢复开放`
                };
                break;

              case "tempOpen":
                o = {
                    cls: "open",
                    temp: true,
                    tag: `临时开放 ${minLabel(n.plan.minutes)}`,
                    desc: `到 ${at(n.plan.until)} 结束，之后恢复自动管理`,
                    note: who(n.plan)
                };
                break;

              case "allOpen":
                o = {
                    cls: "open",
                    temp: true,
                    tag: "今天一直开放",
                    desc: "到今晚 12 点，睡觉时间也不限速",
                    note: who(n.plan)
                };
                break;

              case "allLimit":
                o = {
                    cls: "limit",
                    temp: true,
                    tag: "今天一直限速",
                    desc: "到今晚 12 点",
                    note: who(n.plan)
                };
                break;

              case "quotaDone":
                o = {
                    cls: "limit",
                    tag: "今天用完了",
                    desc: `每天最多 ${dailyLabel(n.dailyMaxMin)}，明天 0 点恢复`
                };
                break;

              default:
                o = {
                    cls: "off",
                    tag: "",
                    desc: "读不到状态，路由器可能正在启动"
                };
            }
            o.word = o.cls === "open" ? "开放中" : o.cls === "limit" ? n.limitKbps === 0 ? "断网中" : "限速中" : "读不到";
            o.main = planOn(n, now) ? {
                action: "auto",
                text: "取消临时安排"
            } : {
                action: "open",
                minutes: 30,
                text: "开放 30 分钟"
            };
            o.used = `今天已上网 ${usedText(n.onlineMinToday || 0)}`;
            return o;
        }
        function kidCard(n, now, view) {
            now = now || Math.floor(Date.now() / 1e3);
            if (!n) return {
                cls: "off",
                word: "读不到",
                desc: "路由器可能正在启动，稍等一下"
            };
            if (view === "simple") return n.open ? {
                cls: "open",
                word: "网络开放中",
                desc: "现在可以上网"
            } : {
                cls: "limit",
                word: "网络休息中",
                desc: "等一会儿再上网"
            };
            const left = s => s >= 3600 ? `${Math.floor(s / 3600)} 小时 ${Math.round(s % 3600 / 60)} 分钟` : `${Math.max(1, Math.round(s / 60))} 分钟`;
            const at = t => {
                if (!t) return "";
                const d = new Date(t * 1e3), n0 = new Date(now * 1e3), s = d.getHours() + ":" + String(d.getMinutes()).padStart(2, "0");
                return d.toDateString() === n0.toDateString() ? s : "明天早上 " + s;
            };
            const ON = "网络开放中", OFF = "网络休息中";
            let o;
            switch (n.period) {
              case "smartOpen":
                o = {
                    cls: "open",
                    word: ON,
                    desc: n.surfMin === 1440 ? "现在可以一直上网" : `这一轮还能用 ${left(n.remainSec || 0)}，${n.limitMin === 1440 ? "用完今天就休息了" : "用完休息 " + dur(n.limitMin)}`
                };
                break;

              case "smartLimit":
                o = n.surfMin === 0 ? {
                    cls: "limit",
                    word: OFF,
                    desc: "要用网的时候找家长"
                } : n.limitMin === 1440 ? {
                    cls: "limit",
                    word: OFF,
                    desc: "今天的时间用完了，明天恢复开放"
                } : {
                    cls: "limit",
                    word: OFF,
                    desc: `${at(now + (n.remainSec || 0))} 恢复开放`
                };
                break;

              case "fixedOpen":
                o = {
                    cls: "open",
                    word: ON,
                    desc: `开放到 ${at(n.next)}`
                };
                break;

              case "fixedLimit":
                o = {
                    cls: "limit",
                    word: OFF,
                    desc: `${at(n.next)} 恢复开放`
                };
                break;

              case "tempOpen":
                o = {
                    cls: "open",
                    word: ON,
                    tag: "家长临时开放",
                    temp: true,
                    desc: `到 ${at(n.plan && n.plan.until)}，之后恢复平常的规则`
                };
                break;

              case "allOpen":
                o = {
                    cls: "open",
                    word: ON,
                    tag: "今天一直开放",
                    temp: true,
                    desc: "到今晚 12 点"
                };
                break;

              case "allLimit":
                o = {
                    cls: "limit",
                    word: OFF,
                    tag: "家长定的",
                    temp: true,
                    desc: "今天一直休息，到今晚 12 点"
                };
                break;

              case "quotaDone":
                o = {
                    cls: "limit",
                    word: OFF,
                    desc: "今天的时间用完了，明天恢复开放"
                };
                break;

              default:
                o = {
                    cls: "off",
                    word: "读不到",
                    desc: "路由器可能正在启动，稍等一下"
                };
            }
            const pct = (a, b) => Math.max(0, Math.min(100, Math.round(a * 100 / b)));
            if (n.period === "smartOpen" && n.surfMin > 0 && n.surfMin < 1440) {
                const used = Math.max(0, Math.round((n.surfMin * 60 - (n.remainSec || 0)) / 60));
                o.round = {
                    used: used + " 分",
                    total: "每轮 " + dur(n.surfMin),
                    pct: pct(used, n.surfMin),
                    left: Math.max(0, n.surfMin - used)
                };
            }
            if (n.period === "smartLimit" && n.surfMin > 0 && n.limitMin > 0 && n.limitMin < 1440) {
                const left = Math.max(1, Math.ceil((n.remainSec || 0) / 60));
                o.rest = {
                    left: left + " 分",
                    total: "每次休息 " + dur(n.limitMin),
                    pct: pct(n.limitMin - left, n.limitMin)
                };
            }
            const usedMin = n.onlineMinToday != null ? n.onlineMinToday : n.usedMinToday || 0;
            o.today = {
                used: usedText(usedMin),
                max: n.dailyMaxMin ? "每天最多 " + dailyLabel(n.dailyMaxMin) : "每天不限",
                pct: n.dailyMaxMin ? pct(usedMin, n.dailyMaxMin) : null
            };
            return o;
        }
        function tplLine(t) {
            if (t.surfMin === 0 || t.surfMin === 1440) return "每轮可用：" + surfLabel(t.surfMin);
            if (t.limitMin === 1440) return `每轮 ${dur(t.surfMin)} · 之后当日一直限速 · 每天${t.dailyMaxMin ? "最多 " + dailyLabel(t.dailyMaxMin) : "不限"}`;
            return `每轮 ${dur(t.surfMin)} · 限速 ${dur(t.limitMin)} · 每天最多 ${dailyLabel(t.dailyMaxMin)}` + (t.sleep ? ` · 睡觉 ${t.sleep[0][0]}（周五六 ${t.sleep[1][0]}）` : "");
        }
        function cleanDomain(x) {
            let d = String(x == null ? "" : x).trim().toLowerCase();
            d = d.replace(/^[a-z][a-z0-9+.-]*:\/\//, "").replace(/[/?#].*$/, "").replace(/:\d+$/, "").replace(/^\*\./, "").replace(/^www\./, "").replace(/\.$/, "");
            if (d.length < 3 || d.length > 253 || !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(d)) return "";
            if (d.split(".").some(p => !p || p.length > 63 || p[0] === "-" || p[p.length - 1] === "-")) return "";
            return d;
        }
        const hm0 = t => String(t).replace(/^0(\d)/, "$1");
        function ruleRows(n) {
            const rows = [ {
                k: "每轮可用",
                v: surfLabel(n.surfMin)
            } ];
            if (n.surfMin !== 0 && n.surfMin !== 1440) rows.push({
                k: "用完限速",
                v: limitLabel(n.limitMin)
            }, {
                k: "每天最多",
                v: dailyLabel(n.dailyMaxMin)
            });
            return rows;
        }
        const winRows = ws => (ws || []).map(w => ({
            name: w.name || (w.kind === "open" ? "开放" : "限速"),
            kind: w.kind,
            time: hm0(w.start) + "–" + hm0(w.end)
        }));
        const sameAsTpl = (n, key) => !adjusted({
            ...n,
            template: key
        });
        function withMain(c, lastMin) {
            if (!c.main || c.main.action === "auto") return c;
            return OPEN_MINS.includes(lastMin) ? {
                ...c,
                main: {
                    action: "open",
                    minutes: lastMin,
                    text: "开放 " + minLabel(lastMin)
                }
            } : c;
        }
        function routerAlert(r, nets) {
            if (r.running === false) return {
                text: "路由器上的一点程序没在运行，稍等一会儿或重启路由器",
                title: "一点程序没在运行",
                desc: "稍等一会儿，或者重启路由器。",
                kind: "bad"
            };
            if (r.wan === false) return {
                text: "路由器连不上外网，检查上级网线或光猫",
                title: "路由器连不上外网",
                desc: "检查上级网线或光猫，通了以后自动恢复。",
                kind: "bad"
            };
            if (r.parentWifiPassword === false) return {
                text: "还没设置完：家长 WiFi 还没设密码，谁都能连上",
                go: "接着设置",
                to: "setup",
                title: "还差一步就设置好了",
                desc: "路由器已经绑定，家长 WiFi 还没设密码，谁都能连上。\n设好密码就完成了。",
                kind: "warn"
            };
            if (!nets.length) return {
                text: "孩子网络一个都没开，孩子连不上网",
                go: "去打开",
                to: "settings",
                title: "孩子网络都关着",
                desc: "孩子现在连不上网。\n打开后按规则自动管理。",
                kind: "warn"
            };
            return null;
        }
        module.exports = {
            withMain: withMain,
            routerAlert: routerAlert,
            BLOCK_CATS: BLOCK_CATS,
            catsIn: catsIn,
            catsOut: catsOut,
            blockSummary: blockSummary,
            planOn: planOn,
            kidCard: kidCard,
            SPEEDS: SPEEDS,
            speedName: speedName,
            advSummary: advSummary,
            ruleRows: ruleRows,
            winRows: winRows,
            sameAsTpl: sameAsTpl,
            minLabel: minLabel,
            openOpts: openOpts,
            OPEN_MINS: OPEN_MINS,
            cleanDomain: cleanDomain,
            tplLine: tplLine,
            SURF: SURF,
            LIMIT: LIMIT,
            DAILY: DAILY,
            TEMPLATES: TEMPLATES,
            tplOf: tplOf,
            fromTemplate: fromTemplate,
            adjusted: adjusted,
            dur: dur,
            surfLabel: surfLabel,
            limitLabel: limitLabel,
            dailyLabel: dailyLabel,
            daysLabel: daysLabel,
            hm: hm,
            usedText: usedText,
            card: card,
            planText: planText,
            ADV_DEFAULT: ADV_DEFAULT,
            advIsDefault: advIsDefault
        };
    };
    defs["usage"] = function(module, exports, require) {
        const WEEK = [ "日", "一", "二", "三", "四", "五", "六" ];
        function minText(m) {
            const h = Math.floor(m / 60), r = m % 60;
            return h ? `${h} 小时${r ? " " + r + " 分" : ""}` : `${r} 分`;
        }
        function sizeText(b) {
            if (b >= 1e9) return (b / 1e9).toFixed(1) + "GB";
            if (b >= 1e6) return Math.round(b / 1e6) + "MB";
            return Math.max(0, Math.round(b / 1e3)) + "KB";
        }
        function build(days, key, mac, last = "今天") {
            const week = (days || []).map((d, i, all) => {
                const n = (d.networks || []).find(x => x.key === key);
                const hs = n ? n.hours : [];
                const open = hs.reduce((s, h) => s + (mac ? ((h.devs || []).find(v => v.mac === mac) || {
                    openMin: 0
                }).openMin : h.openMin), 0), limit = 0;
                const dt = new Date(d.date.replace(/-/g, "/"));
                return {
                    date: d.date,
                    has: d.has !== false,
                    label: i === all.length - 1 ? last : WEEK[dt.getDay()],
                    open: open,
                    limit: limit,
                    total: open + limit,
                    md: require("./util").md(dt),
                    hours: hs,
                    events: (d.events || {})[key] || null
                };
            });
            const avgMin = week.length ? Math.round(week.reduce((s, d) => s + d.total, 0) / week.length) : 0;
            return {
                week: week,
                avgMin: avgMin
            };
        }
        function hoursOf(day, mac) {
            const out = [];
            for (let h = 0; h < 24; h++) {
                let x = (day.hours || []).find(v => v.h === h) || {
                    openMin: 0,
                    limitMin: 0,
                    bytes: 0
                };
                if (mac) {
                    const d = (x.devs || []).find(v => v.mac === mac);
                    x = d ? {
                        openMin: d.openMin,
                        bytes: d.down + d.up
                    } : {
                        openMin: 0,
                        bytes: 0
                    };
                }
                out.push({
                    h: h,
                    open: x.openMin,
                    limit: 0,
                    total: x.openMin,
                    bytes: x.bytes,
                    tip: `${String(h).padStart(2, "0")}:00–${String(h + 1).padStart(2, "0")}:00 · 在用 ${minText(x.openMin)} · ${sizeText(x.bytes)}`
                });
            }
            return out;
        }
        const LONG_MIN = 360;
        function trimHours(hours, windows, date) {
            const toM = t => +t.slice(0, 2) * 60 + +t.slice(3, 5);
            const d = new Date(date.replace(/-/g, "/")), dow = d.getDay() || 7, prev = dow === 1 ? 7 : dow - 1;
            const cover = [], skipped = [];
            for (const w of windows || []) {
                if (w.kind !== "limit") continue;
                const s = toM(w.start), e = toM(w.end), len = e > s ? e - s : 1440 - s + e;
                if (len < LONG_MIN) continue;
                let hit = false;
                if (w.days.includes(dow)) {
                    cover.push([ s, Math.min(1440, s + len) ]);
                    hit = true;
                }
                if (e <= s && w.days.includes(prev)) {
                    cover.push([ 0, e ]);
                    hit = true;
                }
                if (hit) skipped.push(`${w.name} ${w.start}–${w.end}`);
            }
            const out = hours.filter(x => x.total > 0 || !cover.some(([a, b]) => a <= x.h * 60 && (x.h + 1) * 60 <= b));
            return {
                hours: out,
                skipped: out.length < hours.length ? skipped : []
            };
        }
        function untilNow(hours, nowH, min = 7) {
            if (nowH == null) return hours;
            const n = Math.max(min, hours.filter(x => x.h <= nowH + 1).length);
            return hours.slice(0, n);
        }
        function xlabs(hours, curH) {
            const step = Math.max(1, Math.ceil(hours.length / 8));
            const out = hours.map((x, i) => ({
                h: x.h,
                t: i % step === 0 ? String(x.h) : ""
            }));
            const i = curH == null ? -1 : out.findIndex(x => x.h === curH);
            if (i >= 0) {
                out[i].t = String(curH);
                out[i].cur = true;
                if (step > 1) for (const j of [ i - 1, i + 1 ]) if (out[j]) out[j].t = "";
            }
            return out;
        }
        const TYPE = {
            phone: "手机",
            pc: "电脑",
            tv: "电视",
            other: "设备"
        };
        const temporary = mac => /^ip:k[1-3]:/.test(mac || "");
        function devName(mac, info) {
            if (temporary(mac)) return "未识别设备 · " + mac.split(":").slice(2).join(":");
            const i = info || {};
            return i.name || i.host || (TYPE[i.type] || TYPE.other) + " · " + mac.replace(/:/g, "").slice(-4).toUpperCase();
        }
        function devSub(info) {
            const i = info || {}, t = TYPE[i.type] || TYPE.other;
            if (i.name) return i.host || t;
            return i.host ? t : "没有报名字";
        }
        function devicesOf(day, devices) {
            const m = {};
            for (const x of [].concat(day)) for (const h of x && x.hours || []) for (const d of h.devs || []) {
                const x = m[d.mac] = m[d.mac] || {
                    mac: d.mac,
                    min: 0,
                    bytes: 0
                };
                x.min += d.openMin;
                x.bytes += d.down + d.up;
            }
            return Object.values(m).sort((a, b) => b.min - a.min || b.bytes - a.bytes).map(x => {
                const info = (devices || {})[x.mac] || {};
                return {
                    ...x,
                    name: devName(x.mac, info),
                    sub: devSub(info),
                    type: TYPE[info.type] ? info.type : "other",
                    minText: minText(x.min),
                    size: sizeText(x.bytes)
                };
            });
        }
        function speedText(b) {
            if (b >= 1e6) return (b / 1e6).toFixed(1) + " MB/s";
            return (b >= 1e3 ? Math.round(b / 1e3) : 0) + " KB/s";
        }
        function trend(points, n, w, h, dark) {
            const ps = (points || []).slice(-n).map(p => p[0] + p[1] < 1e3 ? 0 : p[0] + p[1]), m = ps.length;
            if (!m) return {
                svg: "",
                now: "—",
                top: ""
            };
            const max = Math.max(1, ...ps), dx = w / Math.max(1, n - 1), x0 = (n - m) * dx;
            const xy = ps.map((v, i) => [ x0 + i * dx, h - v / max * (h - 2) ]);
            const line = smooth(xy), c = dark ? "#a594ff" : "#5b3bff";
            const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">` + `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}" stop-opacity="${dark ? .45 : .3}"/><stop offset="1" stop-color="${c}" stop-opacity="0.02"/></linearGradient></defs>` + (m > 1 ? `<path d="${line} L${f(xy[m - 1][0])} ${h} L${f(xy[0][0])} ${h} Z" fill="url(#g)"/>` : "") + `<path d="${line}" fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
            return {
                svg: "data:image/svg+xml;base64," + b64(svg),
                now: speedText(ps[m - 1]),
                top: speedText(Math.max(...ps))
            };
        }
        const f = v => Math.round(v * 10) / 10;
        function smooth(p) {
            const n = p.length;
            if (n === 1) return `M${f(p[0][0])} ${f(p[0][1])}`;
            const d = [], t = [];
            for (let i = 0; i < n - 1; i++) d.push((p[i + 1][1] - p[i][1]) / (p[i + 1][0] - p[i][0]));
            t[0] = d[0];
            t[n - 1] = d[n - 2];
            for (let i = 1; i < n - 1; i++) t[i] = d[i - 1] * d[i] > 0 ? 2 / (1 / d[i - 1] + 1 / d[i]) : 0;
            let s = `M${f(p[0][0])} ${f(p[0][1])}`;
            for (let i = 0; i < n - 1; i++) {
                const h = (p[i + 1][0] - p[i][0]) / 3;
                s += ` C${f(p[i][0] + h)} ${f(p[i][1] + t[i] * h)} ${f(p[i + 1][0] - h)} ${f(p[i + 1][1] - t[i + 1] * h)} ${f(p[i + 1][0])} ${f(p[i + 1][1])}`;
            }
            return s;
        }
        function b64(str) {
            const A = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
            let o = "";
            for (let i = 0; i < str.length; i += 3) {
                const a = str.charCodeAt(i), b = str.charCodeAt(i + 1) || 0, c = str.charCodeAt(i + 2) || 0;
                o += A[a >> 2] + A[(a & 3) << 4 | b >> 4] + (i + 1 < str.length ? A[(b & 15) << 2 | c >> 6] : "=") + (i + 2 < str.length ? A[c & 63] : "=");
            }
            return o;
        }
        function bars(list, height, full) {
            const max = full || Math.max(1, ...list.map(x => x.total));
            return list.map(x => ({
                ...x,
                hb: Math.max(4, Math.round(x.total / max * height)),
                ho: Math.round(x.open / max * height),
                hl: Math.round(x.limit / max * height)
            }));
        }
        const TIERS = [ 0, 120, 240, 480, 1440 ];
        function tierH(min, height) {
            const seg = height / 4, v = Math.max(0, Math.min(1440, min));
            for (let i = 0; i < 4; i++) if (v <= TIERS[i + 1]) return Math.round((i + (v - TIERS[i]) / (TIERS[i + 1] - TIERS[i])) * seg);
            return height;
        }
        function tierBars(list, height) {
            return list.map(x => ({
                ...x,
                hb: Math.max(4, tierH(x.total, height)),
                ho: tierH(x.open, height),
                hl: 0
            }));
        }
        function tierLines(height) {
            return TIERS.slice(1).map(m => ({
                b: tierH(m, height),
                t: m / 60 + "小时"
            }));
        }
        module.exports = {
            build: build,
            hoursOf: hoursOf,
            trimHours: trimHours,
            untilNow: untilNow,
            xlabs: xlabs,
            bars: bars,
            tierH: tierH,
            tierBars: tierBars,
            tierLines: tierLines,
            minText: minText,
            sizeText: sizeText,
            temporary: temporary,
            devName: devName,
            devicesOf: devicesOf,
            speedText: speedText,
            trend: trend
        };
    };
    defs["demo"] = function(module, exports, require) {
        const R = require("./rules");
        let S = null;
        const CODE = "DEMO", NAME = "一点守护路由器 DEMO";
        const DEV = {
            pad: "5a:3c:11:8e:20:01",
            phone: "82:98:c2:c1:7f:45",
            ipad: "6e:01:a4:52:9b:30"
        };
        const PW = {
            k1: "58302716",
            k2: "47195830",
            k3: "90316284",
            admin: "home-wifi-2026"
        };
        function fresh() {
            const k1 = R.fromTemplate("lower", {
                key: "k1",
                ver: 1,
                name: "大宝的网络"
            });
            const k2 = R.fromTemplate("onDemand", {
                key: "k2",
                ver: 1,
                name: "二宝的网络"
            });
            const k3 = R.fromTemplate("upper", {
                key: "k3",
                ver: 1,
                name: "三娃的网络"
            });
            k1.block = {
                categories: [ "game" ],
                off: []
            };
            return {
                offset: 0,
                seq: 0,
                settings: {
                    globalVer: 1,
                    routerName: NAME,
                    block: {
                        custom: []
                    },
                    networks: [ k1, k2, k3 ]
                },
                on: {
                    k1: true,
                    k2: true,
                    k3: false
                },
                run: {
                    k1: {
                        mode: "open",
                        left: 22 * 60,
                        used: 38
                    },
                    k2: {
                        mode: "limit",
                        left: 0,
                        used: 15
                    },
                    k3: {
                        mode: "open",
                        left: 30 * 60,
                        used: 0
                    }
                },
                plans: {},
                hist: {
                    k1: [],
                    k2: [],
                    k3: []
                },
                parents: [ {
                    idx: 1,
                    nick: "妈妈",
                    avatar: "",
                    me: true,
                    by: 0,
                    at: now0() - 6 * 86400
                }, {
                    idx: 2,
                    nick: "爸爸",
                    avatar: "",
                    me: false,
                    by: 1,
                    at: now0() - 5 * 86400
                } ],
                ports: [ {
                    n: 1,
                    name: "lan1",
                    net: "k2",
                    link: true
                }, {
                    n: 2,
                    name: "lan2",
                    net: "k1",
                    link: true
                }, {
                    n: 3,
                    name: "lan3",
                    net: "",
                    link: true
                }, {
                    n: 4,
                    name: "lan4",
                    net: "",
                    link: false
                } ],
                pw: {
                    ...PW
                },
                devs: {
                    [DEV.pad]: {
                        name: "大宝平板",
                        host: "MatePad-11",
                        type: "phone",
                        net: "k1"
                    },
                    [DEV.phone]: {
                        name: "",
                        host: "",
                        type: "phone",
                        net: "k1"
                    },
                    [DEV.ipad]: {
                        name: "",
                        host: "iPad",
                        type: "phone",
                        net: "k2"
                    }
                }
            };
        }
        function now0() {
            return Math.floor(Date.now() / 1e3);
        }
        const now = () => now0() + (S ? S.offset : 0);
        const net = k => S.settings.networks.find(n => n.key === k);
        const midnight = t => {
            const d = new Date(t * 1e3);
            d.setHours(24, 0, 0, 0);
            return Math.floor(d / 1e3);
        };
        function on() {
            return !!S;
        }
        let from = "";
        function enter(f, side) {
            from = f || "";
            S = fresh();
            require("./tour").demoReset();
            if (side === "kid") return wx.reLaunch({
                url: "/pages/look/look?pv=1&kd=1&key=k1"
            });
            wx.switchTab({
                url: "/pages/status/status"
            });
        }
        function exit(to) {
            S = null;
            wx.reLaunch({
                url: to || "/p-setup/guide/guide?step=prepare"
            });
        }
        function back() {
            const f = from || "/p-setup/guide/guide";
            exit(f);
        }
        const current = () => ({
            deviceId: "demo",
            code: CODE,
            name: S.settings.routerName,
            demo: true
        });
        function status(k) {
            const n = net(k), r = S.run[k], p = S.plans[k], t = now();
            const base = {
                key: k,
                name: n.name,
                enabled: S.on[k],
                wifiOn: S.on[k],
                surfMin: n.surfMin,
                limitMin: n.limitMin,
                dailyMaxMin: n.dailyMaxMin,
                usedMinToday: r.used,
                onlineMinToday: r.used + (r.extra || 0),
                limitKbps: n.limitKbps == null ? 100 : n.limitKbps,
                since: t,
                want: false,
                ...p ? {
                    plan: p
                } : {}
            };
            if (!S.on[k]) return {
                ...base,
                period: "wifiOff"
            };
            if (p && p.action === "open") return {
                ...base,
                period: "tempOpen",
                next: p.until
            };
            if (p && p.action === "openAll") return {
                ...base,
                period: "allOpen",
                next: midnight(t)
            };
            if (p && p.action === "limitAll") return {
                ...base,
                period: "allLimit",
                next: midnight(t)
            };
            if (n.dailyMaxMin && r.used >= n.dailyMaxMin) return {
                ...base,
                period: "quotaDone",
                next: midnight(t)
            };
            if (n.surfMin === 0) return {
                ...base,
                period: "smartLimit",
                remainSec: midnight(t) - t
            };
            if (n.surfMin === 1440) return {
                ...base,
                period: "smartOpen",
                remainSec: midnight(t) - t
            };
            if (r.mode === "open") return {
                ...base,
                period: "smartOpen",
                remainSec: r.left
            };
            return {
                ...base,
                period: "smartLimit",
                remainSec: n.limitMin === 1440 ? midnight(t) - t : r.left,
                next: n.limitMin === 1440 ? midnight(t) : t + r.left
            };
        }
        const OPEN_P = {
            smartOpen: 1,
            fixedOpen: 1,
            tempOpen: 1,
            allOpen: 1
        };
        function isOpen(k) {
            return !!OPEN_P[status(k).period];
        }
        function setOpen(k, open) {
            const n = net(k), r = S.run[k];
            delete S.plans[k];
            if (open && n.dailyMaxMin && r.used >= n.dailyMaxMin) r.used = Math.max(0, n.dailyMaxMin - 30);
            r.mode = open ? "open" : "limit";
            r.left = (open ? n.surfMin : n.limitMin) * 60;
        }
        function once(k) {
            if (!S) return false;
            S.once = S.once || {};
            if (S.once[k]) return false;
            S.once[k] = 1;
            return true;
        }
        function forward(min) {
            const before = {};
            for (const n of S.settings.networks) before[n.key] = status(n.key).period;
            for (let m = 0; m < min; m++) {
                S.offset += 60;
                const t = now();
                for (const n of S.settings.networks) {
                    const k = n.key, r = S.run[k], p = S.plans[k];
                    if (!S.on[k]) continue;
                    if (p && p.action === "open" && t >= p.until) delete S.plans[k];
                    const st = status(k).period;
                    S.hist[k].push([ t, openNow(k) ]);
                    if (S.hist[k].length > 30) S.hist[k].shift();
                    if (st === "smartOpen" || st === "tempOpen" || st === "allOpen") r.used++;
                    if (st === "smartOpen" && n.surfMin !== 1440) {
                        r.left -= 60;
                        if (r.left <= 0) {
                            r.mode = "limit";
                            r.left = n.limitMin * 60;
                        }
                    } else if (st === "smartLimit" && n.limitMin !== 1440 && n.surfMin !== 0) {
                        r.left -= 60;
                        if (r.left <= 0) {
                            r.mode = "open";
                            r.left = n.surfMin * 60;
                        }
                    }
                }
            }
            for (const n of S.settings.networks) {
                const a = before[n.key], b = status(n.key).period;
                if (a === b || !S.on[n.key]) continue;
                if (b === "smartLimit") return `快进 ${min} 分钟：「${n.name}」这一轮用完，网速慢下来了`;
                if (b === "quotaDone") return `快进 ${min} 分钟：「${n.name}」今天的时间用完了，限速到明天 0 点`;
                if (b === "smartOpen") return `快进 ${min} 分钟：「${n.name}」限速结束，网速恢复了`;
            }
            return `快进 ${min} 分钟：孩子一直在用网，时间照常扣`;
        }
        const HOURS = {
            wd: [ 7, 8, 16, 17, 18, 19, 20 ],
            we: [ 9, 10, 11, 14, 15, 16, 17, 18, 19, 20 ]
        };
        function minutesOf(k, date) {
            const x = new Date(date.replace(/-/g, "/")), day = Math.floor(x.getTime() / 864e5), r = noise(day + (k === "k1" ? 0 : 999));
            if (k === "k2") return 15 + Math.round(r * 3) * 5;
            const md = date.slice(5), off = x.getDay() === 0 || x.getDay() === 6 || md >= "07-10" && md <= "08-31" || md >= "01-20" && md <= "02-20";
            if (x.getDay() === 6) return 90;
            return Math.min(90, off ? 70 + Math.round(r * 30) : 40 + Math.round(r * 30));
        }
        function hoursOf(k, date, total) {
            const x = new Date(date.replace(/-/g, "/")), off = x.getDay() === 0 || x.getDay() === 6, r = noise(Math.floor(x.getTime() / 864e5) + 7);
            const slots = (off ? HOURS.we : HOURS.wd).concat(off && r > .8 ? [ 22 ] : []);
            const hours = [];
            let left = total;
            for (let i = slots.length - 1; i >= 0 && left > 0; i--) {
                const h = slots[i], m = Math.min(left, h === 22 ? 10 : h >= 18 ? 25 : 12), bytes = m * 35e6;
                const devs = k === "k1" ? [ {
                    mac: DEV.pad,
                    openMin: m,
                    limitMin: 0,
                    down: Math.round(bytes * .92),
                    up: Math.round(bytes * .04)
                } ].concat(h >= 19 ? [ {
                    mac: DEV.phone,
                    openMin: Math.min(m, 8),
                    limitMin: 0,
                    down: Math.round(bytes * .04),
                    up: 2e5
                } ] : []) : [ {
                    mac: DEV.ipad,
                    openMin: m,
                    limitMin: 0,
                    down: Math.round(bytes * .95),
                    up: Math.round(bytes * .05)
                } ];
                hours.unshift({
                    h: h,
                    openMin: m,
                    limitMin: 0,
                    bytes: bytes,
                    down: Math.round(bytes * .96),
                    up: Math.round(bytes * .04),
                    devs: devs
                });
                left -= m;
            }
            return hours;
        }
        const ymdOf = ts => require("./util").ymd(new Date(ts * 1e3));
        function dayOf(date, today) {
            return {
                date: date,
                networks: [ "k1", "k2" ].map(k => ({
                    key: k,
                    hours: hoursOf(k, date, today ? S.run[k].used : minutesOf(k, date))
                }))
            };
        }
        function usage() {
            const out = [], t = now();
            for (let i = 6; i >= 0; i--) out.push(dayOf(ymdOf(t - i * 86400), i === 0));
            return out;
        }
        function summaryOf(date) {
            const nets = {};
            for (const n of dayOf(date, false).networks) {
                const h = new Array(24).fill(0), dev = {};
                let o = 0;
                for (const x of n.hours) {
                    o += x.openMin;
                    h[x.h] += x.openMin;
                    for (const v of x.devs) {
                        const d = dev[v.mac] = dev[v.mac] || {
                            m: 0,
                            h: {}
                        };
                        d.m += v.openMin;
                        d.h[x.h] = (d.h[x.h] || 0) + v.openMin;
                    }
                }
                const temp = n.key === "k2" ? 1 : noise(date.length + Date.parse(date) / 864e5) > .93 ? 1 : 0;
                nets[n.key] = {
                    o: o,
                    h: h,
                    dev: dev,
                    ev: {
                        quota: n.key === "k1" && o >= 90 ? 1 : 0,
                        temp: temp,
                        tempMin: n.key === "k2" ? o : temp * 30
                    }
                };
            }
            return {
                date: date,
                nets: nets,
                names: devInfo()
            };
        }
        function eventsOf(date) {
            const at = (h, m) => Math.floor(new Date(date.replace(/-/g, "/") + " " + h + ":" + m).getTime() / 1e3), k2m = minutesOf("k2", date);
            return {
                k1: [ {
                    t: at(0, 0),
                    e: "p",
                    p: "fixedLimit",
                    n: "睡觉",
                    x: at(7, 0),
                    d: 1
                }, {
                    t: at(7, 0),
                    e: "p",
                    p: "smartOpen",
                    r: 1800,
                    x: 0
                }, {
                    t: at(19, 5),
                    e: "u",
                    r: 1800
                }, {
                    t: at(19, 35),
                    e: "p",
                    p: "smartLimit",
                    r: 3600,
                    x: at(20, 35)
                }, {
                    t: at(20, 35),
                    e: "p",
                    p: "smartOpen",
                    r: 1800,
                    x: 0
                }, {
                    t: at(21, 0),
                    e: "p",
                    p: "fixedLimit",
                    n: "睡觉",
                    x: at(7, 0) + 86400
                } ],
                k2: [ {
                    t: at(0, 0),
                    e: "p",
                    p: "smartLimit",
                    d: 1
                }, {
                    t: at(18, 30),
                    e: "s",
                    a: "open",
                    m: k2m,
                    u: at(18, 30) + k2m * 60,
                    b: 1
                }, {
                    t: at(18, 30) + k2m * 60,
                    e: "x"
                } ]
            };
        }
        function periodEnd(t) {
            const d = new Date((t + 8 * 3600) * 1e3);
            return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 10, 1) / 1e3 - 8 * 3600;
        }
        function pay(action) {
            const t = now(), DAY = 86400;
            if (action === "status") return {
                ok: true,
                enabled: true,
                perMonth: 500,
                value: {
                    invite: 1500,
                    checkin: 15,
                    share: 500,
                    video: 30
                },
                until: periodEnd(t),
                left: 10,
                used: 2,
                serviceAt: t - 70 * DAY,
                points: {
                    bal: 1200,
                    soon: [ {
                        n: 600,
                        exp: t + 20 * DAY
                    } ]
                },
                records: [],
                log: [ {
                    at: t - DAY,
                    kind: "earn",
                    src: "checkin",
                    n: 15
                }, {
                    at: t - 6 * DAY,
                    kind: "earn",
                    src: "invite",
                    n: 1500
                }, {
                    at: t - 9 * DAY,
                    kind: "earn",
                    src: "checkin",
                    n: 15
                } ],
                invite: {
                    code: "7K3PQR",
                    max: 3,
                    used: 1,
                    list: [ {
                        at: t - 13 * DAY,
                        due: t - 6 * DAY,
                        status: "credited",
                        got: true
                    }, {
                        at: t - 2 * DAY,
                        due: t + 5 * DAY,
                        status: "pending",
                        got: false
                    } ]
                }
            };
            throw {
                code: "DEMO",
                msg: "示例里不能结清"
            };
        }
        function cloud(op, q) {
            const t = now(), DAY = 86400;
            if (op === "usageHistory") {
                const days = [];
                for (let i = 7; i >= 1; i--) {
                    const date = ymdOf(t - i * DAY);
                    days.push({
                        ...dayOf(date, false),
                        events: eventsOf(date),
                        has: true
                    });
                }
                return {
                    ok: true,
                    days: days,
                    devices: devInfo()
                };
            }
            if (op === "usageStats" && q.date) {
                const US = require("./usagestats"), r = q.date <= ymdOf(t - DAY) ? summaryOf(q.date) : null, detail = r ? US.dayOf(r, q.net, q.mac || "") : null;
                return {
                    ok: true,
                    date: q.date,
                    detail: detail,
                    names: r ? r.names || {} : {}
                };
            }
            if (op === "usageStats") {
                const US = require("./usagestats"), rows = [];
                for (let i = 1; i <= 2 * q.span; i++) rows.push(summaryOf(ymdOf(t - i * DAY)));
                return {
                    ok: true,
                    ...US.stats(rows, {
                        to: ymdOf(t - DAY),
                        span: q.span,
                        key: q.net,
                        mac: q.mac || ""
                    })
                };
            }
            if (op === "readMine") return {
                ok: true,
                on: true,
                n: 20,
                nr: 8,
                nw: 12,
                today: []
            };
            if (op === "memberInfo") return {
                ok: true,
                open: true,
                until: periodEnd(t),
                serviceAt: t - 70 * DAY,
                seenAt: t
            };
            throw {
                code: "DEMO",
                msg: "示例里不连云端"
            };
        }
        function openNow(k) {
            const st = status(k);
            return S.on[k] && st.period !== "wifiOff" && !/Limit|quotaDone/.test(st.period);
        }
        function openAt(k, ts) {
            const h = S.hist[k] || [];
            for (let i = h.length - 1; i >= 0; i--) if (h[i][0] <= ts) return h[i][1];
            return openNow(k);
        }
        const noise = x => {
            const v = Math.sin(x * 12.9898 + 78.233) * 43758.5453;
            return v - Math.floor(v);
        };
        function speed() {
            const t = Math.floor(now() / 10);
            return S.settings.networks.map(n => {
                const k = n.key, base = k === "k1" ? 26e5 : 19e5, points = [];
                for (let i = 59; i >= 0; i--) {
                    const x = t - i;
                    if (!S.on[k]) {
                        points.push([ 0, 0 ]);
                        continue;
                    }
                    const w = Math.sin(x / 4.7) * .22 + Math.sin(x / 1.9 + 1.3) * .12 + (noise(x) - .5) * .35 + (noise(x * 3.1) > .92 ? .45 : 0);
                    const o = openAt(k, x * 10), was = openAt(k, (x - 1) * 10);
                    const lvl = o === was ? o ? 1 : 0 : .35;
                    const down = lvl > 0 ? base * lvl * (1 + w) : 11e3 * (1 + w * .6);
                    points.push([ Math.max(800, Math.round(down)), Math.max(300, Math.round(down * (lvl > 0 ? .035 : .12))) ]);
                }
                return {
                    key: k,
                    points: points
                };
            });
        }
        const devInfo = () => {
            const o = {};
            for (const m in S.devs) o[m] = {
                name: S.devs[m].name,
                host: S.devs[m].host,
                type: S.devs[m].type
            };
            return o;
        };
        const VERSION = "2.4.0";
        const CMD = {
            today: a => [ "today", a ],
            settings: (a, base) => [ "settings", {
                ...a,
                base: base || {}
            } ],
            wifiToggle: a => [ "wifi", {
                op: "toggle",
                key: a.key,
                on: a.on
            } ],
            wifiPw: a => [ "wifi", a.key === "admin" ? {
                op: "setParent",
                password: a.password
            } : {
                op: "regen",
                key: a.key,
                password: a.password
            } ],
            profile: a => [ "parents", {
                op: "profile",
                ...a
            } ]
        };
        function snap(t) {
            const st = api("status"), w = api("wifi");
            return {
                v: 1,
                at: t,
                tags: {
                    router: "d" + t,
                    networks: "d" + t,
                    settings: "d" + t,
                    wifi: "d" + t,
                    parents: "d" + t
                },
                router: st.router,
                networks: st.networks,
                settings: JSON.parse(JSON.stringify(S.settings)),
                wifi: {
                    kids: w.kids,
                    parent: {
                        ssid: "DOTI-DEMO-ADMIN",
                        set: true
                    }
                },
                parents: S.parents.map(x => ({
                    ...x
                }))
            };
        }
        function api(path, opt) {
            const method = opt && opt.method || "GET", q = opt && opt.data || {}, t = now();
            const ok = x => ({
                ok: true,
                now: t,
                ...x
            });
            const [p, qs] = path.split("?");
            if (p === "status") return ok({
                router: {
                    code: CODE,
                    name: S.settings.routerName,
                    version: VERSION,
                    wan: true,
                    registered: true,
                    parentWifiPassword: true,
                    clockSynced: true,
                    ports: S.ports.map(x => ({
                        ...x
                    }))
                },
                networks: speed().map(x => {
                    const p = x.points[x.points.length - 1];
                    return {
                        ...status(x.key),
                        speed: {
                            down: p[0],
                            up: p[1]
                        }
                    };
                })
            });
            if (p === "settings" && method === "GET") return ok({
                settings: JSON.parse(JSON.stringify(S.settings))
            });
            if (p === "settings") {
                for (const n of q.networks || []) {
                    const i = S.settings.networks.findIndex(x => x.key === n.key);
                    S.settings.networks[i] = {
                        ...n,
                        ver: S.settings.networks[i].ver + 1
                    };
                }
                if (q.routerName != null) S.settings.routerName = String(q.routerName).trim().slice(0, 12) || NAME;
                if (q.block) S.settings.block = q.block;
                if (q.routerName != null || q.block) S.settings.globalVer++;
                return ok({
                    settings: JSON.parse(JSON.stringify(S.settings)),
                    conflicts: [],
                    applied: true
                });
            }
            if (p === "today") {
                if (q.action === "auto") delete S.plans[q.key]; else S.plans[q.key] = {
                    seq: ++S.seq,
                    action: q.action,
                    at: t,
                    by: 1,
                    ...q.action === "open" ? {
                        minutes: q.minutes,
                        until: t + q.minutes * 60
                    } : {}
                };
                return ok({
                    network: status(q.key),
                    applied: true
                });
            }
            if (p === "wifi" && method === "GET") {
                const show = qs && qs.replace("show=", "");
                if (show) return ok({
                    key: show,
                    password: S.pw[show]
                });
                return ok({
                    kids: S.settings.networks.map((n, i) => ({
                        key: n.key,
                        ssid: "DOTI-DEMO-0" + (i + 1),
                        on: S.on[n.key]
                    })),
                    parent: [ {
                        key: "admin",
                        ssid: "DOTI-DEMO-ADMIN",
                        ours: true
                    } ]
                });
            }
            if (p === "wifi") {
                if (q.op === "toggle") {
                    S.on[q.key] = q.on;
                    return ok({
                        key: q.key,
                        want: q.on
                    });
                }
                if (q.op === "regen") {
                    S.pw[q.key] = q.password || String(Math.floor(1e7 + Math.random() * 9e7));
                    return ok({
                        key: q.key,
                        ssid: "DOTI-DEMO-0" + q.key.slice(1),
                        password: S.pw[q.key]
                    });
                }
                if (q.op === "setParent") {
                    S.pw.admin = q.password;
                    return ok({
                        key: "admin",
                        ssid: "DOTI-DEMO-ADMIN"
                    });
                }
            }
            if (p === "usage") return ok({
                days: usage(),
                devices: devInfo()
            });
            if (p === "speed") return ok({
                step: 10,
                networks: speed()
            });
            if (p === "ports" && method === "GET") return ok({
                ports: S.ports.map(x => ({
                    ...x
                }))
            });
            if (p === "portbind") {
                if (q.confirm !== true || typeof q.port !== "string") return {
                    ok: false,
                    error: "BAD_REQUEST",
                    msg: "参数不对"
                };
                const x = S.ports.find(v => v.name === q.port), to = q.net ? String(q.net) : "";
                if (!x) return {
                    ok: false,
                    error: "BAD_PORT",
                    msg: "这个网口现在不能绑定，请刷新后再试"
                };
                if (to && !S.settings.networks.some(n => n.key === to)) return {
                    ok: false,
                    error: "BAD_REQUEST",
                    msg: "参数不对"
                };
                if (!x.net && S.ports.filter(v => !v.net).length <= 1) return {
                    ok: false,
                    error: "LAST_LAN",
                    msg: "家里原来的网络要留一个网口，这个不能再分出去"
                };
                x.net = to;
                return ok({
                    ports: S.ports.map(v => ({
                        ...v
                    }))
                });
            }
            if (p === "device" && S.devs[q.mac]) {
                S.devs[q.mac].name = String(q.name || "").trim().slice(0, 10);
                return ok({
                    device: {
                        mac: q.mac,
                        ...devInfo()[q.mac]
                    }
                });
            }
            if (p === "parents" && method === "GET") return ok({
                parents: S.parents.map(x => ({
                    ...x
                })),
                max: 10
            });
            if (p === "parents") {
                if (q.op === "profile") {
                    const me = S.parents[q.idx ? q.idx - 1 : 0];
                    if (!me) return {
                        ok: false,
                        error: "BAD_REQUEST",
                        msg: "示例里不能这样做"
                    };
                    if (q.nick != null) me.nick = q.nick || "妈妈";
                    if (q.avatar != null) me.avatar = q.avatar;
                }
                if (q.op === "remove") S.parents = S.parents.filter(x => x.idx !== q.idx);
                return ok({
                    parents: S.parents.map(x => ({
                        ...x
                    })),
                    max: 10
                });
            }
            if (p === "snapshot") return ok({
                snapshot: snap(t),
                me: 1
            });
            if (p === "cmd") {
                const a = q.args || {}, x = CMD[q.type] && CMD[q.type](a, q.base);
                if (!x) return {
                    ok: false,
                    error: "BAD_REQUEST",
                    msg: "示例里不能这样做"
                };
                const r = api(x[0], {
                    method: "POST",
                    data: x[1]
                });
                if (!r.ok) return r;
                return ok({
                    result: r,
                    applied: true,
                    snapshot: snap(now()),
                    me: 1
                });
            }
            if (p === "unbind" && q.confirm === "UNBIND") return ok({});
            return {
                ok: false,
                error: "BAD_REQUEST",
                msg: "示例里不能这样做"
            };
        }
        module.exports = {
            on: on,
            enter: enter,
            exit: exit,
            current: current,
            api: api,
            cloud: cloud,
            pay: pay,
            forward: forward,
            isOpen: isOpen,
            setOpen: setOpen,
            once: once,
            NAME: NAME,
            back: back,
            VERSION: VERSION
        };
    };
    window.DotiDemo = {
        rules: req("rules"),
        usage: req("usage"),
        demo: req("demo")
    };
})();
