let allVideos = [];
let currentFilter = 'all';
let currentPage = 'videos';
let sortBy = 'newest';
let currentLang = 'te';

const i18n = {
  te: {
    channelName: 'Praveen Talks',
    channelDesc: 'మీ Journey Partner 🚌 - APSRTC, TGSRTC బస్సుల సమాచారం, రూట్ వివరాలు, టికెట్ ధరలు, రియల్ ట్రావెల్ రివ్యూలు',
    tabVideos: 'వీడియోలు',
    tabAnalytics: 'అనలిటిక్స్',
    tabJourney: 'జర్నీ',
    all: 'అన్నీ',
    today: 'ఈరోజు',
    week: 'ఈ వారం',
    month: 'ఈ నెల',
    year: 'ఈ ఏడాది',
    searchPlaceholder: 'వీడియోలను శోధించండి...',
    newest: 'కొత్తవి',
    oldest: 'పాతవి',
    mostViewed: 'ఎక్కువ వ్యూస్',
    mostLiked: 'ఎక్కువ లైక్స్',
    channelAnalytics: 'ఛానెల్ అనలిటిక్స్',
    totalViews: 'మొత్తం వ్యూస్',
    totalLikes: 'మొత్తం లైక్స్',
    avgViews: 'సగటు వ్యూస్',
    engagement: 'ఎంగేజ్మెంట్',
    uploads: 'అప్‌లోడ్‌లు',
    bestViews: 'అత్యధిక వ్యూస్',
    top10: 'టాప్ 10 మోస్ట్ వ్యూడ్',
    viewsOverTime: 'కాలానుగుణ వ్యూస్',
    monthlyUploads: 'నెలవారీ అప్‌లోడ్‌లు',
    viewsDist: 'వ్యూస్ డిస్ట్రిబ్యూషన్',
    uploadDay: 'వారంలో అప్‌లోడ్ రోజు',
    durationPerf: 'డ్యూరేషన్ vs పెర్ఫార్మెన్స్',
    growthRate: 'గ్రోత్ రేట్ (నెలకు నెల)',
    journeyTitle: 'మీ Journey Partner 🚌',
    journeyMsg: '"మన channel లో regular గా Bus Timings, Ticket Fares, Route Details, and Real Bus Journey Reviews upload చేస్తాం"',
    journeyDetail: 'APSRTC, TGSRTC, Super Luxury, Express, Pallevelugu, AC & Non AC buses గురించి complete information మరియు genuine experience vlogs ఇవ్వబడతాయి. Long distance bus journeys, Timings & fare details, Route explanation, Travel guidance from Kurnool & other cities, Bus review & passenger experience. Travel చేయడానికి ముందు correct information కావాలంటే మా channel ని subscribe చేసుకోండి.',
    videosUploaded: 'వీడియోలు అప్‌లోడ్',
    totalViewsLabel: 'మొత్తం వ్యూస్',
    totalLikesLabel: 'మొత్తం లైక్స్',
    journeyQuote: '"Travel Smart ✨ Travel Safe ✨ Stay Updated"',
    contact: 'సంప్రదించండి',
    contactPromo: 'ప్రమోషన్ & సమస్యలు: mattepraveenkumar123@gmail.com',
    developer: 'డెవలపర్: Ikbhal',
    footerDev: 'Developed by IkBhal · theikbhal@gmail.com · +91 9901014560',
    views: 'వ్యూస్',
    likes: 'లైక్స్',
    commentsLabel: 'కామెంట్స్',
    videos: 'వీడియోలు',
    noVideos: 'వీడియోలు కనిపించలేదు',
    loading: 'లోడ్ అవుతోంది...',
    error: 'డేటా లోడ్ చేయడంలో లోపం',
    failed: 'వీడియోలు లోడ్ చేయడం విఫలమైంది'
  },
  hi: {
    channelName: 'Praveen Talks',
    channelDesc: 'आपका Journey Partner 🚌 - APSRTC, TGSRTC बसों की जानकारी, रूट विवरण, टिकट कीमतें, वास्तविक यात्रा समीक्षाएं',
    tabVideos: 'वीडियो',
    tabAnalytics: 'एनालिटिक्स',
    tabJourney: 'यात्रा',
    all: 'सभी',
    today: 'आज',
    week: 'इस सप्ताह',
    month: 'इस महीने',
    year: 'इस वर्ष',
    searchPlaceholder: 'वीडियो खोजें...',
    newest: 'नए',
    oldest: 'पुराने',
    mostViewed: 'सबसे ज्यादा देखे',
    mostLiked: 'सबसे ज्यादा लाइक',
    channelAnalytics: 'चैनल एनालिटिक्स',
    totalViews: 'कुल व्यूज',
    totalLikes: 'कुल लाइक्स',
    avgViews: 'औसत व्यूज',
    engagement: 'एंगेजमेंट',
    uploads: 'अपलोड',
    bestViews: 'सबसे ज्यादा व्यूज',
    top10: 'टॉप 10 मोस्ट व्यूड',
    viewsOverTime: 'समय के साथ व्यूज',
    monthlyUploads: 'मासिक अपलोड',
    viewsDist: 'व्यूज वितरण',
    uploadDay: 'अपलोड का दिन',
    durationPerf: 'अवधि vs प्रदर्शन',
    growthRate: 'ग्रोथ रेट (महीने दर महीने)',
    journeyTitle: 'आपका Journey Partner 🚌',
    journeyMsg: '"हमारे channel पर नियमित रूप से Bus Timings, Ticket Fares, Route Details और Real Bus Journey Reviews अपलोड करते हैं"',
    journeyDetail: 'APSRTC, TGSRTC, Super Luxury, Express, Pallevelugu, AC & Non AC बसों के बारे में complete information और genuine experience vlogs दिए जाते हैं। Long distance bus journeys, Timings & fare details, Route explanation, Travel guidance from Kurnool & other cities, Bus review & passenger experience। यात्रा करने से पहले सही जानकारी चाहिए तो हमारे channel को subscribe करें।',
    videosUploaded: 'वीडियो अपलोड',
    totalViewsLabel: 'कुल व्यूज',
    totalLikesLabel: 'कुल लाइक्स',
    journeyQuote: '"Travel Smart ✨ Travel Safe ✨ Stay Updated"',
    contact: 'संपर्क करें',
    contactPromo: 'प्रमोशन और समस्याएं: mattepraveenkumar123@gmail.com',
    developer: 'डेवलपर: Ikbhal',
    footerDev: 'Developed by IkBhal · theikbhal@gmail.com · +91 9901014560',
    views: 'व्यूज',
    likes: 'लाइक्स',
    commentsLabel: 'कमेंट्स',
    videos: 'वीडियो',
    noVideos: 'कोई वीडियो नहीं मिला',
    loading: 'लोड हो रहा है...',
    error: 'डेटा लोड करने में त्रुटि',
    failed: 'वीडियो लोड करने में विफल'
  },
  en: {
    channelName: 'Praveen Talks',
    channelDesc: 'Your Journey Partner 🚌 - APSRTC, TGSRTC Bus Info, Route Details, Ticket Fares, Real Travel Reviews',
    tabVideos: 'Videos',
    tabAnalytics: 'Analytics',
    tabJourney: 'Journey',
    all: 'All',
    today: 'Today',
    week: 'Week',
    month: 'Month',
    year: 'Year',
    searchPlaceholder: 'Search videos...',
    newest: 'Newest',
    oldest: 'Oldest',
    mostViewed: 'Most Viewed',
    mostLiked: 'Most Liked',
    channelAnalytics: 'Channel Analytics',
    totalViews: 'Total Views',
    totalLikes: 'Total Likes',
    avgViews: 'Avg Views',
    engagement: 'Engagement',
    uploads: 'Uploads',
    bestViews: 'Best Views',
    top10: 'Top 10 Most Viewed',
    viewsOverTime: 'Views Over Time',
    monthlyUploads: 'Monthly Uploads',
    viewsDist: 'Views Distribution',
    uploadDay: 'Upload Day of Week',
    durationPerf: 'Duration vs Performance',
    growthRate: 'Growth Rate (Month over Month)',
    journeyTitle: 'Your Journey Partner 🚌',
    journeyMsg: '"We regularly upload Bus Timings, Ticket Fares, Route Details, and Real Bus Journey Reviews on our channel"',
    journeyDetail: 'APSRTC, TGSRTC, Super Luxury, Express, Pallevelugu, AC & Non AC buses complete information and genuine experience vlogs. Long distance bus journeys, Timings & fare details, Route explanation, Travel guidance from Kurnool & other cities, Bus review & passenger experience. Subscribe to our channel for correct information before you travel.',
    videosUploaded: 'Videos Uploaded',
    totalViewsLabel: 'Total Views',
    totalLikesLabel: 'Total Likes',
    journeyQuote: '"Travel Smart ✨ Travel Safe ✨ Stay Updated"',
    contact: 'Contact',
    contactPromo: 'Promotion & Issues: mattepraveenkumar123@gmail.com',
    developer: 'Developer: Ikbhal',
    footerDev: 'Developed by IkBhal · theikbhal@gmail.com · +91 9901014560',
    views: 'Views',
    likes: 'Likes',
    commentsLabel: 'Comments',
    videos: 'Videos',
    noVideos: 'No videos found',
    loading: 'Loading...',
    error: 'Error loading data',
    failed: 'Failed to load videos'
  }
};

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === 'te' ? 'te' : lang === 'hi' ? 'hi' : 'en';
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if (i18n[lang] && i18n[lang][key]) {
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') el.placeholder = i18n[lang][key];
      else el.textContent = i18n[lang][key];
    }
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (i18n[lang] && i18n[lang][key]) el.placeholder = i18n[lang][key];
  });
  document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
  localStorage.setItem('pt-lang', lang);
}

