const STORAGE_KEYS = {
  posts: "dingbian_posts_v1",
  ui: "dingbian_ui_state_v1",
  interactions: "dingbian_interactions_v1",
  comments: "dingbian_comments_v2"
};

const API_BASE = "http://172.26.93.18:3000/api";
let backendEnabled = true;
let backendOnline = false;

const appConfig = {
  city: {
    brandMark: "定",
    siteTitle: "定边县同城消息墙",
    siteSubtitle: "给定边本地人发消息、找信息、互相搭把手的轻社区",
    modeHint: "当前展示本地便民信息流",
    heroKicker: "Dingbian Local Feed",
    heroTitle: "给定边人一个更体面、更好看、也更好用的消息广场",
    heroCopy: "可以发求助、问路况、找拼车、出闲置、招零工、寻物启事，也能让附近的人快速看到、快速回应。",
    heroMood: "便民、温和、可信",
    heroStatus: "正在冷启动",
    heroFootnote: "从定边县本地信息做起，逐步扩展到学生圈和更多场景。",
    statNumber: "6类",
    statCopy1: "随时查看本地新消息",
    statCopy2: "高频同城频道",
    channelDesc: "先抓最容易发内容的定边本地生活场景",
    tipsSubtitle: "内容写清楚一点，更容易有人回你",
    tips: [
      "可以发：求助问问、拼车出行、出闲置、招零工、寻物启事、本地提醒。",
      "不要发：真实隐私、人身攻击、未经证实爆料、违法违规交易信息。",
      "建议把时间、地点、联系方式和需求写清楚，别人更容易帮到你。"
    ],
    topics: ["# 定边今天风大不大", "# 找顺路拼车", "# 哪里能修电动车", "# 出二手家电", "# 找零工短工", "# 寻物启事"],
    features: [
      { title: "本地商家推荐位", desc: "餐饮、修车、电工、搬家、家政后面都可以逐步接入。" },
      { title: "紧急通知置顶位", desc: "后期可做停水停电、路况提醒、寻物置顶和公告位。" }
    ],
    modalKicker: "定边发布台",
    modalTitle: "发一条让附近人看得懂、愿意回的消息",
    modalHint: "目前是前端演示版，刷新页面后新消息不会丢。",
    titlePlaceholder: "比如：今晚从县城回白泥井谁顺路",
    contentPlaceholder: "把时间、地点、需求写清楚，更容易有人联系你。",
    channelOptions: [
      { id: "all", label: "全部" },
      { id: "help", label: "求助问问" },
      { id: "market", label: "二手闲置" },
      { id: "ride", label: "拼车出行" },
      { id: "job", label: "招工零活" },
      { id: "notice", label: "寻物通知" },
      { id: "news", label: "本地新鲜事" }
    ],
    defaultChannel: "all",
    newUserName: "定边新用户",
    anonymousName: "匿名用户"
  },
  student: {
    brandMark: "学",
    siteTitle: "定边学生消息墙",
    siteSubtitle: "把不同学校分开管理的学生交流板块，切换学校就能进自己的圈子",
    modeHint: "当前展示学生交流信息流",
    heroKicker: "Dingbian Student Space",
    heroTitle: "给学生一个更轻松、更年轻、也更有归属感的校园交流区",
    heroCopy: "可以发资料互助、校园树洞、失物招领、找搭子、校园二手和表白墙，并按学校筛选内容。",
    heroMood: "青春、轻松、同校归属",
    heroStatus: "按学校分流",
    heroFootnote: "切到学生模式后，频道、话题、学校筛选和整体配色都会联动变化。",
    statNumber: "6类",
    statCopy1: "切换学校快速看本校内容",
    statCopy2: "高频学生频道",
    channelDesc: "学生模式下按校园兴趣和学校双层筛选，减少内容混杂",
    tipsSubtitle: "更适合同学互助、校园日常和资料交流",
    tips: [
      "可以发：资料互助、校园树洞、失物招领、找搭子、校园二手、表白墙。",
      "不要发：老师隐私、恶意攻击、未经证实传言、违规交易内容。",
      "如果是找人或找资料，写上学校、年级和具体需求，回复会更高。"
    ],
    topics: ["# 英语月考重点", "# 谁有复习资料", "# 食堂今天怎么样", "# 找自习搭子", "# 校园二手转让", "# 失物招领"],
    features: [
      { title: "学校通知聚合位", desc: "后面可以按学校单独做通知、活动和考试提醒。" },
      { title: "资料互助精选位", desc: "后期可以做热门资料、优质回复和推荐内容展示。" }
    ],
    modalKicker: "学生发布台",
    modalTitle: "发一条让同学愿意看、愿意回的校园消息",
    modalHint: "学生模式下建议先选学校，这样更容易进入对应圈子。",
    titlePlaceholder: "比如：谁有这次英语月考重点",
    contentPlaceholder: "写清学校、年级、课程或你想找的人，回复率会更高。",
    channelOptions: [
      { id: "all", label: "全部" },
      { id: "treehole", label: "校园树洞" },
      { id: "study", label: "资料互助" },
      { id: "market", label: "校园二手" },
      { id: "buddy", label: "找搭子" },
      { id: "confess", label: "表白墙" },
      { id: "lostfound", label: "失物招领" }
    ],
    defaultChannel: "all",
    newUserName: "学生新用户",
    anonymousName: "匿名同学",
    schools: [
      { id: "all", label: "全部学校" },
      { id: "dingbian-middle", label: "定边中学" },
      { id: "zhijiao", label: "定边职教中心" },
      { id: "dibian-four", label: "定边四中" },
      { id: "other-school", label: "其他学校" }
    ]
  }
};

