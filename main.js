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
    // 规则：
    //   1) 通过 GitHub API 实时获取
    //   2) 缓存有效期 30 分钟；有效期内不再发请求，直接用缓存
    //   3) 缓存过期后才重新请求；若本次请求失败，则回退到上次缓存（即使已过期）
    var STAR_CACHE_KEY = 'prg-repo-stars-v1';
    var STAR_CACHE_TTL = 30 * 60 * 1000; // 30 分钟
    var STAR_TIMEOUT = 8000;             // 单次请求超时

    // 读取缓存：返回 { repos, timestamp }, 无缓存或损坏时返回 null
    function readStarCache() {
        try {
            var raw = localStorage.getItem(STAR_CACHE_KEY);
            if (!raw) return null;
            var data = JSON.parse(raw);
            if (!data || typeof data.timestamp !== 'number' || !data.repos) return null;
            return data;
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
        } catch (e) { /* 无痕模式或配额满时忽略 */ }
    }

    function formatStars(value) {
        return value >= 1000
            ? (value / 1000).toFixed(1).replace(/\.0$/, '') + 'k'
            : String(value);
    }

    // 按仓库名分别写入星数；拿不到真实值时隐藏星数段，绝不显示占位数字
    function applyStars(repos) {
        var nodes = document.querySelectorAll('.repo-badge-star[data-repo]');
        Array.prototype.forEach.call(nodes, function (node) {
            var name = node.getAttribute('data-repo');
            var value = repos ? repos[name] : undefined;
            var num = node.querySelector('span');
            if (typeof value === 'number' && isFinite(value)) {
                if (num) num.textContent = formatStars(value);
                node.hidden = false;
                node.removeAttribute('title');
            } else {
                if (num) num.textContent = '';
                node.hidden = true;
                node.setAttribute('title', '暂未取得该仓库的 Star 数（接口限流或离线），点击右侧图标可重试');
            }
        });
    }

    // 带超时的 JSON 请求；失败抛出异常
    function fetchJson(url) {
        var controller = typeof AbortController === 'function' ? new AbortController() : null;
        var timer = controller ? setTimeout(function () { controller.abort(); }, STAR_TIMEOUT) : null;

        return fetch(url, {
            headers: { 'Accept': 'application/vnd.github+json' },
            signal: controller ? controller.signal : undefined,
            cache: 'no-store'
        })
            .then(function (res) {
                if (!res.ok) throw new Error('HTTP ' + res.status);
                return res.json();
            })
            .then(function (data) {
                if (timer) clearTimeout(timer);
                return data;
            })
            .catch(function (err) {
                if (timer) clearTimeout(timer);
                throw err;
            });
    }

    function fetchStars() {
        var cached = readStarCache();

        // 缓存仍在有效期内：直接用缓存，不发任何请求
        if (cached && (Date.now() - cached.timestamp) < STAR_CACHE_TTL) {
            applyStars(cached.repos);
            return;
        }

        // 缓存已过期或不存在：先展示旧缓存兜底（如果有），再请求最新值
        var staleRepos = cached ? cached.repos : null;
        if (staleRepos) applyStars(staleRepos);

        var names = [];
        Array.prototype.forEach.call(
            document.querySelectorAll('.repo-badge-star[data-repo]'),
            function (node) {
                var name = node.getAttribute('data-repo');
                if (name && names.indexOf(name) === -1) names.push(name);
            }
        );
        if (!names.length) return;

        var resolved = {};
        var pending = names.length;

        function settle() {
            pending--;
            if (pending > 0) return;

            var freshNames = Object.keys(resolved).filter(function (k) {
                return typeof resolved[k] === 'number';
            });

            if (freshNames.length > 0) {
                // 合并：新取到的值与旧缓存（如果某个仓库请求失败则沿用旧值）
                var merged = {};
                Object.keys(staleRepos || {}).forEach(function (k) {
                    merged[k] = staleRepos[k];
                });
                freshNames.forEach(function (k) { merged[k] = resolved[k]; });
                applyStars(merged);
                writeStarCache(merged);
            } else if (staleRepos) {
                // 全部请求失败：使用上次缓存（即使已过期）
                applyStars(staleRepos);
            } else {
                // 无新数据也无旧缓存：隐藏星数，不展示任何占位数字
                applyStars(null);
            }
        }

        names.forEach(function (name) {
            fetchJson('https://api.github.com/repos/' + name)
                .then(function (data) {
                    if (typeof data.stargazers_count === 'number') {
                        resolved[name] = data.stargazers_count;
                    }
                    settle();
                })
                .catch(function (err) {
                    console.debug('[page-redirect-goat] star fetch failed:', name, err && err.message);
                    settle();
                });
        });
    }

    /* ---------- 启动 ---------- */
    function initStarRetry() {
        // 星数未能获取时，点击徽标的星数区再试一次（不影响徽标本身的跳转链接）
        Array.prototype.forEach.call(
            document.querySelectorAll('.repo-badge'),
            function (badge) {
                var starNode = badge.querySelector('.repo-badge-star[data-repo]');
                if (!starNode) return;
                starNode.addEventListener('click', function (e) {
                    if (!starNode.hidden) return; // 已有数值时保持正常跳转
                    e.preventDefault();
                    e.stopPropagation();
                    fetchStars();
                });
            }
        );
    }

    function boot() {
        initTheme();
        initCaseFilter();
        initNavHighlight();
        initStarRetry();
        fetchStars();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
