const BAAS_URL = "https://hcqkcjklqabdw8oqee7f.baas.arianet.app";
const ANON_KEY = "eyJhbGciOiJFUzI1NiIsImtpZCI6ImtfZmM2N2NiNGI0Y2Y5YWUzOSIsInR5cCI6IkpXVCJ9.eyJleHAiOjIxMTMyOTkyMTAsImlhdCI6MTc5NzkzOTIxMCwiaXNzIjoiaHR0cHM6Ly9oY3FrY2prbHFhYmR3OG9xZWU3Zi5iYWFzLmFyaWFuZXQuYXBwL2F1dGgvdjEiLCJyZWYiOiJoY3FrY2prbHFhYmR3OG9xZWU3ZiIsInJvbGUiOiJhbm9uIn0.nfbX0kDY37E14QCQcPXcfOcVgYtel60SMZtbBHLuj97kfi1CHX9HjZxEhSOZngYUYP3nRNOVDt24chTD-Oe6dg";

const db = supabase.createClient(BAAS_URL, ANON_KEY);

const locales = {
  en: {
    site_name: "Anime<span>Chat</span>",
    page_title: "AnimeVerse Chat",
    status_connecting: "Connecting...",
    status_connected: "Connected",
    status_disconnected: "Disconnected",
    placeholder: "Type a message...",
    send: "Send",
    you: "You",
    guest: "Guest",
    empty: "No messages yet.!",
    settings: "Settings",
    set_name: "Your Name",
    set_room: "Room",
    set_room_hint: "Both of you must use the same room name.",
    set_avatar: "Profile Picture",
    set_avatar_hint: "Click to upload a picture.",
    set_language: "Language",
    set_theme: "Color Theme",
    set_accent: "Accent Color",
    set_font: "Font Size",
    set_chat: "Chat Density",
    density_comfortable: "Comfortable",
    density_compact: "Compact",
    set_reset: "Reset All",
    reset_confirm: "Reset all settings?",
    theme_dark: "Dark",
    theme_light: "Light",
    theme_midnight: "Midnight",
    theme_forest: "Forest",
    theme_crimson: "Crimson",
    menu_edit: "Edit",
    menu_delete: "Delete",
    edit_title: "Edit message",
    edit_save: "Save",
    edit_cancel: "Cancel",
    delete_confirm: "Delete this message?"
  },
  fa: {
    site_name: "انیمه <span>چت</span>",
    page_title: "چت انیمه‌ورس",
    status_connecting: "در حال اتصال...",
    status_connected: "متصل",
    status_disconnected: "قطع شد",
    placeholder: "پیامت رو بنویس...",
    send: "ارسال",
    you: "شما",
    guest: "مهمان",
    empty: "هنوز پیامی نیست.!",
    settings: "تنظیمات",
    set_name: "نام شما",
    set_room: "اتاق",
    set_room_hint: "هر دو باید از یک نام اتاق استفاده کنیم.",
    set_avatar: "عکس پروفایل",
    set_avatar_hint: "برای آپلود عکس کلیک کن.",
    set_language: "زبان",
    set_theme: "تم رنگی",
    set_accent: "رنگ تاکید",
    set_font: "اندازه فونت",
    set_chat: "تراکم چت",
    density_comfortable: "راحت",
    density_compact: "فشرده",
    set_reset: "بازنشانی همه",
    reset_confirm: "همه تنظیمات بازنشانی شوند؟",
    theme_dark: "تیره",
    theme_light: "روشن",
    theme_midnight: "نیمه‌شب",
    theme_forest: "جنگل",
    theme_crimson: "قرمز",
    menu_edit: "ویرایش",
    menu_delete: "حذف",
    edit_title: "ویرایش پیام",
    edit_save: "ذخیره",
    edit_cancel: "انصراف",
    delete_confirm: "این پیام حذف شود؟"
  },
  zh: {
    site_name: "动漫<span>聊天</span>",
    page_title: "动漫宇宙聊天",
    status_connecting: "连接中...",
    status_connected: "已连接",
    status_disconnected: "已断开",
    placeholder: "输入消息...",
    send: "发送",
    you: "你",
    guest: "访客",
    empty: "还没有消息。打个招呼吧！",
    settings: "设置",
    set_name: "你的名字",
    set_room: "房间",
    set_room_hint: "双方必须使用相同的房间名。",
    set_avatar: "头像",
    set_avatar_hint: "点击上传图片。",
    set_language: "语言",
    set_theme: "颜色主题",
    set_accent: "强调色",
    set_font: "字体大小",
    set_chat: "聊天密度",
    density_comfortable: "舒适",
    density_compact: "紧凑",
    set_reset: "重置所有",
    reset_confirm: "重置所有设置？",
    theme_dark: "深色",
    theme_light: "浅色",
    theme_midnight: "午夜",
    theme_forest: "森林",
    theme_crimson: "深红",
    menu_edit: "编辑",
    menu_delete: "删除",
    edit_title: "编辑消息",
    edit_save: "保存",
    edit_cancel: "取消",
    delete_confirm: "删除这条消息？"
  },
  ja: {
    site_name: "アニメ<span>チャット</span>",
    page_title: "アニメバースチャット",
    status_connecting: "接続中...",
    status_connected: "接続済み",
    status_disconnected: "切断されました",
    placeholder: "メッセージを入力...",
    send: "送信",
    you: "あなた",
    guest: "ゲスト",
    empty: "まだメッセージはありません。挨拶しましょう！",
    settings: "設定",
    set_name: "あなたの名前",
    set_room: "ルーム",
    set_room_hint: "両方が同じルーム名を使用する必要があります。",
    set_avatar: "プロフィール画像",
    set_avatar_hint: "クリックして画像をアップロード。",
    set_language: "言語",
    set_theme: "カラーテーマ",
    set_accent: "アクセントカラー",
    set_font: "フォントサイズ",
    set_chat: "チャット密度",
    density_comfortable: "快適",
    density_compact: "コンパクト",
    set_reset: "すべてリセット",
    reset_confirm: "すべての設定をリセットしますか？",
    theme_dark: "ダーク",
    theme_light: "ライト",
    theme_midnight: "ミッドナイト",
    theme_forest: "フォレスト",
    theme_crimson: "クリムゾン",
    menu_edit: "編集",
    menu_delete: "削除",
    edit_title: "メッセージを編集",
    edit_save: "保存",
    edit_cancel: "キャンセル",
    delete_confirm: "このメッセージを削除しますか？"
  }
};