const defaultPosts = [
  { id: 1, mode: "city", channel: "help", title: "定边哪里修电动车靠谱一点", content: "家里电动车这两天老是没劲，想问一下县城里有没有修得认真、价格也实在的店？", author: "定边街坊", tag: "求助问问", group: "定边县城", time: "刚刚", comments: 18, likes: 42, hot: 98 },
  { id: 2, mode: "city", channel: "ride", title: "今晚从县城到白泥井有没有顺路车", content: "晚上七点以后都行，一个人，能分油钱，有顺路的师傅麻烦说一声。", author: "顺路就好", tag: "拼车出行", group: "定边县", time: "12分钟前", comments: 9, likes: 23, hot: 64 },
  { id: 3, mode: "city", channel: "job", title: "找两天装卸零工，能吃苦", content: "人在定边县城，这两天空着，装货卸货、搬东西都行，有活的老板联系我。", author: "能干活", tag: "招工零活", group: "定边本地", time: "18分钟前", comments: 6, likes: 16, hot: 51 },
  { id: 4, mode: "city", channel: "market", title: "出一个九成新的取暖器", content: "家里闲置的，功率正常，县城里可当面看，价格合适就出。", author: "二手转让", tag: "二手闲置", group: "定边县城", time: "29分钟前", comments: 3, likes: 11, hot: 32 },
  { id: 5, mode: "city", channel: "notice", title: "在中心街附近丢了一串钥匙", content: "今天下午五点左右丢的，上面有一个红色挂件，捡到的朋友麻烦留言一下，十分感谢。", author: "失主本人", tag: "寻物通知", group: "定边县", time: "35分钟前", comments: 21, likes: 57, hot: 110 },
  { id: 6, mode: "city", channel: "news", title: "今天晚高峰北门口那边有点堵", content: "刚从那边过来，车比平时多，准备走北门口的可以稍微绕一下。", author: "路况提醒", tag: "本地新鲜事", group: "定边路况", time: "41分钟前", comments: 12, likes: 19, hot: 73 },
  { id: 7, mode: "student", school: "dingbian-middle", channel: "study", title: "谁有这次英语月考重点", content: "定边中学的同学在吗，想找一下最近英语月考复习重点或者整理过的笔记。", author: "学生小张", tag: "资料互助", group: "定边中学", time: "9分钟前", comments: 11, likes: 28, hot: 88 },
  { id: 8, mode: "student", school: "zhijiao", channel: "market", title: "出一个九成新的计算器", content: "定边职教中心面交，平时上课用的，不用了想转给需要的同学。", author: "二手学长", tag: "校园二手", group: "定边职教中心", time: "15分钟前", comments: 5, likes: 14, hot: 44 },
  { id: 9, mode: "student", school: "dibian-four", channel: "buddy", title: "找一个晚自习后一起背单词的搭子", content: "定边四中的女生优先，主要是互相监督，坚持到考试前别摆烂。", author: "晚自习选手", tag: "找搭子", group: "定边四中", time: "22分钟前", comments: 8, likes: 17, hot: 53 },
  { id: 10, mode: "student", school: "dingbian-middle", channel: "treehole", title: "最近作业真的有点多", content: "感觉这周每科都在赶进度，晚上回去还要写很久，有没有同感。", author: "匿名同学", tag: "校园树洞", group: "定边中学", time: "31分钟前", comments: 16, likes: 38, hot: 96 },
  { id: 11, mode: "student", school: "other-school", channel: "lostfound", title: "操场附近捡到一个蓝色水杯", content: "应该是下午体育课后落下的，杯子上有贴纸，失主可以来留言认领。", author: "热心同学", tag: "失物招领", group: "其他学校", time: "38分钟前", comments: 4, likes: 10, hot: 29 },
  { id: 12, mode: "student", school: "zhijiao", channel: "confess", title: "今天实训楼门口那个白校服男生是谁", content: "替朋友问一下，感觉他说话很温柔，而且看起来像学习挺认真的那种。", author: "吃瓜同学", tag: "表白墙", group: "定边职教中心", time: "43分钟前", comments: 19, likes: 41, hot: 102 }
];

const filterMap = { latest: "最新", hot: "热门", following: "热议" };

const state = {
  activeMode: "city",
  activeChannel: appConfig.city.defaultChannel,
  activeFilter: "latest",
  activeSchool: "all",
  activeSearch: "",
  activeMyView: "mine",
  activeCommentPostId: null,
  activeCommentReplyTarget: null,
  posts: [],
  nextId: 1,
  ui: {},
  interactions: {},
  comments: {}
};

const el = {};

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeJsonParse(raw, fallback) {
  try {
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options
  });
  if (!response.ok) throw new Error(`API ${response.status}`);
  return response.json();
}

async function syncToServer() {
  if (!backendEnabled) return;
  try {
    await apiRequest('/state', {
      method: 'PUT',
      body: JSON.stringify({
        posts: state.posts,
        comments: state.comments,
        interactions: state.interactions,
        ui: {
          activeMode: state.activeMode,
          activeChannel: state.activeChannel,
          activeFilter: state.activeFilter,
          activeSchool: state.activeSchool,
          activeSearch: state.activeSearch,
          activeMyView: state.activeMyView
        }
      })
    });
    backendOnline = true;
  } catch {
    backendOnline = false;
  }
}