function fmtNum(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n;
}

function fmtDate(d) {
  if (!d) return '';
  const s = String(d);
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[parseInt(s.slice(4,6))-1]} ${parseInt(s.slice(6,8))}, ${s.slice(0,4)}`;
}

function fmtDuration(sec) {
  if (!sec) return '';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function timeAgo(d) {
  if (!d) return '';
  const s = String(d);
  const date = new Date(parseInt(s.slice(0,4)), parseInt(s.slice(4,6))-1, parseInt(s.slice(6,8)));
  const now = new Date();
  const diff = (now - date) / (1000 * 60 * 60 * 24);
  if (diff < 1) return 'Today';
  if (diff < 2) return 'Yesterday';
  if (diff < 7) return Math.floor(diff) + 'd ago';
  if (diff < 30) return Math.floor(diff/7) + 'w ago';
  if (diff < 365) return Math.floor(diff/30) + 'mo ago';
  return Math.floor(diff/365) + 'y ago';
}

function filterVideos(filter) {
  const now = new Date();
  const today = now.getFullYear() + String(now.getMonth()+1).padStart(2,'0') + String(now.getDate()).padStart(2,'0');
  if (filter === 'all') return allVideos;
  return allVideos.filter(v => {
    if (!v.date) return false;
    const d = String(v.date);
    if (filter === 'today') return d === today;
    if (filter === 'week') {
      const vd = new Date(parseInt(d.slice(0,4)), parseInt(d.slice(4,6))-1, parseInt(d.slice(6,8)));
      return vd >= new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    }
    if (filter === 'month') {
      const vd = new Date(parseInt(d.slice(0,4)), parseInt(d.slice(4,6))-1, parseInt(d.slice(6,8)));
      return vd >= new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    }
    if (filter === 'year') return d.slice(0,4) === String(now.getFullYear());
    return false;
  });
}

function sortVideos(videos, sort) {
  const sorted = [...videos];
  if (sort === 'newest') sorted.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  else if (sort === 'oldest') sorted.sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  else if (sort === 'views') sorted.sort((a, b) => b.views - a.views);
  else if (sort === 'likes') sorted.sort((a, b) => b.likes - a.likes);
  return sorted;
}

function renderVideos() {
  const grid = document.getElementById('videoGrid');
  const search = (document.getElementById('search').value || '').toLowerCase();
  const filtered = filterVideos(currentFilter).filter(v => v.title.toLowerCase().includes(search));
  const sorted = sortVideos(filtered, sortBy);

  const lang = currentLang;
  const s = sorted.length;
  document.getElementById('statsBar').textContent = s + ' ' + (s !== 1 ? i18n[lang].videos : i18n[lang].videos.slice(0,-1));

  if (sorted.length === 0) {
    grid.innerHTML = '<div class="loading">' + i18n[lang].noVideos + '</div>';
    return;
  }

  grid.innerHTML = sorted.map(v => `
    <a class="video-card" href="${v.url}" target="_blank" rel="noopener">
      <div class="thumb">
        <img src="${v.thumbnail}" alt="${v.title}" loading="lazy" onerror="this.src='https://i.ytimg.com/vi/${v.videoId}/hqdefault.jpg'">
        <span class="dur">${fmtDuration(v.duration)}</span>
      </div>
      <div class="info">
        <h3>${v.title}</h3>
        <div class="meta">
          <span>👁 ${fmtNum(v.views)}</span>
          <span>👍 ${fmtNum(v.likes)}</span>
          <span>📅 ${timeAgo(v.date)}</span>
        </div>
      </div>
    </a>
  `).join('');
}

function renderAnalytics() {
  const v = allVideos;
  if (!v.length) return;
  const totalViews = v.reduce((s, x) => s + x.views, 0);
  const totalLikes = v.reduce((s, x) => s + x.likes, 0);
  const avgViews = Math.round(totalViews / v.length);
  const engRate = totalViews > 0 ? (totalLikes / totalViews * 100).toFixed(1) : '0.0';
  const bestViews = Math.max(...v.map(x => x.views));
  const bestViewsVideo = v.find(x => x.views === bestViews);

  document.getElementById('totalViews').textContent = fmtNum(totalViews);
  document.getElementById('totalLikes').textContent = fmtNum(totalLikes);
  document.getElementById('avgViews').textContent = fmtNum(avgViews);
  document.getElementById('engagementRate').textContent = engRate + '%';
  document.getElementById('totalVideos').textContent = v.length;
  document.getElementById('bestViews').textContent = fmtNum(bestViews);

  // Top 10
  const top10 = [...v].sort((a, b) => b.views - a.views).slice(0, 10);
  const maxTop = top10[0].views || 1;
  document.getElementById('topVideos').innerHTML = top10.map((x, i) => `
    <a class="top-item" href="${x.url}" target="_blank">
      <span class="top-rank">${i + 1}</span>
      <img class="top-thumb" src="${x.thumbnail}" alt="" loading="lazy">
      <div class="top-info">
        <span class="top-title">${x.title}</span>
        <span class="top-meta">${fmtNum(x.views)} views · ${fmtNum(x.likes)} likes · ${fmtDate(x.date)}</span>
      </div>
      <div class="top-bar-wrap"><div class="top-bar" style="width:${(x.views / maxTop) * 100}%"></div></div>
    </a>
  `).join('');

  // Monthly data
  const monthly = {};
  v.forEach(x => {
    if (!x.date) return;
    const key = String(x.date).slice(0, 6);
    if (!monthly[key]) monthly[key] = { views: 0, count: 0, likes: 0 };
    monthly[key].views += x.views;
    monthly[key].count += 1;
    monthly[key].likes += x.likes;
  });
  const months = Object.keys(monthly).sort();

  // Views over time
  const maxViewsM = Math.max(...months.map(m => monthly[m].views), 1);
  document.getElementById('viewsChart').innerHTML = months.map(m => {
    const h = (monthly[m].views / maxViewsM) * 100;
    return `<div class="bar" style="height:${Math.max(h, 2)}%" title="${fmtDate(m+'01')}: ${fmtNum(monthly[m].views)} views">
      <span class="bar-label">${m.slice(4,6)}/${m.slice(2,4)}</span>
    </div>`;
  }).join('');

  // Trend
  const lastM = months[months.length - 1];
  const prevM = months[months.length - 2];
  const trend = document.getElementById('viewsTrend');
  if (lastM && prevM && monthly[prevM].views > 0) {
    const change = ((monthly[lastM].views - monthly[prevM].views) / monthly[prevM].views * 100).toFixed(0);
    const isUp = change >= 0;
    trend.innerHTML = `<span class="${isUp ? 'up' : 'down'}">${isUp ? '▲' : '▼'} ${Math.abs(change)}% vs prev month</span>`;
  } else trend.innerHTML = '';

  // Monthly uploads
  const maxCount = Math.max(...months.map(m => monthly[m].count), 1);
  document.getElementById('monthlyChart').innerHTML = months.map(m => {
    const h = (monthly[m].count / maxCount) * 100;
    return `<div class="bar" style="height:${Math.max(h, 2)}%" title="${fmtDate(m+'01')}: ${monthly[m].count} videos">
      <span class="bar-label">${m.slice(4,6)}/${m.slice(2,4)}</span>
    </div>`;
  }).join('');

  // Views distribution
  const ranges = [
    { label: '0-100', min: 0, max: 100 },
    { label: '100-500', min: 100, max: 500 },
    { label: '500-1K', min: 500, max: 1000 },
    { label: '1K-5K', min: 1000, max: 5000 },
    { label: '5K-10K', min: 5000, max: 10000 },
    { label: '10K+', min: 10000, max: Infinity },
  ];
  const dist = ranges.map(r => ({ ...r, count: 0 }));
  v.forEach(x => {
    for (const d of dist) { if (x.views >= d.min && x.views < d.max) { d.count++; break; } }
  });
  const maxDist = Math.max(...dist.map(d => d.count), 1);
  document.getElementById('distChart').innerHTML = dist.map(d => `
    <div class="dist-bar">
      <span class="label">${d.label}</span>
      <div class="fill-wrap"><div class="fill" style="width:${(d.count / maxDist) * 100}%"></div></div>
      <span class="val">${d.count}</span>
    </div>
  `).join('');

  // Upload day of week
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dayCount = [0, 0, 0, 0, 0, 0, 0];
  v.forEach(x => {
    if (!x.date) return;
    const d = String(x.date);
    const wd = new Date(parseInt(d.slice(0,4)), parseInt(d.slice(4,6))-1, parseInt(d.slice(6,8))).getDay();
    dayCount[wd]++;
  });
  const maxDay = Math.max(...dayCount, 1);
  document.getElementById('dayChart').innerHTML = days.map((day, i) => `
    <div class="bar" style="height:${(dayCount[i] / maxDay) * 100}%" title="${day}: ${dayCount[i]} videos">
      <span class="bar-label">${day}</span>
      ${dayCount[i] > 0 ? `<span class="bar-val">${dayCount[i]}</span>` : ''}
    </div>
  `).join('');

  // Duration buckets
  const durBuckets = [
    { label: '0-3m', min: 0, max: 180 },
    { label: '3-5m', min: 180, max: 300 },
    { label: '5-8m', min: 300, max: 480 },
    { label: '8-12m', min: 480, max: 720 },
    { label: '12m+', min: 720, max: Infinity },
  ];
  const durData = durBuckets.map(b => {
    const videos = v.filter(x => x.duration >= b.min && x.duration < b.max);
    return {
      ...b,
      count: videos.length,
      avgViews: videos.length > 0 ? Math.round(videos.reduce((s, x) => s + x.views, 0) / videos.length) : 0
    };
  });
  const maxDurViews = Math.max(...durData.map(d => d.avgViews), 1);
  document.getElementById('durationChart').innerHTML = durData.map(d => `
    <div class="dist-bar">
      <span class="label">${d.label}</span>
      <div class="fill-wrap"><div class="fill" style="width:${(d.avgViews / maxDurViews) * 100}%"></div></div>
      <span class="val">${fmtNum(d.avgViews)}</span>
    </div>
  `).join('');

  // Growth rate
  let maxGrowth = 1;
  const growthData = [];
  for (let i = 1; i < months.length; i++) {
    const prev = monthly[months[i-1]].views;
    const curr = monthly[months[i]].views;
    const rate = prev > 0 ? ((curr - prev) / prev * 100) : 0;
    growthData.push({ month: months[i], rate });
    if (Math.abs(rate) > maxGrowth) maxGrowth = Math.abs(rate);
  }
  document.getElementById('growthChart').innerHTML = growthData.map(g => {
    const h = (g.rate / maxGrowth) * 50;
    const isPos = g.rate >= 0;
    return `<div class="growth-bar ${isPos ? 'positive' : 'negative'}" style="height:${Math.abs(h)}%;margin-top:${isPos ? 50 - Math.abs(h) : 50}%" title="${fmtDate(g.month+'01')}: ${g.rate >= 0 ? '+' : ''}${g.rate.toFixed(0)}%">
      <span class="bar-label">${g.month.slice(4,6)}/${g.month.slice(2,4)}</span>
    </div>`;
  }).join('');
}

function init() {
  const savedLang = localStorage.getItem('pt-lang') || 'te';
  setLanguage(savedLang);

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  const xhr = new XMLHttpRequest();
  xhr.open('GET', 'praveen_talks_videos.json?' + Date.now());
  xhr.onload = () => {
    if (xhr.status === 200) {
      try {
        const data = JSON.parse(xhr.responseText);
        allVideos = data.videos;
        document.getElementById('subInfo').textContent = fmtNum(data.subscribers) + ' subscribers · ' + data.totalVideos + ' videos';
        renderVideos();
        renderAnalytics();
        document.getElementById('inspireVideos').textContent = data.totalVideos;
        document.getElementById('inspireViews').textContent = fmtNum(data.totalViews) + '+';
        const totalLikes = data.videos.reduce((s, x) => s + x.likes, 0);
        document.getElementById('inspireLikes').textContent = fmtNum(totalLikes) + '+';
      } catch(e) {
        document.getElementById('videoGrid').innerHTML = '<div class="loading">' + i18n[currentLang].error + '</div>';
      }
    }
  };
  xhr.onerror = () => {
    document.getElementById('videoGrid').innerHTML = '<div class="loading">' + i18n[currentLang].failed + '</div>';
  };
  xhr.send();

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentPage = tab.dataset.page;
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      document.getElementById('page-' + currentPage).classList.add('active');
      if (currentPage === 'analytics') renderAnalytics();
    });
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.filter;
      renderVideos();
    });
  });

  document.getElementById('sortBy').addEventListener('change', e => {
    sortBy = e.target.value;
    renderVideos();
  });

  let searchTimer;
  document.getElementById('search').addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(renderVideos, 200);
  });
}

document.addEventListener('DOMContentLoaded', init);
