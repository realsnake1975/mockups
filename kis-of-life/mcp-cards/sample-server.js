// 시안용 가짜 서버. 모두 예시 값이에요.
(() => {
  const names = [['122630', 'KODEX 레버리지'], ['488080', 'TIGER 반도체TOP10레버리지'], ['418660', 'TIGER 미국나스닥100레버리지(합성)'], ['233740', 'KODEX 코스닥150레버리지']];
  const S = window.S = { mode: 'DRY_RUN', real: {}, on: {}, waiting: {}, applied: false, expired: false, max: 500000 };
  names.forEach(n => { S.real[n[0]] = false; S.on[n[0]] = true; });
  const out = o => ({ content: [{ type: 'text', text: JSON.stringify(o) }] });
  const err = m => ({ isError: true, content: [{ type: 'text', text: m }] });
  const ov = () => { const stocks = names.map(([code, name], i) => { const live = S.real[code], en = S.on[code];
      const blockers = []; if (!en) blockers.push('규칙이 꺼져 있어요'); if (!live) blockers.push('규칙 모드가 연습이에요');
      return { market: 'KR', code, exchange: null, name, ownMode: 'LIVE', mode: 'LIVE', real: live && en, rules: [{ kind: 'ALGO', id: i + 1, label: '이동평균 교차', summary: '한 번에 500,000원 매수', enabled: en, mode: live ? 'LIVE' : 'DRY_RUN', heldQuantity: i == 2 ? 12 : 0, perBuy: 500000, real: live && en, blockers }] }; });
    return { view: 'autoTrading', settings: { mode: S.mode, maxOrderAmount: S.max, maxDailyAmount: 1000000, maxDailyOrders: 10, autoOrderType: 'MARKET', usMaxOrderUsd: 500, usMaxDailyUsd: 1000, usMaxDailyOrders: 10 }, liveAllowed: true, realStocks: stocks.filter(s => s.real).length, stocks }; };
  const change = (title, lines, notes, realMoney, confirmLabel, run) => { S.change = { view: 'change', state: 'WAITING', confirmationId: 'c1', title, lines, notes, realMoney, confirmLabel, cardMayConfirm: !S.readOnly, expiresInMinutes: 30, confirmUrl: 'https://desk.example.ts.net/changes/c1', next: '' }; S.run = run; return out(S.change); };
  window.press = () => { S.run(); S.change.state = 'APPLIED'; };
  window.server = async (name, a) => { await new Promise(r => setTimeout(r, 30));
    if (name === 'show_auto_trading') return S.empty ? out({ ...ov(), stocks: [], realStocks: 0 }) : out(ov());
    if (name === 'preview_mode_change') { const n = a.codes.map(c => names.find(x => x[0] === c)); const live = a.mode === 'LIVE';
      return change((n.length > 1 ? n.length + '종목' : n[0][1]) + (live ? ' 실전' : ' 연습') + '으로 바꾸기', n.map(x => ({ label: x[1] + ' 이동평균 교차 규칙', before: live ? '연습' : '실전', after: live ? '실전' : '연습' })), live ? [`누르면 규칙 ${n.length}개가 조건이 맞을 때 실제 돈으로 주문해요.`, '실제 주문이 나가는 국내 규칙이 같은 날 모두 사면 2,000,000원이에요. 하루 한도는 1,000,000원이라, 넘는 주문은 거절돼요.'] : [], live, live ? '실전으로 바꾸기' : '연습으로 바꾸기', () => a.codes.forEach(c => { S.real[c] = live; })); }
    if (name === 'preview_rule_change') { const n = names[a.id - 1]; return change(`${n[1]} 이동평균 교차 규칙 ${a.change === 'OFF' ? '끄기' : a.change === 'ON' ? '켜기' : '삭제'}`, [{ label: n[1] + ' 이동평균 교차', before: '켜짐', after: '꺼짐' }], [], false, '끄기', () => { S.on[n[0]] = false; }); }
    if (name === 'preview_trading_settings') { window.gotSettings = a; return a.maxDailyOrders > 100 ? err('하루 주문 횟수는 1~100건이에요.') : change('자동매매 전체 설정 바꾸기', [{ label: '1건 한도', before: '500,000원', after: '300,000원' }], [], false, '저장', () => { S.max = a.maxOrderAmount; }); }
    if (name === 'confirm_change') { window.press(); return out(S.change); }
    if (name === 'get_change_status') return S.expired ? err('확인 번호가 없거나 만료됐어요(30분). 다시 미리보기 하세요.') : out(S.change);
    if (name === 'preview_domestic_order') return out({ view: 'order', confirmationId: 'o1', expiresInSeconds: S.ttl || 120, mode: S.orderMode || 'LIVE', modeMeaning: S.orderMode === 'DRY_RUN' ? '연습: 확인해도 기록만 하고 실제 주문은 내지 않아요.' : '실전: 확인하면 실제로 주문해요.', preview: { code: '005930', name: '삼성전자', side: 'BUY', type: 'MARKET', currentPrice: 70000, quantity: 3, estimatedAmount: 210000, available: 14, averagePrice: null }, limits: {} });
    if (name === 'place_domestic_order') return S.orderFails ? err('확인 번호가 없거나 만료됐어요.') : out({ placed: true, order: { status: 'SUBMITTED', message: null } });
    if (name === 'preview_us_order') return out({ view: 'usOrder', confirmationId: 'o2', expiresInSeconds: 120, mode: 'LIVE', modeMeaning: '실전: 확인하면 실제로 주문해요.', preview: { exchange: 'NAS', symbol: 'AAPL', name: '애플', side: 'SELL', currentPrice: 200.5, limitPrice: 200, quantity: 1, estimatedUsd: 200, available: 5, sessionOpen: false, sessionHours: '23:30~06:00' } });
    if (name === 'preview_order_change') return out({ view: 'orderChange', confirmationId: 'o3', expiresInSeconds: 120, summary: '삼성전자 매수 3주 주문을 취소해요.', preview: { action: 'CANCEL' } });
    if (name === 'confirm_order_change') return out({ done: true, message: '취소했어요.' });
    return err('no tool ' + name); };
})();