async function hydrateFromServer() {
  if (!backendEnabled) return false;
  try {
    const serverState = await apiRequest('/state');
    if (serverState && typeof serverState === 'object') {
      if (Array.isArray(serverState.posts) && serverState.posts.length) state.posts = serverState.posts.map(sanitizePost);
      if (serverState.comments && typeof serverState.comments === 'object') state.comments = serverState.comments;
      if (serverState.interactions && typeof serverState.interactions === 'object') state.interactions = serverState.interactions;
      if (serverState.ui && typeof serverState.ui === 'object') {
        state.ui = serverState.ui;
        if (serverState.ui.activeMode === 'city' || serverState.ui.activeMode === 'student') state.activeMode = serverState.ui.activeMode;
        if (typeof serverState.ui.activeChannel === 'string') state.activeChannel = serverState.ui.activeChannel;
        if (typeof serverState.ui.activeFilter === 'string') state.activeFilter = serverState.ui.activeFilter;
        if (typeof serverState.ui.activeSchool === 'string') state.activeSchool = serverState.ui.activeSchool;
        if (typeof serverState.ui.activeSearch === 'string') state.activeSearch = serverState.ui.activeSearch;
        if (typeof serverState.ui.activeMyView === 'string') state.activeMyView = serverState.ui.activeMyView;
      }
      backendOnline = true;
      return true;
    }
  } catch {
    backendOnline = false;
  }
  return false;
}

function sanitizePost(post) {
  return {
    id: Number(post.id),
    mode: post.mode === "student" ? "student" : "city",
    school: typeof post.school === "string" ? post.school : undefined,
    channel: typeof post.channel === "string" ? post.channel : "help",
    title: String(post.title || ""),
    content: String(post.content || ""),
    author: String(post.author || "匿名用户"),
    tag: String(post.tag || "消息"),
    group: String(post.group || "定边县"),
    time: String(post.time || "刚刚"),
    comments: Number.isFinite(Number(post.comments)) ? Number(post.comments) : 0,
    likes: Number.isFinite(Number(post.likes)) ? Number(post.likes) : 0,
    hot: Number.isFinite(Number(post.hot)) ? Number(post.hot) : 1
  };
}

function getCurrentConfig() { return appConfig[state.activeMode]; }
function getCurrentPosts() { return state.posts; }
function savePosts() { localStorage.setItem(STORAGE_KEYS.posts, JSON.stringify(state.posts)); void syncToServer(); }
function saveUiState() { localStorage.setItem(STORAGE_KEYS.ui, JSON.stringify({ activeMode: state.activeMode, activeChannel: state.activeChannel, activeFilter: state.activeFilter, activeSchool: state.activeSchool, activeSearch: state.activeSearch, activeMyView: state.activeMyView })); void syncToServer(); }
function saveInteractions() { localStorage.setItem(STORAGE_KEYS.interactions, JSON.stringify(state.interactions)); void syncToServer(); }
function saveComments() { localStorage.setItem(STORAGE_KEYS.comments, JSON.stringify(state.comments)); void syncToServer(); }
function getPostInteraction(post) { return state.interactions[String(post.id)] || { liked: false, saved: false }; }
function updatePostInteraction(post, patch) { state.interactions[String(post.id)] = { liked: false, saved: false, ...getPostInteraction(post), ...patch }; saveInteractions(); }
function getComments(postId) { return Array.isArray(state.comments[String(postId)]) ? state.comments[String(postId)] : []; }
function setComments(postId, comments) { state.comments[String(postId)] = comments; saveComments(); }
function deleteComment(postId, commentId) { const comments = getComments(postId).filter(c => c.id !== commentId && c.parentId !== commentId); setComments(postId, comments); }
function getCommentTree(postId) { const comments = getComments(postId); const roots = comments.filter(c => c.parentId == null); return roots.map(c => ({ ...c, replies: comments.filter(r => r.parentId === c.id) })); }
function addComment(postId, content, parentId = null) { const comments = getComments(postId); comments.unshift({ id: Date.now(), parentId, author: state.activeMode === "student" ? appConfig.student.anonymousName : appConfig.city.anonymousName, content, time: "刚刚" }); setComments(postId, comments); }
function isMyPost(post) { const config = getCurrentConfig(); return post.author === config.newUserName || post.author === config.anonymousName; }

async function loadState() {
  const loadedFromServer = await hydrateFromServer();
  if (!loadedFromServer) {
    const savedPosts = safeJsonParse(localStorage.getItem(STORAGE_KEYS.posts), null);
    state.posts = Array.isArray(savedPosts) ? savedPosts.map(sanitizePost) : defaultPosts.map(sanitizePost);
    state.ui = safeJsonParse(localStorage.getItem(STORAGE_KEYS.ui), {});
    state.interactions = safeJsonParse(localStorage.getItem(STORAGE_KEYS.interactions), {});
    state.comments = safeJsonParse(localStorage.getItem(STORAGE_KEYS.comments), {});
  }

  state.nextId = state.posts.length ? Math.max(...state.posts.map(p => p.id)) + 1 : 1;

  if (state.ui.activeMode === "city" || state.ui.activeMode === "student") state.activeMode = state.ui.activeMode;
  if (typeof state.ui.activeChannel === "string") state.activeChannel = state.ui.activeChannel;
  if (typeof state.ui.activeFilter === "string") state.activeFilter = state.ui.activeFilter;
  if (typeof state.ui.activeSchool === "string") state.activeSchool = state.ui.activeSchool;
  if (typeof state.ui.activeSearch === "string") state.activeSearch = state.ui.activeSearch;
  if (typeof state.ui.activeMyView === "string") state.activeMyView = state.ui.activeMyView;
}

