/* ============================================================
   页面重定向靶场 · 交互逻辑
   - 分类筛选 + 关键词搜索（可组合）
   - 结果计数、空状态
   - 亮暗主题切换（记忆到 localStorage）
   - 导航高亮
   - 两个 GitHub 仓库的 Star 数懒加载（带缓存与失败回退）
   ============================================================ */
(function () {
    'use strict';

    var THEME_KEY = 'prg-theme';

    /* ---------- 主题切换 ---------- */
    function initTheme() {
        var toggle = document.getElementById('theme-toggle');
        if (!toggle) return;

        toggle.addEventListener('click', function () {
            var root = document.documentElement;
            var current = root.getAttribute('data-theme');
            if (!current) {
                // 当前跟随系统，则先切到与系统相反的主题
                var prefersDark = window.matchMedia &&
                    window.matchMedia('(prefers-color-scheme: dark)').matches;
                current = prefersDark ? 'dark' : 'light';
            }
            var next = current === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try {
                localStorage.setItem(THEME_KEY, next);
            } catch (e) { /* 无痕模式等场景忽略 */ }
        });
    }

    /* ---------- 用例筛选 + 搜索 ---------- */
    function initCaseFilter() {
        var list = document.getElementById('test-list');
        if (!list) return;

        var cards = Array.prototype.slice.call(list.querySelectorAll('.test-card'));
        var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));
        var searchInput = document.getElementById('case-search');
        var searchClear = document.getElementById('search-clear');
        var resultCount = document.getElementById('result-count');
        var emptyState = document.getElementById('empty-state');

        var activeFilter = 'all';
        var keyword = '';

        function normalize(s) {
            return (s || '').toLowerCase().replace(/\s+/g, ' ').trim();
        }

        function apply() {
            var shown = 0;
            cards.forEach(function (card) {
                var matchCat = activeFilter === 'all' || card.dataset.category === activeFilter;
                var haystack = normalize(card.dataset.title + ' ' + card.dataset.desc);
                var matchKw = !keyword || haystack.indexOf(keyword) !== -1;
                var visible = matchCat && matchKw;
                card.classList.toggle('hidden', !visible);
                if (visible) shown++;
            });

            if (resultCount) {
                resultCount.textContent = shown === cards.length
                    ? '共 ' + cards.length + ' 个用例'
                    : '匹配 ' + shown + ' / ' + cards.length + ' 个用例';
            }
            if (emptyState) {
                emptyState.hidden = shown !== 0;
            }
            if (searchClear) {
                searchClear.hidden = !keyword;
            }
        }

        filterBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                filterBtns.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');
                activeFilter = btn.dataset.filter || 'all';
                apply();
            });
        });

        if (searchInput) {
            searchInput.addEventListener('input', function () {
                keyword = normalize(searchInput.value);
                apply();
            });
            // 按 Esc 清空搜索
            searchInput.addEventListener('keydown', function (e) {
                if (e.key === 'Escape') {
                    searchInput.value = '';
                    keyword = '';
                    apply();
                }
            });
        }

        if (searchClear) {
            searchClear.addEventListener('click', function () {
                if (searchInput) searchInput.value = '';
                keyword = '';
                apply();
                if (searchInput) searchInput.focus();
            });
        }

        apply();
    }

    /* ---------- 导航高亮 ---------- */
    function initNavHighlight() {
        var links = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
        var sections = links
            .map(function (link) {
                var id = link.getAttribute('href');
                return id && id.charAt(0) === '#' ? document.querySelector(id) : null;
            })
            .filter(Boolean);

        if (!links.length || !sections.length || !('IntersectionObserver' in window)) return;

        var byId = {};
        links.forEach(function (link) {
            byId[link.getAttribute('href').slice(1)] = link;
        });

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var link = byId[entry.target.id];
                if (!link) return;
                links.forEach(function (l) { l.classList.remove('is-active'); });
                link.classList.add('is-active');
            });
        }, { rootMargin: '-70px 0px -60% 0px', threshold: 0 });

        sections.forEach(function (s) { observer.observe(s); });
    }

    /* ---------- GitHub Star 数 ---------- */
    var STAR_CACHE_KEY = 'prg-repo-stars-v1';
    var STAR_CACHE_TTL = 60 * 60 * 1000; // 1 小时

    function readStarCache() {
        try {
            var raw = localStorage.getItem(STAR_CACHE_KEY);
            if (!raw) return null;
            var data = JSON.parse(raw);
            if (!data || typeof data.timestamp !== 'number') return null;
            if (Date.now() - data.timestamp > STAR_CACHE_TTL) return null;
            return data.repos || null;
        } catch (e) {
            return null;
        }
    }

    function writeStarCache(repos) {
        try {
            localStorage.setItem(STAR_CACHE_KEY, JSON.stringify({
                timestamp: Date.now(),
                repos: repos
            }));
        } catch (e) { /* ignore */ }
    }

    function applyStars(repos) {
        if (!repos) return;
        var nodes = document.querySelectorAll('.repo-badge-star[data-repo]');
        Array.prototype.forEach.call(nodes, function (node) {
            var name = node.getAttribute('data-repo');
            var value = repos[name];
            if (typeof value !== 'number') return;
            var num = node.querySelector('span');
            if (num) num.textContent = value >= 1000
                ? (value / 1000).toFixed(1).replace(/\.0$/, '') + 'k'
                : String(value);
        });
    }

    function fetchStars() {
        var cached = readStarCache();
        if (cached) {
            applyStars(cached);
            return;
        }

        var nodes = document.querySelectorAll('.repo-badge-star[data-repo]');
        var repos = {};
        Array.prototype.forEach.call(nodes, function (node) {
            repos[node.getAttribute('data-repo')] = null;
        });
        var names = Object.keys(repos).filter(function (n) { return n; });
        if (!names.length) return;

        var resolved = {};
        var pending = names.length;

        function done() {
            if (pending > 0) return;
            var hasAny = Object.keys(resolved).some(function (k) {
                return typeof resolved[k] === 'number';
            });
            applyStars(resolved);
            if (hasAny) writeStarCache(resolved);
        }

        names.forEach(function (name) {
            fetch('https://api.github.com/repos/' + name, {
                headers: { 'Accept': 'application/vnd.github+json' }
            })
                .then(function (res) {
                    if (!res.ok) throw new Error('HTTP ' + res.status);
                    return res.json();
                })
                .then(function (data) {
                    if (typeof data.stargazers_count === 'number') {
                        resolved[name] = data.stargazers_count;
                    }
                    pending--;
                    done();
                })
                .catch(function (err) {
                    // 匿名请求限流或离线时静默失败，保留静态兜底值
                    console.debug('[page-redirect-goat] star fetch failed:', name, err && err.message);
                    pending--;
                    done();
                });
        });
    }

    /* ---------- 启动 ---------- */
    function boot() {
        initTheme();
        initCaseFilter();
        initNavHighlight();
        fetchStars();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