const defaultState = {
  lang: 'en',
  theme: 'default',
  accent: '#6366f1',
  name: '',
  bio: '',
  room: 'room-123',
  avatar: '',
  fontSize: 16,
  density: 'comfortable'
};

let appState = { ...defaultState };
let pollInterval = null;
let holdTimer = null;
let activeMenuMsgId = null;
let lastTimestamp = null;

const DOM = {
  html: document.documentElement,
  body: document.body,
  messages: document.getElementById('messages'),
  composer: document.getElementById('composer'),
  messageInput: document.getElementById('messageInput'),
  sendBtn: document.getElementById('sendBtn'),
  connectionStatus: document.getElementById('connectionStatus'),
  statusText: document.getElementById('statusText'),
  openSettingsBtn: document.getElementById('openSettingsBtn'),
  closeSettingsBtn: document.getElementById('closeSettingsBtn'),
  settingsOverlay: document.getElementById('settingsOverlay'),
  settingsPanel: document.getElementById('settingsPanel'),
  nameInput: document.getElementById('nameInput'),
  bioInput: document.getElementById('bioInput'),
  roomInput: document.getElementById('roomInput'),
  languageSelect: document.getElementById('languageSelect'),
  themeOptions: document.querySelectorAll('.theme-option'),
  colorSwatches: document.querySelectorAll('.color-swatch'),
  resetBtn: document.getElementById('resetBtn'),
  pageTitle: document.getElementById('pageTitle'),
  avatarPreview: document.getElementById('avatarPreview'),
  avatarInput: document.getElementById('avatarInput'),
  avatarEditBtn: document.getElementById('avatarEditBtn'),
  sizeBtns: document.querySelectorAll('.size-btn'),
  densityBtns: document.querySelectorAll('.density-btn')
};