function cacheElements() {
  const ids = [
    "brand-mark","site-title","site-subtitle","mode-hint","hero-kicker","hero-title","hero-copy","hero-mood","hero-status","hero-footnote","stat-number-2","stat-copy-1","stat-copy-2","channel-desc","school-bar","school-list","channel-list","current-view","search-input","clear-search","search-summary","post-list","tips-subtitle","tips-list","topic-list","feature-list","my-panel","my-stats","my-list","export-data","clear-data","modal","mobile-bottom-nav","mobile-drawer","drawer-title","drawer-subtitle","drawer-content","drawer-close","modal-kicker","modal-title","modal-hint","post-channel","school-field","post-school","post-title","post-content","mode-city","mode-student","open-modal","close-modal","submit-post","post-anon","comment-panel","close-comment-panel","comment-post-title","comment-count","comment-input","submit-comment","comment-list","comment-empty"
  ];
  ids.forEach(id => el[id.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = document.getElementById(id));
}

function renderChannels() {
  const config = getCurrentConfig();
  el.channelList.innerHTML = config.channelOptions.map(option => `<button class="pill ${option.id === state.activeChannel ? "active" : ""} rounded-full px-4 py-2 text-sm font-semibold bg-white border border-slate-200 whitespace-nowrap" data-channel="${option.id}" type="button">${escapeHtml(option.label)}</button>`).join("");
  el.channelList.querySelectorAll("[data-channel]").forEach(btn => btn.addEventListener("click", () => { state.activeChannel = btn.dataset.channel; saveUiState(); renderAll(); }));
}

function renderSchools() {
  const config = getCurrentConfig();
  if (state.activeMode !== "student") { el.schoolBar.classList.add("hidden"); el.schoolList.innerHTML = ""; return; }
  el.schoolBar.classList.remove("hidden");
  el.schoolList.innerHTML = config.schools.map(option => `<button class="school-pill ${option.id === state.activeSchool ? "active" : ""} rounded-full px-4 py-2 text-sm font-semibold bg-white border border-slate-200 whitespace-nowrap" data-school="${option.id}" type="button">${escapeHtml(option.label)}</button>`).join("");
  el.schoolList.querySelectorAll("[data-school]").forEach(btn => btn.addEventListener("click", () => { state.activeSchool = btn.dataset.school; saveUiState(); renderAll(); }));
}

function renderSidePanels() {
  const config = getCurrentConfig();
  el.tipsList.innerHTML = config.tips.map(item => `<p>${escapeHtml(item)}</p>`).join("");
  el.topicList.innerHTML = config.topics.map(topic => `<span class="topic-pill rounded-full px-4 py-2 ${state.activeMode === "student" ? "bg-indigo-50 text-indigo-800" : "bg-amber-50 text-amber-800"} text-sm font-semibold">${escapeHtml(topic)}</span>`).join("");
  el.featureList.innerHTML = config.features.map(feature => `<div class="rounded-[24px] border border-slate-200 bg-white px-4 py-3"><p class="text-sm font-bold">${escapeHtml(feature.title)}</p><p class="mt-1 text-sm text-slate-500">${escapeHtml(feature.desc)}</p></div>`).join("");
  el.tipsSubtitle.textContent = config.tipsSubtitle;
}

function updateModalOptions() {
  const config = getCurrentConfig();
  el.modalKicker.textContent = config.modalKicker;
  el.modalTitle.textContent = config.modalTitle;
  el.modalHint.textContent = config.modalHint;
  el.postTitle.placeholder = config.titlePlaceholder;
  el.postContent.placeholder = config.contentPlaceholder;
  el.postChannel.innerHTML = config.channelOptions.filter(o => o.id !== "all").map(o => `<option value="${o.id}">${escapeHtml(o.label)}</option>`).join("");
  el.postChannel.value = state.activeChannel !== "all" ? state.activeChannel : config.defaultChannel;
  if (state.activeMode === "student") {
    el.schoolField.classList.remove("hidden-panel");
    el.postSchool.innerHTML = config.schools.filter(o => o.id !== "all").map(o => `<option value="${o.id}">${escapeHtml(o.label)}</option>`).join("");
  } else {
    el.schoolField.classList.add("hidden-panel");
    el.postSchool.innerHTML = "";
  }
}

function getVisiblePosts() {
  let result = state.posts.filter(post => post.mode === state.activeMode);
  if (state.activeChannel !== "all") result = result.filter(post => post.channel === state.activeChannel);
  if (state.activeMode === "student" && state.activeSchool !== "all") result = result.filter(post => post.school === state.activeSchool);
  if (state.activeSearch.trim()) {
    const q = state.activeSearch.trim().toLowerCase();
    result = result.filter(post => [post.title, post.content, post.author, post.tag, post.group].join(" ").toLowerCase().includes(q));
  }
  if (state.activeFilter === "hot") result.sort((a, b) => b.hot - a.hot);
  else if (state.activeFilter === "following") result.sort((a, b) => (b.comments + b.likes) - (a.comments + a.likes));
  else result.sort((a, b) => b.id - a.id);
  return result;
}

function renderComments(postId) {
  const post = state.posts.find(p => p.id === postId);
  const tree = getCommentTree(postId);
  el.commentPostTitle.textContent = post ? post.title : "留言互动";
  el.commentCount.textContent = `${tree.reduce((sum, c) => sum + 1 + c.replies.length, 0)} 条评论`;
  el.commentList.innerHTML = tree.map(comment => `
    <div class="rounded-2xl border border-slate-200 bg-white p-3">
      <div class="flex items-center justify-between gap-3">
        <span class="text-sm font-bold">${escapeHtml(comment.author)}</span>
        <div class="flex items-center gap-2 text-xs text-slate-400">
          <span>${escapeHtml(comment.time)}</span>
          <button class="text-rose-600" data-comment-delete="${comment.id}" data-post-id="${postId}" type="button">删除</button>
        </div>
      </div>
      <p class="mt-2 text-sm leading-6 text-slate-600">${escapeHtml(comment.content)}</p>
      <div class="mt-3 flex items-center gap-2">
        <button class="rounded-full bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700" data-comment-reply="${comment.id}" data-comment-author="${escapeHtml(comment.author)}" data-post-id="${postId}" type="button">回复</button>
      </div>
      ${comment.replies.length ? `<div class="mt-3 space-y-2 border-l-2 border-slate-100 pl-3">${comment.replies.map(reply => `
        <div class="rounded-xl bg-slate-50 p-3">
          <div class="flex items-center justify-between gap-3 text-xs text-slate-400">
            <span class="font-semibold text-slate-700">${escapeHtml(reply.author)}</span>
            <button class="text-rose-600" data-comment-delete="${reply.id}" data-post-id="${postId}" type="button">删除</button>
          </div>
          <p class="mt-1 text-sm leading-6 text-slate-600">${escapeHtml(reply.content)}</p>
        </div>
      `).join("")}</div>` : ""}
    </div>
  `).join("");
  el.commentEmpty.classList.toggle("hidden", tree.length > 0);
  el.commentPanel.classList.remove("hidden-panel");
}

function renderMyPanel() {
  const minePosts = state.posts.filter(isMyPost);
  const savedPosts = state.posts.filter(post => getPostInteraction(post).saved);
  const source = state.activeMyView === "saved" ? savedPosts : minePosts;
  const totalLikes = source.reduce((sum, post) => sum + post.likes, 0);
  const totalComments = source.reduce((sum, post) => sum + post.comments, 0);
  el.myStats.innerHTML = `
    <div class="rounded-2xl bg-white border border-slate-200 p-3"><div class="text-lg font-black">${minePosts.length}</div><div class="text-xs text-slate-500">我发布的</div></div>
    <div class="rounded-2xl bg-white border border-slate-200 p-3"><div class="text-lg font-black">${savedPosts.length}</div><div class="text-xs text-slate-500">我收藏的</div></div>
    <div class="rounded-2xl bg-white border border-slate-200 p-3"><div class="text-lg font-black">${totalLikes}</div><div class="text-xs text-slate-500">总点赞</div></div>
  `;
  if (!source.length) { el.myList.innerHTML = `<div class="rounded-2xl border border-dashed border-slate-200 bg-white p-4 text-sm text-slate-500">这里暂时没有内容，试试去发一条或收藏一些帖子。</div>`; return; }
  el.myList.innerHTML = source.map(post => `<div class="rounded-2xl border border-slate-200 bg-white p-4"><div class="flex items-start justify-between gap-3"><div><p class="text-sm font-black">${escapeHtml(post.title)}</p><p class="mt-1 text-xs text-slate-400">${escapeHtml(post.group)} · ${escapeHtml(post.time)}</p></div><span class="text-xs rounded-full px-2 py-1 bg-slate-100 text-slate-500">${escapeHtml(post.tag)}</span></div><p class="mt-2 text-sm leading-6 text-slate-600 line-clamp-2">${escapeHtml(post.content)}</p><div class="mt-3 flex items-center justify-between text-xs text-slate-400"><span>评论 ${post.comments} · 点赞 ${post.likes}</span><span>${post.mode === "student" ? "学生" : "同城"}</span></div></div>`).join("") + `<div class="mt-3 rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-500">评论合计 ${totalComments} 条 · 当前查看 ${state.activeMyView === "saved" ? "收藏内容" : "发布内容"}</div>`;
}

function renderPosts() {
  const visible = getVisiblePosts();
  el.currentView.textContent = `${state.activeMode === "student" ? "学生模式" : "同城模式"} · ${(state.activeMode === "student" ? (getCurrentConfig().schools.find(s => s.id === state.activeSchool)?.label || "全部学校") + " · " : "")}${getCurrentConfig().channelOptions.find(o => o.id === state.activeChannel)?.label || "全部"} · ${filterMap[state.activeFilter]}${state.activeSearch.trim() ? ` · 搜索：${state.activeSearch.trim()}` : ""}`;
  el.searchSummary.textContent = state.activeSearch.trim() ? `已搜索「${state.activeSearch.trim()}」，共找到 ${visible.length} 条结果` : `当前共展示 ${visible.length} 条内容`;
  renderMyPanel();
  el.postList.classList.add("fade-swapping");
  window.setTimeout(() => {
    if (!visible.length) {
      el.postList.innerHTML = `<div class="glass rounded-[30px] p-8 text-center animate-in"><p class="text-lg font-black">这个筛选下暂时还没有内容</p><p class="mt-2 text-sm text-slate-500">你可以切换频道、切换学校，或者自己先发一条消息试试。</p></div>`;
      el.postList.classList.remove("fade-swapping");
      return;
    }
    el.postList.innerHTML = visible.map((post, index) => {
      const interaction = getPostInteraction(post);
      const isAnonymous = post.author === appConfig.city.anonymousName || post.author === appConfig.student.anonymousName;
      const comments = getComments(post.id);
      return `<article class="post-card tilt-card animate-in glass panel-strong relative rounded-[30px] p-5 md:p-6 border border-transparent overflow-hidden" style="animation-delay:${index * 0.06}s;" data-post-id="${post.id}"><div class="flex items-start justify-between gap-4"><div class="flex items-center gap-3"><div class="avatar-stamp w-12 h-12 rounded-2xl ${isAnonymous ? "bg-slate-900" : state.activeMode === "student" ? "bg-gradient-to-br from-indigo-500 to-violet-700" : "bg-gradient-to-br from-teal-500 to-cyan-700"} text-white flex items-center justify-center text-sm font-black shadow-lg">${escapeHtml(post.author.slice(0, 1))}</div><div><div class="flex items-center gap-2 flex-wrap"><h3 class="text-sm font-black">${escapeHtml(post.author)}</h3><span class="px-2.5 py-1 rounded-full text-xs font-bold ${state.activeMode === "student" ? "bg-indigo-100 text-indigo-800" : "bg-amber-100 text-amber-800"}">${escapeHtml(post.tag)}</span>${post.school ? `<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-600">${escapeHtml(post.group)}</span>` : ""}${!isAnonymous ? `<span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">我的帖子</span>` : ""}</div><p class="text-xs text-slate-400 mt-1">${escapeHtml(post.group)} · ${escapeHtml(post.time)}</p></div></div><span class="text-xs text-slate-300">热度 ${post.hot}</span></div><div class="mt-4"><h4 class="text-lg md:text-xl font-black leading-8">${escapeHtml(post.title)}</h4><p class="mt-2 text-sm leading-7 text-slate-600">${escapeHtml(post.content)}</p></div><div class="mt-4 flex items-center gap-2 flex-wrap">${[post.group, post.tag, post.mode === "student" ? "学生模式" : "同城模式"].map(t => `<span class="px-3 py-1.5 rounded-full bg-slate-100 text-xs font-semibold text-slate-500"># ${escapeHtml(t)}</span>`).join("")}${interaction.saved ? `<span class="px-3 py-1.5 rounded-full bg-emerald-50 text-xs font-semibold text-emerald-700">已收藏</span>` : ""}</div><div class="mt-5 flex items-center gap-3 flex-wrap text-sm"><button class="post-action rounded-full bg-slate-50 px-3.5 py-2 font-semibold" data-action="comment" data-post-id="${post.id}" type="button">评论 ${comments.length}</button><button class="post-action rounded-full bg-slate-50 px-3.5 py-2 font-semibold ${interaction.liked ? "text-rose-600" : ""}" data-action="like" data-post-id="${post.id}" type="button">${interaction.liked ? "已点赞" : "点赞"} ${post.likes}</button><button class="post-action rounded-full bg-slate-50 px-3.5 py-2 font-semibold ${interaction.saved ? "text-emerald-700" : ""}" data-action="save" data-post-id="${post.id}" type="button">${interaction.saved ? "已收藏" : "收藏"}</button><button class="post-action rounded-full bg-slate-50 px-3.5 py-2 font-semibold" data-action="open-comments" data-post-id="${post.id}" type="button">查看评论</button>${!isAnonymous ? `<button class="post-action rounded-full bg-slate-50 px-3.5 py-2 font-semibold text-rose-600" data-action="delete" data-post-id="${post.id}" type="button">删除</button>` : ""}</div></article>`;
    }).join("");
    el.postList.classList.remove("fade-swapping");
  }, 120);
}

function renderMobileDrawer(section) {
  const config = getCurrentConfig();
  const myItems = state.activeMyView === "saved" ? ["我收藏的帖子", "收藏后的提醒", "导出收藏列表", "清空收藏记录"] : ["我发布的帖子", "草稿箱", "发布记录", "数据导出"];
  const channelItems = config.channelOptions.filter(item => item.id !== "all").map(item => item.label);
  const hotItems = state.activeMode === "student" ? ["资料互助", "校园二手", "找搭子", "失物招领"] : ["求助问问", "拼车出行", "招工零活", "寻物通知"];
  el.drawerTitle.textContent = section === "hot" ? "热门内容" : section === "channel" ? "频道快捷入口" : section === "me" ? "个人中心" : "快速入口";
  el.drawerSubtitle.textContent = section === "me" ? "这里可以放登录、发布记录、收藏和设置。" : "手机底部导航的快捷面板";
  const items = section === "hot" ? hotItems : section === "me" ? myItems : channelItems;
  el.drawerContent.innerHTML = items.map(item => `<button class="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-700" type="button">${escapeHtml(item)}</button>`).join("");
  el.mobileDrawer.classList.remove("hidden-panel");
  requestAnimationFrame(() => el.mobileDrawer.classList.add("open"));
}

function closeMobileDrawer() { el.mobileDrawer.classList.remove("open"); el.mobileDrawer.classList.add("hidden-panel"); }
function syncSearchState(value) { state.activeSearch = value.trim(); saveUiState(); renderPosts(); }
function updateMyPanelActiveState() { document.querySelectorAll("[data-my-view]").forEach(btn => btn.classList.toggle("active", btn.dataset.myView === state.activeMyView)); }
function highlightMatches(text, query) { const safeText = escapeHtml(text); if (!query.trim()) return safeText; const re = new RegExp(`(${query.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "ig"); return safeText.replace(re, '<mark class="rounded-md bg-amber-200/70 px-1 py-0.5 text-slate-900">$1</mark>'); }
function setMode(mode) { state.activeMode = mode; state.activeChannel = appConfig[mode].defaultChannel; state.activeSchool = "all"; saveUiState(); renderAll(); }

function exportData() {
  const commentsState = {};
  state.posts.forEach(post => commentsState[post.id] = getComments(post.id));
  const payload = { posts: state.posts, comments: commentsState, interactions: state.interactions, ui: { activeMode: state.activeMode, activeChannel: state.activeChannel, activeFilter: state.activeFilter, activeSchool: state.activeSchool, activeSearch: state.activeSearch, activeMyView: state.activeMyView } };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a"); a.href = url; a.download = "dingbian-data.json"; a.click(); URL.revokeObjectURL(url);
}

function clearAllData() {
  if (!confirm("确定清空本地数据吗？这会删除你保存的帖子、点赞和收藏。")) return;
  localStorage.removeItem(STORAGE_KEYS.posts); localStorage.removeItem(STORAGE_KEYS.ui); localStorage.removeItem(STORAGE_KEYS.interactions); localStorage.removeItem(STORAGE_KEYS.comments);
  state.posts = defaultPosts.map(sanitizePost); state.interactions = {}; state.comments = {}; state.activeMode = "city"; state.activeChannel = appConfig.city.defaultChannel; state.activeFilter = "latest"; state.activeSchool = "all"; state.activeSearch = ""; state.activeMyView = "mine"; state.nextId = state.posts.length + 1; savePosts(); saveUiState(); saveInteractions(); saveComments(); el.searchInput.value = ""; renderAll();
}

function renderAll() {
  const config = getCurrentConfig();
  document.body.classList.toggle("student-mode", state.activeMode === "student");
  el.brandMark.textContent = config.brandMark; el.siteTitle.textContent = config.siteTitle; el.siteSubtitle.textContent = config.siteSubtitle; el.modeHint.textContent = config.modeHint; el.heroKicker.textContent = config.heroKicker; el.heroTitle.textContent = config.heroTitle; el.heroCopy.textContent = config.heroCopy; el.heroMood.textContent = config.heroMood; el.heroStatus.textContent = config.heroStatus; el.heroFootnote.textContent = config.heroFootnote; el.statNumber2.textContent = config.statNumber; el.statCopy1.textContent = config.statCopy1; el.statCopy2.textContent = config.statCopy2; el.channelDesc.textContent = config.channelDesc; el.searchInput.value = state.activeSearch; updateMyPanelActiveState(); renderChannels(); renderSchools(); renderSidePanels(); updateModalOptions(); renderPosts(); }

function initInteractions() {
  el.modeCity.addEventListener("click", () => setMode("city"));
  el.modeStudent.addEventListener("click", () => setMode("student"));
  el.heroPrimary.addEventListener("click", () => window.scrollTo({ top: 720, behavior: "smooth" }));
  el.heroSecondary.addEventListener("click", () => setMode(state.activeMode === "city" ? "student" : "city"));
  el.searchInput.addEventListener("input", e => syncSearchState(e.target.value));
  el.clearSearch.addEventListener("click", () => { el.searchInput.value = ""; syncSearchState(""); });
  document.querySelectorAll(".pill[data-filter]").forEach(btn => btn.addEventListener("click", () => { state.activeFilter = btn.dataset.filter; document.querySelectorAll(".pill[data-filter]").forEach(i => i.classList.remove("active")); btn.classList.add("active"); saveUiState(); renderPosts(); }));
  document.querySelectorAll("[data-my-view]").forEach(btn => btn.addEventListener("click", () => { state.activeMyView = btn.dataset.myView; saveUiState(); updateMyPanelActiveState(); renderMyPanel(); }));
  el.exportData.addEventListener("click", exportData);
  el.clearData.addEventListener("click", clearAllData);
  el.openModal.addEventListener("click", () => { updateModalOptions(); el.modal.classList.remove("hidden-panel"); });
  el.closeModal.addEventListener("click", () => el.modal.classList.add("hidden-panel"));
  el.modal.addEventListener("click", e => { if (e.target === el.modal || e.target.classList.contains("modal-backdrop")) el.modal.classList.add("hidden-panel"); });
  el.submitPost.addEventListener("click", () => {
    const config = getCurrentConfig();
    const channel = el.postChannel.value;
    const title = el.postTitle.value.trim();
    const content = el.postContent.value.trim();
    const isAnon = el.postAnon.checked;
    const school = state.activeMode === "student" ? el.postSchool.value : undefined;
    const schoolLabel = state.activeMode === "student" ? (config.schools.find(s => s.id === school)?.label || "其他学校") : "定边县本地";
    const channelLabel = config.channelOptions.find(o => o.id === channel)?.label || "消息";
    if (!title || !content) return alert(state.activeMode === "student" ? "标题和正文都写一点，同学们才知道你要发什么。" : "标题和正文都写一点，大家才知道你想发什么。");
    if (state.activeMode === "student" && !school) return alert("学生模式下建议先选学校，这样更容易让本校同学看到。");
    state.posts.unshift({ id: state.nextId++, mode: state.activeMode, school, channel, title, content, author: isAnon ? config.anonymousName : config.newUserName, tag: channelLabel, group: schoolLabel, time: "刚刚", comments: 0, likes: 0, hot: 1 });
    savePosts();
    el.postTitle.value = ""; el.postContent.value = ""; el.postAnon.checked = false; if (state.activeMode === "student") el.postSchool.selectedIndex = 0; el.modal.classList.add("hidden-panel"); state.activeChannel = "all"; if (state.activeMode === "student") state.activeSchool = "all"; saveUiState(); renderAll();
  });
  el.mobileBottomNav.addEventListener("click", e => {
    const btn = e.target.closest("[data-nav]"); if (!btn) return; const section = btn.dataset.nav; el.mobileBottomNav.querySelectorAll(".mobile-nav-btn").forEach(i => i.classList.remove("active")); btn.classList.add("active"); if (section === "publish") { updateModalOptions(); el.modal.classList.remove("hidden-panel"); closeMobileDrawer(); return; } if (section === "home") { closeMobileDrawer(); window.scrollTo({ top: 0, behavior: "smooth" }); return; } renderMobileDrawer(section);
  });
  el.drawerClose.addEventListener("click", closeMobileDrawer);
  el.mobileDrawer.addEventListener("click", e => { if (e.target === el.mobileDrawer) closeMobileDrawer(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { closeMobileDrawer(); el.modal.classList.add("hidden-panel"); document.getElementById("comment-panel")?.classList.add("hidden-panel"); } });
  el.postList.addEventListener("click", e => {
    const btn = e.target.closest("[data-action]"); if (!btn) return;
    const postId = Number(btn.dataset.postId); const post = state.posts.find(p => p.id === postId); if (!post) return;
    const action = btn.dataset.action;
    if (action === "like") { const inter = getPostInteraction(post); post.likes += inter.liked ? -1 : 1; updatePostInteraction(post, { liked: !inter.liked }); savePosts(); renderPosts(); return; }
    if (action === "save") { const inter = getPostInteraction(post); updatePostInteraction(post, { saved: !inter.saved }); renderPosts(); return; }
    if (action === "delete") { if (confirm("确定要删除这条帖子吗？")) { state.posts = state.posts.filter(p => p.id !== postId); savePosts(); renderPosts(); } return; }
    if (action === "comment" || action === "open-comments") { state.activeCommentPostId = postId; state.activeCommentReplyTarget = null; renderComments(postId); document.getElementById("comment-input").value = ""; }
  });
  el.closeCommentPanel.addEventListener("click", () => el.commentPanel.classList.add("hidden-panel"));
  el.commentPanel.addEventListener("click", e => { if (e.target === el.commentPanel || e.target.classList.contains("modal-backdrop")) el.commentPanel.classList.add("hidden-panel"); });
  el.submitComment.addEventListener("click", () => {
    if (!state.activeCommentPostId) return;
    const input = el.commentInput; const content = input.value.trim(); if (!content) return alert("先写一点内容再发布评论吧。");
    addComment(state.activeCommentPostId, content, state.activeCommentReplyTarget);
    state.posts = state.posts.map(p => p.id === state.activeCommentPostId ? { ...p, comments: getComments(state.activeCommentPostId).length } : p);
    savePosts(); state.activeCommentReplyTarget = null; input.dataset.replyTo = ""; input.placeholder = "写点有用的回复，让这条内容更热闹"; input.value = ""; renderComments(state.activeCommentPostId); renderPosts();
  });
  el.commentList.addEventListener("click", e => {
    const replyBtn = e.target.closest("[data-comment-reply]"); const deleteBtn = e.target.closest("[data-comment-delete]");
    if (replyBtn) { state.activeCommentPostId = Number(replyBtn.dataset.postId); state.activeCommentReplyTarget = Number(replyBtn.dataset.commentReply); el.commentInput.dataset.replyTo = String(state.activeCommentReplyTarget); el.commentInput.placeholder = `回复 @${replyBtn.dataset.commentAuthor}`; el.commentInput.focus(); return; }
    if (deleteBtn) { const postId = Number(deleteBtn.dataset.postId); const commentId = Number(deleteBtn.dataset.commentDelete); if (!confirm("确定删除这条评论吗？")) return; deleteComment(postId, commentId); state.posts = state.posts.map(p => p.id === postId ? { ...p, comments: getComments(postId).length } : p); savePosts(); renderComments(postId); renderPosts(); }
  });
}

async function bootstrap() {
  cacheElements();
  await loadState();
  initInteractions();
  renderAll();
  document.querySelectorAll(".pill[data-filter]")[0]?.classList.add("active");
}

bootstrap();
