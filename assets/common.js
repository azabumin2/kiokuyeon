// Shared helpers: Firebase setup, Japanese/Korean UI text, DOM helpers, image resizing.
(function () {
  'use strict';

  // ---------- Firebase ----------
  const cfg = window.FIREBASE_CONFIG || {};
  const configured = !!(cfg.apiKey && !String(cfg.apiKey).startsWith('REPLACE'));
  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  const useEmulator = local && new URLSearchParams(location.search).has('emulator');
  let auth = null, db = null;
  if (configured || useEmulator) {
    firebase.initializeApp(configured ? cfg : { apiKey: 'demo-key', authDomain: 'localhost', projectId: 'demo-kiokuyeon' });
    auth = firebase.auth();
    db = firebase.firestore();
    if (useEmulator) {
      auth.useEmulator('http://127.0.0.1:9099');
      db.useEmulator('127.0.0.1', 8080);
    }
  }
  const ts = () => firebase.firestore.FieldValue.serverTimestamp();

  // Sign-in methods offered to members. Microsoft needs an app registered in Azure first
  // (see README), so it stays hidden until AUTH_OPTIONS.microsoft is set to true in firebase-config.js.
  const authOptions = Object.assign({ microsoft: false }, window.AUTH_OPTIONS || {});

  async function signIn(kind) {
    let provider;
    if (kind === 'microsoft') {
      provider = new firebase.auth.OAuthProvider('microsoft.com');
    } else {
      provider = new firebase.auth.GoogleAuthProvider();
    }
    provider.setCustomParameters({ prompt: 'select_account' });
    try {
      await auth.signInWithPopup(provider);
    } catch (e) {
      // Some phone browsers block pop-ups; fall back to a full-page redirect.
      if (e && (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment')) {
        await auth.signInWithRedirect(provider);
      } else if (!(e && e.code === 'auth/popup-closed-by-user')) {
        throw e;
      }
    }
  }

  // ---------- E-mail + password ----------
  // Any mail address (Naver, Yahoo, Outlook …) can be used. New accounts must open the confirmation
  // link before they can submit a profile (also enforced in firestore.rules).
  const backUrl = () => ({ url: location.origin + location.pathname + '?lang=' + lang });
  async function emailSignUp(email, password) {
    auth.languageCode = lang;
    const cred = await auth.createUserWithEmailAndPassword(email, password);
    await cred.user.sendEmailVerification(backUrl());
  }
  function emailSignIn(email, password) { return auth.signInWithEmailAndPassword(email, password); }
  function resetPassword(email) { auth.languageCode = lang; return auth.sendPasswordResetEmail(email, backUrl()); }
  function resendVerification() { auth.languageCode = lang; return auth.currentUser.sendEmailVerification(backUrl()); }
  const needsVerification = (u) => !!u && !u.emailVerified && u.providerData.some((p) => p.providerId === 'password');

  // Readable messages for sign-in errors.
  function authFail(e) {
    const map = {
      'auth/invalid-email': 'authBadEmail', 'auth/missing-email': 'authBadEmail',
      'auth/invalid-credential': 'authWrongPw', 'auth/wrong-password': 'authWrongPw', 'auth/user-not-found': 'authWrongPw',
      'auth/invalid-login-credentials': 'authWrongPw',
      'auth/email-already-in-use': 'authInUse', 'auth/weak-password': 'authWeakPw',
      'auth/too-many-requests': 'authTooMany', 'auth/account-exists-with-different-credential': 'authOtherMethod',
      'auth/operation-not-allowed': 'authNotEnabled', 'auth/network-request-failed': 'authNetwork',
    };
    const key = e && map[e.code];
    if (!key) return fail(e);
    console.warn(e);
    toast(t(key), true);
  }
  // ---------- Language ----------
  const STR = {
    brand: { ja: '未来結婚情報', ko: '미래결혼정보' },
    tagline: { ja: '日韓国際結婚相談', ko: '한일 국제결혼 상담' },
    login: { ja: 'Googleでログイン', ko: 'Google로 로그인' },
    logout: { ja: 'ログアウト', ko: '로그아웃' },
    save: { ja: '保存する', ko: '저장' },
    cancel: { ja: 'キャンセル', ko: '취소' },
    back: { ja: '戻る', ko: '돌아가기' },
    edit: { ja: '編集', ko: '수정' },
    delete: { ja: '削除', ko: '삭제' },
    search: { ja: '検索', ko: '검색' },
    loading: { ja: '読み込み中…', ko: '불러오는 중…' },
    saved: { ja: '保存しました。', ko: '저장했습니다.' },
    error: { ja: 'エラーが発生しました。時間をおいて再度お試しください。', ko: '오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' },
    denied: { ja: 'この操作の権限がありません。', ko: '이 작업을 할 권한이 없습니다.' },
    notConfigured: { ja: 'Firebaseの設定（assets/firebase-config.js）がまだ入力されていません。', ko: 'Firebase 설정（assets/firebase-config.js）이 아직 입력되지 않았습니다.' },
    female: { ja: '女性', ko: '여성' },
    male: { ja: '男性', ko: '남성' },
    age: { ja: '年齢', ko: '나이' },
    ageAuto: { ja: '年齢（自動計算）', ko: '나이（자동 계산）' },
    required: { ja: '必須', ko: '필수' },
    requiredMissing: { ja: '必須項目を入力してください：', ko: '필수 항목을 입력해 주세요: ' },
    photo: { ja: '写真', ko: '사진' },
    photoPick: { ja: '写真を選ぶ（JPEG・PNG）', ko: '사진 선택（JPEG·PNG）' },
    photoRemove: { ja: '写真を削除', ko: '사진 삭제' },
    photo1: { ja: '写真1（メイン）', ko: '사진 1（대표）' },
    photo2: { ja: '写真2', ko: '사진 2' },
    photoZoom: { ja: '写真を大きく表示', ko: '사진 크게 보기' },
    familyAdd: { ja: '＋ 家族を追加', ko: '＋ 가족 추가' },
    familyRemove: { ja: 'この行を削除', ko: '이 줄 삭제' },
    close: { ja: '閉じる', ko: '닫기' },
    photoBad: { ja: 'JPEGまたはPNGの画像（20MBまで）を選んでください。', ko: 'JPEG 또는 PNG 이미지（20MB 이하）를 선택해 주세요.' },
    confirmDelete: { ja: '削除すると元に戻せません。削除しますか？', ko: '삭제하면 되돌릴 수 없습니다. 삭제할까요?' },
    st_submitted: { ja: '受付済み（確認待ち）', ko: '접수 완료（확인 대기）' },
    st_reviewing: { ja: '確認中', ko: '확인 중' },
    st_returned: { ja: '修正のお願い', ko: '수정 요청' },
    st_approved: { ja: '登録完了', ko: '등록 완료' },
    st_rejected: { ja: 'お見送り', ko: '반려' },
    loginMicrosoft: { ja: 'Microsoft・Outlookでログイン', ko: 'Microsoft·Outlook으로 로그인' },
    authBadEmail: { ja: 'メールアドレスの形式が正しくありません。', ko: '이메일 주소 형식이 올바르지 않습니다.' },
    authWrongPw: { ja: 'メールアドレスまたはパスワードが違います。', ko: '이메일 주소 또는 비밀번호가 틀립니다.' },
    authInUse: { ja: 'このメールアドレスは登録済みです。ログインするか、パスワードの再設定をお試しください。（Googleで登録された方は「Googleでログイン」をお使いください）', ko: '이미 등록된 이메일 주소입니다. 로그인하거나 비밀번호 재설정을 해 주세요.（Google로 등록하신 분은 「Google로 로그인」을 이용해 주세요）' },
    authWeakPw: { ja: 'パスワードは8文字以上にしてください。', ko: '비밀번호는 8자 이상으로 해 주세요.' },
    authTooMany: { ja: '試行回数が多すぎます。しばらくしてからお試しください。', ko: '시도 횟수가 너무 많습니다. 잠시 후 다시 시도해 주세요.' },
    authOtherMethod: { ja: 'このメールアドレスは別の方法（Google・メールアドレスなど）で登録されています。最初に使った方法でログインしてください。', ko: '이 이메일 주소는 다른 방법（Google·이메일 등）으로 등록되어 있습니다. 처음 사용하신 방법으로 로그인해 주세요.' },
    authNotEnabled: { ja: 'このログイン方法は現在準備中です。', ko: '이 로그인 방법은 현재 준비 중입니다.' },
    authNetwork: { ja: '通信に失敗しました。接続を確認してください。', ko: '통신에 실패했습니다. 인터넷 연결을 확인해 주세요.' },
  };
  // English is offered only where assets/en.js is loaded (the registration page, not the admin screen).
  const EN = window.KC_EN ? window.KC_EN.TEXT : null;
  const LANGS = [['ja', '日本語'], ['ko', '한국어']].concat(EN ? [['en', 'English']] : []);
  const known = (v) => LANGS.some(([code]) => code === v);
  // Order: ?lang= in the link (sent by the homepage), the last choice on this device, the browser language, Japanese.
  let lang = '';
  try { lang = localStorage.getItem('kiokuyeon-lang') || ''; } catch (e) { /* storage unavailable */ }
  if (!known(lang)) lang = (navigator.language || '').toLowerCase().slice(0, 2);
  if (!known(lang)) lang = 'ja';
  const asked = new URLSearchParams(location.search).get('lang');
  if (known(asked)) setLang(asked);
  document.documentElement.lang = lang;

  const extra = {};
  function addStrings(map) { Object.assign(extra, map); }
  function t(key) { const s = extra[key] || STR[key]; return !s ? key : lang === 'en' ? EN[key] || s.ja : s[lang]; }
  function setLang(next) {
    lang = next;
    try { localStorage.setItem('kiokuyeon-lang', next); } catch (e) { /* ignore */ }
    document.documentElement.lang = next;
  }
  // A choice made on the page wins over the ?lang= of the link when the page is reloaded.
  function dropLangParam() {
    const u = new URL(location.href);
    if (u.searchParams.has('lang')) { u.searchParams.delete('lang'); history.replaceState(null, '', u); }
  }
  // Text in brackets, full-width in Japanese and Korean.
  const paren = (text) => (lang === 'en' ? ' (' + text + ')' : '（' + text + '）');
  function langSwitch(onChange) {
    const wrap = el('div', { class: 'lang' });
    LANGS.forEach(([code, name]) => {
      const b = el('button', { type: 'button', class: code === lang ? 'on' : '', 'aria-pressed': String(code === lang) }, name);
      b.addEventListener('click', () => { setLang(code); dropLangParam(); onChange(); });
      wrap.append(b);
    });
    return wrap;
  }

  // ---------- DOM ----------
  function el(tag, attrs, ...children) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k.startsWith('on') && typeof v === 'function') n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    for (const c of children.flat()) if (c != null && c !== false) n.append(c instanceof Node ? c : String(c));
    return n;
  }
  function toast(msg, bad) {
    const n = el('div', { class: 'toast' + (bad ? ' bad' : ''), role: 'status' }, msg);
    document.body.append(n);
    setTimeout(() => n.remove(), 3500);
  }
  function fail(e) {
    console.error(e);
    toast(e && e.code === 'permission-denied' ? t('denied') : t('error'), true);
  }

  // Age in full years, computed for today's date in Japan time.
  function ageFrom(birth) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(birth || '');
    if (!m) return null;
    const now = new Date(Date.now() + 9 * 3600000);
    let age = now.getUTCFullYear() - +m[1];
    if (now.getUTCMonth() + 1 < +m[2] || (now.getUTCMonth() + 1 === +m[2] && now.getUTCDate() < +m[3])) age--;
    return age >= 0 && age < 130 ? age : null;
  }
  function fmtTime(v) {
    const d = v && v.toDate ? v.toDate() : (v instanceof Date ? v : null);
    if (!d) return '';
    return d.toLocaleString({ ko: 'ko-KR', en: 'en-GB' }[lang] || 'ja-JP', { timeZone: 'Asia/Tokyo', year: 'numeric', month: lang === 'en' ? 'short' : '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
  }

  // ---------- Form rendering ----------
  const changed = (n) => n.dispatchEvent(new Event('change', { bubbles: true }));
  // Row of toggle buttons; pressing the chosen one again clears it (single choice unless multi).
  function chips(opts, picked, multi, label) {
    const row = el('div', { class: 'chips', role: 'group', 'aria-label': label });
    opts.forEach((x) => row.append(el('button', { type: 'button', class: 'chip', 'data-v': x.code, 'aria-pressed': String(picked.includes(x.code)), onclick: (e) => {
      const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
      if (!multi) row.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', 'false'));
      e.currentTarget.setAttribute('aria-pressed', String(on));
      changed(row);
    } }, x[lang])));
    return { node: row, read: () => [...row.querySelectorAll('[aria-pressed="true"]')].map((b) => b.dataset.v) };
  }
  // One single-choice row per entry; the value is a map { entry code: choice code }.
  function choiceList(entries, optsOf, value, cls) {
    const box = el('div', { class: cls }), rows = [];
    entries.forEach((e) => {
      const c = chips(optsOf(e), [(value || {})[e.code]], false, e[lang]);
      rows.push([e.code, c]);
      box.append(el('div', { class: 'choice-row' }, el('span', {}, e[lang]), c.node));
    });
    return { node: box, read: () => {
      const out = {};
      rows.forEach(([k, c]) => { const v = c.read()[0]; if (v) out[k] = v; });
      return Object.keys(out).length ? out : null;
    } };
  }
  function familyEditor(f, value, id) {
    const rows = el('div', { class: 'fam-rows' });
    let seq = 0;
    const add = el('button', { type: 'button', class: 'secondary' }, t('familyAdd'));
    const limit = () => { add.disabled = rows.childElementCount >= f.max; };
    const addRow = (v) => {
      const row = el('div', { class: 'fam-row' }, el('div', { class: 'form-grid' }, KF.FAMILY.map((x) => fieldInput(x, 'f', v[x.k], id + '-' + seq))),
        el('button', { type: 'button', class: 'danger small', onclick: () => { row.remove(); limit(); changed(rows); } }, t('familyRemove')));
      seq++;
      rows.append(row); limit();
      return row;
    };
    (Array.isArray(value) ? value : []).forEach(addRow);
    add.addEventListener('click', () => addRow({}).querySelector('select').focus());
    return { node: el('div', {}, rows, add), read: () => {
      const list = [...rows.children].map((r) => readFields(r, KF.FAMILY)).filter((v) => Object.keys(v).length);
      return list.length ? list : null;
    } };
  }
  const COMPOSITE = {
    checks: (f, value) => { const c = chips(f.opts, Array.isArray(value) ? value : [], true, f[lang]); return { node: c.node, read: () => { const v = c.read(); return v.length ? v : null; } }; },
    grades: (f, value) => choiceList(f.topics, () => f.levels, value, 'grades'),
    qa: (f, value) => choiceList(f.items, (q) => q.a, value, 'qa-form'),
    family: familyEditor,
  };
  // Fields replaced by newer ones stay in the form only while they still hold a value.
  const inForm = (f, values) => !f.legacy || ((values || {})[f.k] != null && values[f.k] !== '');

  function fieldInput(f, g, value, idPrefix) {
    const id = (idPrefix || 'f') + '-' + f.k;
    const hint = f.hint ? el('small', { class: 'hint' }, f.hint[lang]) : null;
    if (COMPOSITE[f.type]) {
      const box = COMPOSITE[f.type](f, value, id);
      const n = el('div', { class: 'field wide', role: 'group', 'aria-labelledby': id + '-label', 'data-k': f.k },
        el('span', { id: id + '-label' }, KF.label(f, g, lang)), hint, box.node);
      n.readValue = box.read;
      return n;
    }
    const v = value == null ? '' : String(value);
    let input;
    if (f.type === 'select') {
      const cur = f.parse && v ? f.parse(v) : v;
      input = el('select', { id, name: f.k }, el('option', { value: '' }, '—'),
        f.opts.map((x) => el('option', { value: x.code, selected: x.code === cur }, x[lang])),
        // Text saved before the field became a list stays visible instead of being dropped.
        f.parse && cur && !f.opts.some((x) => x.code === cur) ? el('option', { value: cur, selected: true }, cur) : null);
    } else if (f.type === 'textarea') {
      input = el('textarea', { id, name: f.k, maxlength: f.max, rows: f.rows || 4 });
      input.value = v;
    } else {
      input = el('input', { id, name: f.k, type: f.type, value: v,
        maxlength: f.type === 'number' || f.type === 'date' ? null : f.max,
        min: f.type === 'number' ? f.min : null, max: f.type === 'number' ? f.max : null,
        inputmode: f.type === 'number' ? 'numeric' : null });
    }
    if (f.req) input.required = true;
    return el('label', { class: 'field' + (f.type === 'textarea' || f.wide ? ' wide' : ''), for: id },
      el('span', {}, KF.label(f, g, lang), f.req ? el('em', {}, t('required')) : null), hint, input);
  }
  function readFields(root, fields) {
    const out = {};
    fields.forEach((f) => {
      if (COMPOSITE[f.type]) {
        const box = root.querySelector('[data-k="' + f.k + '"]'), val = box && box.readValue();
        if (val) out[f.k] = val;
        return;
      }
      const n = root.querySelector('[name="' + f.k + '"]');
      if (!n) return;
      const v = n.value.trim();
      if (v === '') return;
      out[f.k] = f.type === 'number' ? Number(v) : v;
    });
    return out;
  }
  function missing(values, fields, g) {
    return fields.filter((f) => f.req && (values[f.k] == null || values[f.k] === '')).map((f) => KF.label(f, g, lang));
  }
  function display(f, g, value) {
    if (value == null || value === '') return '';
    if (f.type === 'checks') return Array.isArray(value) ? f.opts.filter((x) => value.includes(x.code)).map((x) => x[lang]).join(lang === 'en' ? ', ' : '・') : '';
    return f.type === 'select' ? KF.optionLabel(f, value, lang) : String(value);
  }

  // ---------- Profile sheet (read-only view shared by the member page and the admin screen) ----------
  const prBox = (title, text) => el('div', { class: 'prbox' }, el('h3', {}, title), el('p', {}, text));
  // Japanese pages show the era year as well, e.g. 昭和47年/1972年.
  function birthYear(y) {
    if (lang === 'ko') return y + '년';
    if (lang === 'en') return String(y);
    const era = [[2019, '令和'], [1989, '平成'], [1926, '昭和'], [1912, '大正']].find(([from]) => y >= from);
    return (era ? era[1] + (y === era[0] ? '元' : y - era[0] + 1) + '年/' : '') + y + '年';
  }
  function familyTable(list) {
    return el('div', { class: 'table-wrap' }, el('table', { class: 'fam-table' }, el('thead', {}, el('tr', {}, KF.FAMILY.map((x) => el('th', {}, x[lang])))),
      el('tbody', {}, list.map((r) => el('tr', {}, KF.FAMILY.map((x) => el('td', {}, x.k === 'year' && r.year ? birthYear(r.year) : display(x, 'f', r[x.k]))))))));
  }
  function gradesView(f, value) {
    return el('div', {}, f.levels.map((lv) => {
      const hit = f.topics.filter((x) => value[x.code] === lv.code);
      return hit.length ? [el('h4', {}, lv[lang]), el('div', { class: 'chips' }, hit.map((x) => el('span', { class: 'tag' }, x[lang])))] : [];
    }).flat());
  }
  function qaView(f, value) {
    return el('div', { class: 'qa' }, f.items.filter((q) => value[q.code]).map((q) => el('div', {}, el('h4', {}, 'Q. ', q[lang]),
      el('p', {}, q.a.map((x, i) => [i ? ' / ' : '', x.code === value[q.code] ? el('b', {}, x[lang]) : x[lang]]).flat()))));
  }
  // agency: { k: value } of KF.AGENCY fields, shown right after the member's own PR.
  function profileView(profile, g, agency) {
    const p = profile || {}, box = el('div', { class: 'profile' });
    KF.SECTIONS.forEach((s) => {
      const dl = el('dl', { class: 'sheet' }), rest = [];
      KF.forGender(s.fields, g).forEach((f) => {
        const raw = p[f.k];
        if (raw == null || raw === '') return;
        if (f.type === 'family') return rest.push(familyTable(raw));
        if (f.type === 'grades') return rest.push(gradesView(f, raw));
        if (f.type === 'qa') return rest.push(qaView(f, raw));
        let v = display(f, g, raw);
        if (!v) return;
        if (f.type === 'textarea') return rest.push(prBox(KF.label(f, g, lang), v));
        if (f.k === 'birth') v += paren(t('age') + ' ' + (ageFrom(v) ?? '-'));
        dl.append(el('div', { class: f.wide || v.length > 40 ? 'wide' : null }, el('dt', {}, KF.label(f, g, lang)), el('dd', {}, v)));
      });
      if (dl.childElementCount || rest.length) box.append(el('h2', {}, s[lang]), dl.childElementCount ? dl : '', ...rest);
      if (s.id === 'pr') KF.AGENCY.forEach((f) => { const v = (agency || {})[f.k]; if (v) box.append(el('h2', {}, f[lang]), prBox(f[lang], v)); });
    });
    return box;
  }

  // ---------- Images ----------
  const PHOTO_MAX = 2;
  // A member's photos: photos/{key} (main) and photos/{key}_2.
  const photoKeys = (key) => [key, key + '_2'];
  async function loadPhotos(key) {
    if (!key) return [];
    const docs = await Promise.all(photoKeys(key).map((k) => db.collection('photos').doc(k).get()));
    return docs.filter((d) => d.exists).map((d) => d.data().data);
  }
  async function savePhotos(key, list) {
    for (const [i, k] of photoKeys(key).entries()) {
      const ref = db.collection('photos').doc(k);
      if (list[i]) await ref.set({ data: list[i], updatedAt: ts() }); else await ref.delete();
    }
  }
  const deletePhotos = (key) => Promise.all(photoKeys(key).map((k) => db.collection('photos').doc(k).delete()));
  function zoom(src) {
    const d = el('dialog', { class: 'zoom', 'aria-label': t('photo') }, el('img', { src, alt: t('photo') }), el('button', { type: 'button', class: 'secondary', onclick: () => d.close() }, t('close')));
    d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    d.addEventListener('close', () => d.remove());
    document.body.append(d); d.showModal();
  }
  function photoView(list) {
    return el('div', { class: 'photos' }, list.length ? list.map((src) => el('button', { type: 'button', class: 'shot', 'aria-label': t('photoZoom'), onclick: () => zoom(src) }, el('img', { src, alt: t('photo') })))
      : el('div', { class: 'ph' }, t('photo')));
  }
  // Picker with two slots. list() returns the chosen photos, main photo first.
  function photoPicker(initial, wasChanged) {
    const slots = Array.from({ length: PHOTO_MAX }, (_, i) => initial[i] || null);
    let dirty = !!wasChanged;
    const node = el('div', { class: 'photos' });
    const draw = () => node.replaceChildren(...slots.map((src, i) => {
      const id = 'photo-file-' + (i + 1), title = t('photo' + (i + 1));
      const input = el('input', { type: 'file', accept: 'image/jpeg,image/png', id, class: 'sr' });
      input.addEventListener('change', async () => {
        if (!input.files[0]) return;
        try { slots[i] = await resizePhoto(input.files[0]); dirty = true; draw(); }
        catch (e) { toast(t('photoBad'), true); input.value = ''; }
      });
      return el('div', { class: 'slot' }, el('b', {}, title), src ? el('img', { src, alt: title }) : el('div', { class: 'ph' }, title),
        input, el('label', { for: id, class: 'button secondary' }, t('photoPick')),
        src ? el('button', { type: 'button', class: 'danger', onclick: () => { slots[i] = null; dirty = true; draw(); } }, t('photoRemove')) : null);
    }));
    draw();
    return { node, list: () => slots.filter(Boolean), get changed() { return dirty; } };
  }
  // Resize to at most 1400px on the longest side and re-encode as JPEG (also strips EXIF/location data).
  async function resizePhoto(file) {
    if (!file || !/^image\/(jpeg|png)$/.test(file.type) || file.size > 20 * 1024 * 1024) throw new Error('photo');
    const url = URL.createObjectURL(file);
    try {
      const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = url; });
      let max = 1400, quality = 0.82, data = '';
      for (let i = 0; i < 8; i++) {
        const scale = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement('canvas');
        c.width = Math.max(1, Math.round(img.naturalWidth * scale));
        c.height = Math.max(1, Math.round(img.naturalHeight * scale));
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
        ctx.drawImage(img, 0, 0, c.width, c.height);
        data = c.toDataURL('image/jpeg', quality);
        if (data.length < 700000) return data;
        max = Math.round(max * 0.8); quality = Math.max(0.6, quality - 0.06);
      }
      throw new Error('photo');
    } finally { URL.revokeObjectURL(url); }
  }

  // Small number bubble for unread / waiting items (nothing when zero).
  function count(n, red) { return n > 0 ? el('span', { class: 'count' + (red ? ' red' : ''), 'aria-label': String(n) }, String(n)) : null; }
  // Prefix the browser tab title with the number of new items.
  const baseTitle = document.title;
  function titleCount(n) { document.title = (n > 0 ? '(' + n + ') ' : '') + (extra.pageTitle ? t('pageTitle') : baseTitle); }
  const millis = (v) => (v && v.toMillis ? v.toMillis() : 0);

  window.KC = { auth, db, ts, configured: configured || useEmulator, signIn, authOptions, emailSignUp, emailSignIn, resetPassword,
    resendVerification, needsVerification, authFail, t, addStrings, get lang() { return lang; }, setLang, langSwitch, paren,
    el, toast, fail, ageFrom, fmtTime, fieldInput, readFields, missing, display, inForm, profileView, loadPhotos, savePhotos, deletePhotos, photoView, photoPicker, count, titleCount, millis };
})();