function loadState() {
  try {
    const saved = localStorage.getItem('animeverse_chat_state');
    if (saved) appState = { ...defaultState, ...JSON.parse(saved) };
  } catch (e) { }
}
function saveState() {
  try {
    localStorage.setItem('animeverse_chat_state', JSON.stringify(appState));
  } catch (e) { }
}

function t(key) {
  const dict = locales[appState.lang] || locales.en;
  return dict[key] || locales.en[key] || key;
}

function applyLanguage(lang) {
  appState.lang = lang;
  saveState();
  DOM.html.setAttribute('dir', (lang === 'fa' || lang === 'ar') ? 'rtl' : 'ltr');
  DOM.html.setAttribute('lang', lang);
  DOM.pageTitle.textContent = t('page_title');
  DOM.messageInput.placeholder = t('placeholder');
  const emptyState = DOM.messages.querySelector('.empty-state');
  if (emptyState) {
    const p = emptyState.querySelector('p');
    if (p) p.textContent = t('empty');
  }
  updateConnectionUI();
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    const dict = locales[appState.lang] || locales.en;
    if (dict[key]) el.innerHTML = dict[key];
  });
  updateAvatarUI();
}

function applyTheme(themeName) {
  appState.theme = themeName;
  saveState();
  DOM.html.removeAttribute('data-theme');
  if (themeName !== 'default') DOM.html.setAttribute('data-theme', themeName);
  updateSettingsUI();
}

function applyAccent(hex) {
  appState.accent = hex;
  saveState();
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  DOM.html.style.setProperty('--accent', hex);
  DOM.html.style.setProperty('--accent-hover', adjustBrightness(hex, 20));
  DOM.html.style.setProperty('--accent-transparent', `rgba(${r}, ${g}, ${b}, 0.15)`);
  DOM.html.style.setProperty('--glow-color', `rgba(${r}, ${g}, ${b}, 0.2)`);
  updateSettingsUI();
}

function adjustBrightness(hex, percent) {
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);
  r = Math.min(255, Math.max(0, r + (percent / 100) * 255));
  g = Math.min(255, Math.max(0, g + (percent / 100) * 255));
  b = Math.min(255, Math.max(0, b + (percent / 100) * 255));
  const toHex = (n) => Math.round(n).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function applyFontSize(size) {
  appState.fontSize = size;
  saveState();
  DOM.html.style.setProperty('--chat-font-size', size + 'px');
  DOM.sizeBtns.forEach(btn => btn.classList.toggle('active', parseInt(btn.dataset.size) === size));
}

function applyDensity(density) {
  appState.density = density;
  saveState();
  DOM.messages.classList.toggle('compact', density === 'compact');
  DOM.densityBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.density === density));
}

function updateSettingsUI() {
  DOM.languageSelect.value = appState.lang;
  DOM.themeOptions.forEach(opt => opt.classList.toggle('active', opt.dataset.themeVal === appState.theme));
  DOM.colorSwatches.forEach(sw => sw.classList.toggle('active', sw.dataset.color === appState.accent));
  DOM.sizeBtns.forEach(btn => btn.classList.toggle('active', parseInt(btn.dataset.size) === appState.fontSize));
  DOM.densityBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.density === appState.density));
}

function toggleSettings(open) {
  DOM.settingsOverlay.classList.toggle('active', open);
  DOM.settingsPanel.classList.toggle('active', open);
}

function updateConnectionUI(state) {
  let status = state;
  if (!status) {
    if (DOM.connectionStatus.classList.contains('connected')) status = 'connected';
    else if (DOM.connectionStatus.classList.contains('disconnected')) status = 'disconnected';
    else status = 'connecting';
  }
  const map = { connecting: 'status_connecting', connected: 'status_connected', disconnected: 'status_disconnected' };
  DOM.statusText.textContent = t(map[status] || 'status_connecting');
}

function escapeHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function formatTime(ts) {
  const d = new Date(ts);
  return d.getHours().toString().padStart(2, '0') + ':' + d.getMinutes().toString().padStart(2, '0');
}

function updateAvatarUI() {
  if (!DOM.avatarPreview) return;
  if (appState.avatar) {
    DOM.avatarPreview.style.backgroundImage = `url(${appState.avatar})`;
    DOM.avatarPreview.textContent = '';
  } else {
    DOM.avatarPreview.style.backgroundImage = '';
    DOM.avatarPreview.textContent = (appState.name || t('guest')).charAt(0).toUpperCase();
  }
}

function setupAvatarUpload() {
  if (!DOM.avatarInput) return;
  DOM.avatarInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 500 * 1024) { alert('Max 500KB'); return; }
    const reader = new FileReader();
    reader.onload = (ev) => {
      appState.avatar = ev.target.result;
      saveState();
      updateAvatarUI();
    };
    reader.readAsDataURL(file);
  });
  DOM.avatarEditBtn.addEventListener('click', () => DOM.avatarInput.click());
  DOM.avatarPreview.addEventListener('click', () => DOM.avatarInput.click());
}

function renderEmptyStateIfNeeded() {
  const existing = DOM.messages.querySelectorAll('.empty-state');
  existing.forEach(el => el.remove());
  if (!DOM.messages.querySelector('.msg-row')) {
    const div = document.createElement('div');
    div.className = 'empty-state';
    div.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
      <p>${t('empty')}</p>
    `;
    DOM.messages.appendChild(div);
  }
}

function removeEmptyState() {
  const el = DOM.messages.querySelector('.empty-state');
  if (el) el.remove();
}

function renderMessage(m, isMe) {
  if (document.querySelector(`.msg-row[data-id="${m.id}"]`)) return;
  removeEmptyState();

  const row = document.createElement('div');
  row.className = 'msg-row ' + (isMe ? 'me' : 'other');
  row.dataset.id = m.id;

  const avatarHtml = isMe
    ? (appState.avatar
      ? `<div class="msg-avatar" style="background-image:url(${appState.avatar})"></div>`
      : `<div class="msg-avatar">${(appState.name || t('guest')).charAt(0).toUpperCase()}</div>`)
    : `<div class="msg-avatar">${escapeHtml((m.sender || '?').charAt(0).toUpperCase())}</div>`;

  row.innerHTML = `
    <div class="msg-line">
      ${avatarHtml}
      <div class="msg-content">
        <div class="msg-meta">
          <span class="msg-author">${isMe ? t('you') : escapeHtml(m.sender)}</span>
          <span class="msg-time">${formatTime(new Date(m.created_at).getTime())}</span>
        </div>
        <div class="msg-bubble">${escapeHtml(m.content)}</div>
      </div>
    </div>
  `;
  DOM.messages.appendChild(row);
  DOM.messages.scrollTop = DOM.messages.scrollHeight;

  const bubble = row.querySelector('.msg-bubble');
  bubble.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    openMenu(m.id, isMe, e.pageX, e.pageY);
  });
  bubble.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    holdTimer = setTimeout(() => {
      openMenu(m.id, isMe, e.clientX, e.clientY);
    }, 500);
  });
  const cancelHold = () => clearTimeout(holdTimer);
  bubble.addEventListener('pointerup', cancelHold);
  bubble.addEventListener('pointerleave', cancelHold);
  bubble.addEventListener('pointercancel', cancelHold);
}

async function loadHistory(room) {
  DOM.messages.innerHTML = '';
  lastTimestamp = new Date().toISOString();
  const { data, error } = await db.from('messages')
    .select('*')
    .eq('room', room)
    .order('created_at', { ascending: true });
  if (error) { console.error(error); return; }
  if (data && data.length) {
    data.forEach(m => renderMessage(m, m.sender === (appState.name || t('guest'))));
    lastTimestamp = data[data.length - 1].created_at;
  } else {
    renderEmptyStateIfNeeded();
  }
}

function startPolling(room) {
  if (pollInterval) clearInterval(pollInterval);
  DOM.connectionStatus.classList.add('connected');
  DOM.connectionStatus.classList.remove('disconnected');
  updateConnectionUI('connected');

  pollInterval = setInterval(async () => {
    const { data, error } = await db.from('messages')
      .select('*')
      .eq('room', room)
      .gt('created_at', lastTimestamp)
      .order('created_at', { ascending: true });
    if (error || !data || !data.length) return;
    data.forEach(m => {
      if (m.sender === (appState.name || t('guest'))) return;
      renderMessage(m, false);
    });
    lastTimestamp = data[data.length - 1].created_at;
  }, 700);

  setInterval(async () => {
    const rows = Array.from(document.querySelectorAll('.msg-row'));
    if (!rows.length) return;
    const ids = rows.map(r => r.dataset.id);
    const { data, error } = await db.from('messages').select('id, content').in('id', ids);
    if (error || !data) return;
    const map = new Map(data.map(d => [String(d.id), d.content]));
    let removed = false;
    rows.forEach(row => {
      const id = row.dataset.id;
      if (!map.has(id)) { row.remove(); removed = true; }
      else {
        const newContent = map.get(id);
        const bubble = row.querySelector('.msg-bubble');
        if (bubble && bubble.textContent !== newContent) bubble.textContent = newContent;
      }
    });
    if (removed) renderEmptyStateIfNeeded();
  }, 1000);
}

function createMessageMenu() {
  const menu = document.createElement('div');
  menu.className = 'msg-menu';
  menu.id = 'msgMenu';
  menu.innerHTML = `
    <button data-action="edit">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
      <span>${t('menu_edit')}</span>
    </button>
    <button data-action="delete" class="delete">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
      <span>${t('menu_delete')}</span>
    </button>
  `;
  document.body.appendChild(menu);
  return menu;
}

function openMenu(msgId, isMe, x, y) {
  activeMenuMsgId = msgId;
  const menu = document.getElementById('msgMenu') || createMessageMenu();
  const editBtn = menu.querySelector('[data-action="edit"]');
  editBtn.style.display = isMe ? '' : 'none';
  menu.classList.add('active');
  const rect = menu.getBoundingClientRect();
  let left = x, top = y;
  if (left + rect.width > window.innerWidth) left = window.innerWidth - rect.width - 8;
  if (top + rect.height > window.innerHeight) top = window.innerHeight - rect.height - 8;
  menu.style.left = left + 'px';
  menu.style.top = top + 'px';
}

function closeMenu() {
  const menu = document.getElementById('msgMenu');
  if (menu) menu.classList.remove('active');
  activeMenuMsgId = null;
}

function initMenuEvents() {
  const menu = document.getElementById('msgMenu') || createMessageMenu();
  menu.addEventListener('click', async (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const action = btn.dataset.action;
    const id = activeMenuMsgId;
    closeMenu();
    if (!id) return;

    if (action === 'delete') {
      if (confirm(t('delete_confirm'))) {
        const { error } = await db.from('messages').delete().eq('id', id);
        if (error) console.error(error);
        const el = document.querySelector(`.msg-row[data-id="${id}"]`);
        if (el) el.remove();
        renderEmptyStateIfNeeded();
      }
    } else if (action === 'edit') {
      const row = document.querySelector(`.msg-row[data-id="${id}"]`);
      const bubble = row ? row.querySelector('.msg-bubble') : null;
      if (bubble) openEditModal(id, bubble.textContent);
    }
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.msg-menu') && !e.target.closest('.msg-bubble')) closeMenu();
  });
}

function openEditModal(id, currentText) {
  let overlay = document.getElementById('editOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'edit-overlay';
    overlay.id = 'editOverlay';
    overlay.innerHTML = `
      <div class="edit-box">
        <h3 id="editTitle">${t('edit_title')}</h3>
        <textarea id="editTextarea"></textarea>
        <div class="edit-actions">
          <button class="cancel" id="editCancelBtn">${t('edit_cancel')}</button>
          <button class="save" id="editSaveBtn">${t('edit_save')}</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closeEditModal(); });
    document.getElementById('editCancelBtn').addEventListener('click', closeEditModal);
    document.getElementById('editSaveBtn').addEventListener('click', async () => {
      const textarea = document.getElementById('editTextarea');
      const newText = textarea.value.trim();
      if (!newText) return;
      const editId = overlay.dataset.editId;
      const { error } = await db.from('messages').update({ content: newText }).eq('id', editId);
      if (error) console.error(error);
      const row = document.querySelector(`.msg-row[data-id="${editId}"]`);
      if (row) {
        const bubble = row.querySelector('.msg-bubble');
        if (bubble) bubble.textContent = newText;
      }
      closeEditModal();
    });
  }
  overlay.dataset.editId = id;
  document.getElementById('editTextarea').value = currentText;
  overlay.classList.add('active');
  setTimeout(() => document.getElementById('editTextarea').focus(), 50);
}

function closeEditModal() {
  const overlay = document.getElementById('editOverlay');
  if (overlay) overlay.classList.remove('active');
}

async function sendMessage() {
  const text = DOM.messageInput.value.trim();
  if (!text) return;
  const author = appState.name || t('guest');
  const { data, error } = await db.from('messages').insert({
    room: appState.room,
    sender: author,
    content: text
  }).select().single();
  if (error) { console.error(error); return; }
  if (data) renderMessage(data, true);
  DOM.messageInput.value = '';
  DOM.messageInput.focus();
}

DOM.composer.addEventListener('submit', (e) => {
  e.preventDefault();
  sendMessage();
});

DOM.messageInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

DOM.openSettingsBtn.addEventListener('click', () => toggleSettings(true));
DOM.closeSettingsBtn.addEventListener('click', () => toggleSettings(false));
DOM.settingsOverlay.addEventListener('click', () => toggleSettings(false));
DOM.languageSelect.addEventListener('change', (e) => applyLanguage(e.target.value));
DOM.themeOptions.forEach(opt => opt.addEventListener('click', () => applyTheme(opt.dataset.themeVal)));
DOM.colorSwatches.forEach(sw => sw.addEventListener('click', () => applyAccent(sw.dataset.color)));
DOM.nameInput.addEventListener('input', (e) => {
  appState.name = e.target.value.trim();
  saveState();
  updateAvatarUI();
});

DOM.roomInput.addEventListener('change', async (e) => {
  const newRoom = e.target.value.trim() || 'room-123';
  if (newRoom !== appState.room) {
    appState.room = newRoom;
    saveState();
    await loadHistory(newRoom);
    startPolling(newRoom);
  }
});
DOM.sizeBtns.forEach(btn => btn.addEventListener('click', () => applyFontSize(parseInt(btn.dataset.size))));
DOM.densityBtns.forEach(btn => btn.addEventListener('click', () => applyDensity(btn.dataset.density)));
DOM.resetBtn.addEventListener('click', () => {
  if (confirm(t('reset_confirm'))) {
    appState = { ...defaultState };
    saveState();
    applyLanguage(appState.lang);
    applyTheme(appState.theme);
    applyAccent(appState.accent);
    applyFontSize(appState.fontSize);
    applyDensity(appState.density);
    DOM.nameInput.value = '';
    DOM.roomInput.value = appState.room;
    updateAvatarUI();
  }
});

document.addEventListener('DOMContentLoaded', async () => {
  loadState();
  applyLanguage(appState.lang);
  applyTheme(appState.theme);
  applyAccent(appState.accent);
  applyFontSize(appState.fontSize);
  applyDensity(appState.density);
  updateSettingsUI();
  DOM.nameInput.value = appState.name || '';
  DOM.roomInput.value = appState.room;
  setupAvatarUpload();
  initMenuEvents();
  DOM.statusText.textContent = t('status_connecting');
  await loadHistory(appState.room);
  startPolling(appState.room);
});