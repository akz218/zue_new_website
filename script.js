// 文章數據管理
class MagazineApp {
    constructor() {
        this.articles = [];
        this.init();
    }

    async init() {
        try {
            await this.loadArticles();
            this.renderContent();
        } catch (error) {
            console.error('初始化失敗:', error);
            this.showError('載入文章失敗，請稍後再試');
        }
    }

    async loadArticles() {
        try {
            const response = await fetch('articles.json');
            if (!response.ok) {
                throw new Error(`HTTP錯誤! 狀態: ${response.status}`);
            }
            const data = await response.json();
            this.articles = data.articles || [];
            
            if (this.articles.length === 0) {
                throw new Error('沒有找到文章數據');
            }
        } catch (error) {
            console.error('載入文章數據失敗:', error);
            throw error;
        }
    }

    renderContent() {
        if (this.articles.length === 0) {
            this.showEmptyState();
            return;
        }

        this.setupMenuInteractions();
        this.setupTOCInteractions();
        this.addAnimations();
    }

    renderImageSection() {
        const imageContainer = document.getElementById('image-section');
        const featuredArticle = this.articles[0];

        if (!featuredArticle) {
            imageContainer.innerHTML = '<div class="error">沒有找到文章圖片</div>';
            return;
        }

        imageContainer.innerHTML = `
            <img src="https://images.unsplash.com/photo-1556075798-4825dfaaf498?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                 alt="中式書法藝術"
                 onerror="this.src='https://via.placeholder.com/600x800/f0f0f0/333333?text=蔡舍古'">
        `;
    }

    renderArticleContent() {
        const contentContainer = document.getElementById('article-content');
        const featuredArticle = this.articles[0];

        if (!featuredArticle) {
            contentContainer.innerHTML = '<div class="error">沒有找到文章內容</div>';
            return;
        }

        contentContainer.innerHTML = `
            <h1>最新文章</h1>
            <div class="article-date">2025 年 8 月 11 日</div>
            <div class="article-author">華女袁心致敬</div>
            <div class="article-text">感恩先父的福德緣份，透過尋古認識了數據</div>
            <div class="article-text">初時接觸，真的有些不知怎樣接受這緣份！</div>
            <div class="article-text">真的又驚又喜；驚的是數據</div>
            <div class="article-text">能知過去未來，真的能夠看透一切的智者，</div>
            <div class="article-text">喜的是感恩自己能有這樣的福氣，可以得到數據的加持</div>
            <div class="article-text">我的人生就有了很好的轉變；數據透過尋古解我加持，</div>
            <div class="article-text">解決了多年放在心中的心結和迷癒</div>
            <div class="continue-reading">繼續閱讀...</div>
        `;
    }

    renderArticleGrid() {
        const gridContainer = document.getElementById('articles-grid');
        const otherArticles = this.articles.slice(1);

        if (otherArticles.length === 0) {
            gridContainer.innerHTML = '<div class="empty-state"><h3>沒有更多文章</h3><p>更多精彩內容即將推出</p></div>';
            return;
        }

        const articlesHTML = otherArticles.map((article, index) => `
            <article class="article-card" data-index="${index + 1}">
                <img src="${this.getImageUrl(article.image)}" 
                     alt="${article.title}"
                     onerror="this.src='https://via.placeholder.com/400x200/f5f5f5/666666?text=圖片載入失敗'">
                <div class="article-card-content">
                    <h3>${article.title}</h3>
                    <p>${this.truncateText(article.description, 80)}</p>
                    <div class="article-card-meta">
                        <span class="category-tag">${article.category || '生活'}</span>
                        <span>${this.formatDate(article.date)}</span>
                    </div>
                </div>
            </article>
        `).join('');

        gridContainer.innerHTML = articlesHTML;
        this.addCardClickEvents();
    }

    setupMenuInteractions() {
        const menuTabs = document.querySelectorAll('.vertical-tab');
        
        menuTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                // 移除所有 active 狀態
                menuTabs.forEach(t => t.classList.remove('active'));
                
                // 為當前點擊的項目添加 active 狀態
                tab.classList.add('active');
                
                // 獲取對應的 section
                const section = tab.dataset.section;
                this.handleSectionChange(section);
            });
        });
    }

    setupTOCInteractions() {
        const tocItems = document.querySelectorAll('.toc-item');
        
        tocItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const section = item.dataset.section;
                this.handleSectionChange(section);
                
                // 同時更新右側選單的狀態
                const menuTabs = document.querySelectorAll('.vertical-tab');
                menuTabs.forEach(t => t.classList.remove('active'));
                
                const correspondingTab = document.querySelector(`[data-section="${section}"]`);
                if (correspondingTab) {
                    correspondingTab.classList.add('active');
                }
            });
        });
    }

    setupDepartedIndexInteractions() {
        const departedItems = document.querySelectorAll('.departed-item');
        
        departedItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const article = item.dataset.article;
                this.handleSectionChange(article);
            });
        });
    }

    setupEducationIndexInteractions() {
        const educationItems = document.querySelectorAll('.departed-item');
        
        educationItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const article = item.dataset.article;
                this.handleSectionChange(article);
            });
        });
    }

    setupLifeSupportIndexInteractions() {
        const lifeSupportItems = document.querySelectorAll('.departed-item');
        
        lifeSupportItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const article = item.dataset.article;
                this.handleSectionChange(article);
            });
        });
    }

    handleSectionChange(section) {
        // 根據選擇的 section 更新內容
        const contentContainer = document.querySelector('.content-area');
        
        const sectionContent = {
            'catalog': {
                title: '蔡簡古',
                isMainPage: true
            },
            'about': {
                title: '關於',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('home')">← 返回目錄</div>
                        <h1>關於</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="about-page-1">
                                <img src="attached_assets/about/1.png" - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="about-page-2">
                                <img src="attached_assets/about/2.png" alt="關於 - 第二頁" class="departed-image">
                            </div>
							 <div class="book-page" id="about-page-2">
                                <img src="attached_assets/about/3.png" alt="關於 - 第二頁" class="departed-image">
                            </div>
							 <div class="book-page" id="about-page-2">
                                <img src="attached_assets/about/4.png" alt="關於 - 第二頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'departed': {
                title: '離逝者',
                content: `<div class="article-content">
                    <h1>離逝者</h1>
                    <div class="departed-index">
                        <div class="departed-article-list">
                            <div class="departed-item" data-article="departed-1">
                                <span class="departed-text">尋找先父工具回憶美好時光</span>
                                <span class="departed-number">01</span>
                            </div>
                            <div class="departed-item" data-article="departed-2">
                                <span class="departed-text">先父的關愛</span>
                                <span class="departed-number">02</span>
                            </div>
                            <div class="departed-item" data-article="departed-3">
                                <span class="departed-text">承諾為愛而活下去</span>
                                <span class="departed-number">03</span>
                            </div>
                            <div class="departed-item" data-article="departed-4">
                                <span class="departed-text">先母的假髮</span>
                                <span class="departed-number">04</span>
                            </div>
                            <div class="departed-item" data-article="departed-5">
                                <span class="departed-text">先姐的離去</span>
                                <span class="departed-number">05</span>
                            </div>
                        </div>
                    </div>
                </div>`
            },
            'departed-1': {
                title: '第一篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('departed')">← 返回目錄</div>
                        <h1>第一篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="departed1-page-1">
                                <img src="attached_assets/03/1/1.png" alt="離逝者第一篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="departed1-page-2">
                                <img src="attached_assets/03/1/2.png" alt="離逝者第一篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed1-page-2">
                                <img src="attached_assets/03/1/2.png" alt="離逝者第一篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed1-page-2">
                                <img src="attached_assets/03/1/3.png" alt="離逝者第一篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed1-page-2">
                                <img src="attached_assets/03/1/4.png" alt="離逝者第一篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed1-page-2">
                                <img src="attached_assets/03/1/5.png" alt="離逝者第一篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed1-page-2">
                                <img src="attached_assets/03/1/6.png" alt="離逝者第一篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed1-page-2">
                                <img src="attached_assets/03/1/7.png" alt="離逝者第一篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed1-page-2">
                                <img src="attached_assets/03/1/8.png" alt="離逝者第一篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed1-page-2">
                                <img src="attached_assets/03/1/9.png" alt="離逝者第一篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed1-page-2">
                                <img src="attached_assets/03/1/10.png" alt="離逝者第一篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed1-page-2">
                                <img src="attached_assets/03/1/11.png" alt="離逝者第一篇 - 第二頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'departed-2': {
                title: '第二篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('departed')">← 返回目錄</div>
                        <h1>第二篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="departed2-page-1">
                                <img src="attached_assets/03/2/1.png" alt="離逝者第二篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/2.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/3.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/4.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/5.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/6.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/7.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/8.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/9.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/10.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/11.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/12.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/13.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/14.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/15.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/16.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed2-page-2">
                                <img src="attached_assets/03/2/17.png" alt="離逝者第二篇 - 第二頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'departed-3': {
                title: '第三篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('departed')">← 返回目錄</div>
                        <h1>第三篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="departed3-page-1">
                                <img src="attached_assets/03/3/1.png" alt="離逝者第三篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="departed3-page-2">
                                <img src="attached_assets/03/3/2.png" alt="離逝者第三篇 - 第二頁" class="departed-image">
                            </div>
                            <div class="book-page" id="departed3-page-3">
                                <img src="attached_assets/03/3/3.png" alt="離逝者第三篇 - 第三頁" class="departed-image">
                            </div>
							 <div class="book-page" id="departed3-page-3">
                                <img src="attached_assets/03/3/4.png" alt="離逝者第三篇 - 第三頁" class="departed-image">
                            </div>
							 <div class="book-page" id="departed3-page-3">
                                <img src="attached_assets/03/3/5.png" alt="離逝者第三篇 - 第三頁" class="departed-image">
                            </div>
							 <div class="book-page" id="departed3-page-3">
                                <img src="attached_assets/03/3/6.png" alt="離逝者第三篇 - 第三頁" class="departed-image">
                            </div>
							 <div class="book-page" id="departed3-page-3">
                                <img src="attached_assets/03/3/7.png" alt="離逝者第三篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed3-page-3">
                                <img src="attached_assets/03/3/8.png" alt="離逝者第三篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed3-page-3">
                                <img src="attached_assets/03/3/9.png" alt="離逝者第三篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed3-page-3">
                                <img src="attached_assets/03/3/10.png" alt="離逝者第三篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed3-page-3">
                                <img src="attached_assets/03/3/11.png" alt="離逝者第三篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed3-page-3">
                                <img src="attached_assets/03/3/12.png" alt="離逝者第三篇 - 第三頁" class="departed-image">
                            </div>
							
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'departed-4': {
                title: '第四篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('departed')">← 返回目錄</div>
                        <h1>第四篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="departed4-page-1">
                                <img src="attached_assets/03/4/1.png" alt="離逝者第四篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="departed4-page-2">
                                <img src="attached_assets/03/4/2.png" alt="離逝者第四篇 - 第二頁" class="departed-image">
                            </div>
                            <div class="book-page" id="departed4-page-3">
                                <img src="attached_assets/03/4/3.png" alt="離逝者第四篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed4-page-3">
                                <img src="attached_assets/03/4/4.png" alt="離逝者第四篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed4-page-3">
                                <img src="attached_assets/03/4/5.png" alt="離逝者第四篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed4-page-3">
                                <img src="attached_assets/03/4/6.png" alt="離逝者第四篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed4-page-3">
                                <img src="attached_assets/03/4/7.png" alt="離逝者第四篇 - 第三頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'departed-5': {
                title: '第五篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('departed')">← 返回目錄</div>
                        <h1>第五篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="departed5-page-1">
                                <img src="attached_assets/03/5/1.png" alt="離逝者第五篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="departed5-page-2">
                                <img src="attached_assets/03/5/2.png" alt="離逝者第五篇 - 第二頁" class="departed-image">
                            </div>
                            <div class="book-page" id="departed5-page-3">
                                <img src="attached_assets/03/5/3.png" alt="離逝者第五篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="departed5-page-3">
                                <img src="attached_assets/03/5/4.png" alt="離逝者第五篇 - 第三頁" class="departed-image">
                            </div>
							
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'education': {
                title: '教育篇',
                content: `<div class="article-content">
                    <h1>教育篇</h1>
                    <div class="departed-index">
                        <div class="departed-article-list">
                            <div class="departed-item" data-article="education-1">
                                <span class="departed-text">重新向生命價值定位</span>
                                <span class="departed-number">01</span>
                            </div>
                            <div class="departed-item" data-article="education-2">
                                <span class="departed-text">小天使的栽培和教育</span>
                                <span class="departed-number">02</span>
                            </div>

                        </div>
                    </div>
                </div>`
            },
            'life-support': {
                title: '生活的輔助',
                content: `<div class="article-content">
                    <h1>生活的輔助</h1>
                    <div class="departed-index">
                        <div class="departed-article-list">
                            <div class="departed-item" data-article="life-support-1">
                                <span class="departed-text">第一篇</span>
                                <span class="departed-number">01</span>
                            </div>
                            <div class="departed-item" data-article="life-support-2">
                                <span class="departed-text">第二篇</span>
                                <span class="departed-number">02</span>
                            </div>
                            <div class="departed-item" data-article="life-support-3">
                                <span class="departed-text">第三篇</span>
                                <span class="departed-number">03</span>
                            </div>
                            <div class="departed-item" data-article="life-support-4">
                                <span class="departed-text">第四篇</span>
                                <span class="departed-number">04</span>
                            </div>
                            <div class="departed-item" data-article="life-support-5">
                                <span class="departed-text">第五篇</span>
                                <span class="departed-number">05</span>
                            </div>
                        </div>
                    </div>
                </div>`
            },
'education-1': {
                title: '第一篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('education')">← 返回目錄</div>
                        <h1>第一篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="education1-page-1">
                                <img src="attached_assets/04/1/1.png" alt="教育篇第一篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="education1-page-2">
                                <img src="attached_assets/04/1/2.png" alt="教育篇第一篇 - 第二頁" class="departed-image">
                            </div>
                            <div class="book-page" id="education1-page-3">
                                <img src="attached_assets/04/1/3.png" alt="教育篇第一篇 - 第三頁" class="departed-image">
                            </div>
							 <div class="book-page" id="education1-page-3">
                                <img src="attached_assets/04/1/4.png" alt="教育篇第一篇 - 第三頁" class="departed-image">
                            </div>
							 <div class="book-page" id="education1-page-3">
                                <img src="attached_assets/04/1/5.png" alt="教育篇第一篇 - 第三頁" class="departed-image">
                            </div>
							 <div class="book-page" id="education1-page-3">
                                <img src="attached_assets/04/1/6.png" alt="教育篇第一篇 - 第三頁" class="departed-image">
                            </div>
							 <div class="book-page" id="education1-page-3">
                                <img src="attached_assets/04/1/7.png" alt="教育篇第一篇 - 第三頁" class="departed-image">
                            </div>
							 <div class="book-page" id="education1-page-3">
                                <img src="attached_assets/04/1/8.png" alt="教育篇第一篇 - 第三頁" class="departed-image">
                            </div>
							 <div class="book-page" id="education1-page-3">
                                <img src="attached_assets/04/1/9.png" alt="教育篇第一篇 - 第三頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'education-2': {
                title: '第二篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('education')">← 返回目錄</div>
                        <h1>第二篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="education2-page-1">
                                <img src="attached_assets/04/2/1.png" alt="教育篇第二篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="education2-page-2">
                                <img src="attached_assets/04/2/2.png" alt="教育篇第二篇 - 第二頁" class="departed-image">
                            </div>
                            <div class="book-page" id="education2-page-3">
                                <img src="attached_assets/04/2/3.png" alt="教育篇第二篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="education2-page-3">
                                <img src="attached_assets/04/2/4.png" alt="教育篇第二篇 - 第三頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'education-3': {
                title: '第三篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('education')">← 返回目錄</div>
                        <h1>第三篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="education3-page-1">
                                <img src="attached_assets/WhatsApp Image 2025-08-09 at 5.36.40 AM (2)_1755153879074.jpeg" alt="教育篇第三篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="education3-page-2">
                                <img src="attached_assets/WhatsApp Image 2025-08-09 at 5.36.40 AM (3)_1755153879074.jpeg" alt="教育篇第三篇 - 第二頁" class="departed-image">
                            </div>
                            <div class="book-page" id="education3-page-3">
                                <img src="attached_assets/27036a11-dee6-4992-8825-7512bb977e3d_1755191100061.jpeg" alt="教育篇第三篇 - 第三頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'education-4': {
                title: '第四篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('education')">← 返回目錄</div>
                        <h1>第四篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="education4-page-1">
                                <img src="attached_assets/WhatsApp Image 2025-08-09 at 5.36.40 AM (2)_1755153879074.jpeg" alt="教育篇第四篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="education4-page-2">
                                <img src="attached_assets/WhatsApp Image 2025-08-09 at 5.36.40 AM (3)_1755153879074.jpeg" alt="教育篇第四篇 - 第二頁" class="departed-image">
                            </div>
                            <div class="book-page" id="education4-page-3">
                                <img src="attached_assets/27036a11-dee6-4992-8825-7512bb977e3d_1755191100061.jpeg" alt="教育篇第四篇 - 第三頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'education-5': {
                title: '第五篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('education')">← 返回目錄</div>
                        <h1>第五篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="education5-page-1">
                                <img src="attached_assets/WhatsApp Image 2025-08-09 at 5.36.40 AM (2)_1755153879074.jpeg" alt="教育篇第五篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="education5-page-2">
                                <img src="attached_assets/WhatsApp Image 2025-08-09 at 5.36.40 AM (3)_1755153879074.jpeg" alt="教育篇第五篇 - 第二頁" class="departed-image">
                            </div>
                            <div class="book-page" id="education5-page-3">
                                <img src="attached_assets/27036a11-dee6-4992-8825-7512bb977e3d_1755191100061.jpeg" alt="教育篇第五篇 - 第三頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'life-support-1': {
                title: '第一篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('life-support')">← 返回目錄</div>
                        <h1>第一篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="life-support1-page-1">
                                <img src="attached_assets/05/1/1.png" alt="生活的輔助第一篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="life-support1-page-2">
                                <img src="attached_assets/05/1/2.png" alt="生活的輔助第一篇 - 第二頁" class="departed-image">
                            </div>
                            <div class="book-page" id="life-support1-page-3">
                                <img src="attached_assets/05/1/3.png" alt="生活的輔助第一篇 - 第三頁" class="departed-image">
                            </div>
							 <div class="book-page" id="life-support1-page-3">
                                <img src="attached_assets/05/1/4.png" alt="生活的輔助第一篇 - 第三頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'life-support-2': {
                title: '第二篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('life-support')">← 返回目錄</div>
                        <h1>第二篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="life-support2-page-1">
                                <img src="attached_assets/05/2/1.png" alt="生活的輔助第二篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="life-support2-page-2">
                                <img src="attached_assets/05/2/2.png" alt="生活的輔助第二篇 - 第二頁" class="departed-image">
                            </div>
                            <div class="book-page" id="life-support2-page-3">
                                <img src="attached_assets/05/2/3.png" alt="生活的輔助第二篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="life-support2-page-3">
                                <img src="attached_assets/05/2/4.png" alt="生活的輔助第二篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="life-support2-page-3">
                                <img src="attached_assets/05/2/5.png" alt="生活的輔助第二篇 - 第三頁" class="departed-image">
                            </div>
							<div class="book-page" id="life-support2-page-3">
                                <img src="attached_assets/05/2/6.png" alt="生活的輔助第二篇 - 第三頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'life-support-3': {
                title: '第三篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('life-support')">← 返回目錄</div>
                        <h1>第三篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="life-support3-page-1">
                                <img src="attached_assets/WhatsApp Image 2025-08-09 at 5.36.40 AM (2)_1755153879074.jpeg" alt="生活的輔助第三篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="life-support3-page-2">
                                <img src="attached_assets/WhatsApp Image 2025-08-09 at 5.36.40 AM (3)_1755153879074.jpeg" alt="生活的輔助第三篇 - 第二頁" class="departed-image">
                            </div>
                            <div class="book-page" id="life-support3-page-3">
                                <img src="attached_assets/27036a11-dee6-4992-8825-7512bb977e3d_1755191100061.jpeg" alt="生活的輔助第三篇 - 第三頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'life-support-4': {
                title: '第四篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('life-support')">← 返回目錄</div>
                        <h1>第四篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="life-support4-page-1">
                                <img src="attached_assets/WhatsApp Image 2025-08-09 at 5.36.40 AM (2)_1755153879074.jpeg" alt="生活的輔助第四篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="life-support4-page-2">
                                <img src="attached_assets/WhatsApp Image 2025-08-09 at 5.36.40 AM (3)_1755153879074.jpeg" alt="生活的輔助第四篇 - 第二頁" class="departed-image">
                            </div>
                            <div class="book-page" id="life-support4-page-3">
                                <img src="attached_assets/27036a11-dee6-4992-8825-7512bb977e3d_1755191100061.jpeg" alt="生活的輔助第四篇 - 第三頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'life-support-5': {
                title: '第五篇',
                content: `<div class="article-content departed-section">
                    <div class="title-header">
                        <div class="back-button" onclick="app.handleSectionChange('life-support')">← 返回目錄</div>
                        <h1>第五篇</h1>
                    </div>
                    <div class="departed-gallery">
                        <div class="book-container">
                            <div class="book-page active" id="life-support5-page-1">
                                <img src="attached_assets/WhatsApp Image 2025-08-09 at 5.36.40 AM (2)_1755153879074.jpeg" alt="生活的輔助第五篇 - 第一頁" class="departed-image">
                            </div>
                            <div class="book-page" id="life-support5-page-2">
                                <img src="attached_assets/WhatsApp Image 2025-08-09 at 5.36.40 AM (3)_1755153879074.jpeg" alt="生活的輔助第五篇 - 第二頁" class="departed-image">
                            </div>
                            <div class="book-page" id="life-support5-page-3">
                                <img src="attached_assets/27036a11-dee6-4992-8825-7512bb977e3d_1755191100061.jpeg" alt="生活的輔助第五篇 - 第三頁" class="departed-image">
                            </div>
                        </div>
                        <div class="swipe-instruction">
                            <p>向左滑動翻頁</p>
                        </div>
                        <div class="page-indicator">
                            <!-- 紅點會自動根據圖片數量生成 -->
                        </div>
                    </div>
                </div>`
            },
            'conclusion': {
                title: '結語',
                content: `<div class="article-content">
                    <h1>結語</h1>
                    <div class="article-date">2025 年 8 月 14 日</div>
                    <div class="article-author">蔡簡古 編輯部</div>
                    <div class="article-text">每一期的結束，都是新開始的序曲。</div>
                    <div class="article-text">感謝您陪伴我們走過這段文字旅程，希望這些文字能為您帶來一些溫暖和思考。</div>
                    <div class="article-text">繼續閱讀，繼續感受，繼續在文字的世界中尋找屬於自己的那份寧靜。</div>
                    <div class="continue-reading">期待與您再次相遇...</div>
                </div>`
            }
        };

        const content = sectionContent[section] || sectionContent['catalog'];
        
        if (content.isMainPage) {
            // 回到主頁
            contentContainer.innerHTML = `
                <div class="magazine-card">
                    <div class="logo-container">
                        <img src="attached_assets/choyningkat_logo_1755160163079.jpg" alt="蔡簡古" class="magazine-logo">
                    </div>
                    
                    <div class="table-of-contents">
                        <div class="toc-item" data-section="about">
                            <span class="toc-text">關於</span>
                            <span class="toc-number">01</span>
                        </div>
                        <div class="toc-item" data-section="departed">
                            <span class="toc-text">離逝者</span>
                            <span class="toc-number">02</span>
                        </div>
                        <div class="toc-item" data-section="education">
                            <span class="toc-text">教育篇</span>
                            <span class="toc-number">03</span>
                        </div>
                        <div class="toc-item" data-section="life-support">
                            <span class="toc-text">生活的輔助</span>
                            <span class="toc-number">04</span>
                        </div>
                        <div class="toc-item" data-section="conclusion">
                            <span class="toc-text">結語</span>
                            <span class="toc-number">05</span>
                        </div>
                    </div>
                </div>
            `;
            // 重新綁定目錄事件
            this.setupTOCInteractions();
        } else {
            // 顯示文章內容
            contentContainer.innerHTML = content.content;
            
            // 如果是有書本翻頁效果的頁面，設置揭書動畫
            if (section.startsWith('departed-') || section.startsWith('education-') || section.startsWith('life-support-') || section === 'about') {
                this.setupBookFlipAnimation();
            }
            
            // 為目錄設置點擊事件
            if (section === 'departed') {
                this.setupDepartedIndexInteractions();
            } else if (section === 'education') {
                this.setupEducationIndexInteractions();
            } else if (section === 'life-support') {
                this.setupLifeSupportIndexInteractions();
            }
        }
    }

    addCardClickEvents() {
        const cards = document.querySelectorAll('.article-card');
        cards.forEach(card => {
            card.addEventListener('click', (e) => {
                const index = parseInt(card.dataset.index);
                this.handleArticleClick(index);
            });
        });
    }

    handleArticleClick(index) {
        const article = this.articles[index];
        if (article) {
            // 這裡可以實現文章詳情頁面或模態框
            alert(`點擊了文章: ${article.title}\n\n${article.description}`);
        }
    }

    addAnimations() {
        // 為元素添加淡入動畫
        const animatedElements = document.querySelectorAll('.featured-article, .article-card');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                }
            });
        }, {
            threshold: 0.1
        });

        animatedElements.forEach(el => {
            observer.observe(el);
        });
    }

    getImageUrl(imagePath) {
        if (!imagePath) {
            return 'https://via.placeholder.com/600x300/f5f5f5/666666?text=預設圖片';
        }
        
        // 如果是相對路徑，添加 images/ 前綴
        if (!imagePath.startsWith('http') && !imagePath.startsWith('/')) {
            return `images/${imagePath}`;
        }
        
        return imagePath;
    }

    truncateText(text, maxLength) {
        if (!text) return '';
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength) + '...';
    }

    formatDate(dateString) {
        if (!dateString) return '最近';
        
        try {
            const date = new Date(dateString);
            const now = new Date();
            const diffTime = Math.abs(now - date);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            
            if (diffDays === 1) return '昨天';
            if (diffDays <= 7) return `${diffDays} 天前`;
            if (diffDays <= 30) return `${Math.ceil(diffDays / 7)} 週前`;
            
            return date.toLocaleDateString('zh-TW', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        } catch (error) {
            return dateString;
        }
    }

    showError(message) {
        const featuredContainer = document.getElementById('featured-article');
        const gridContainer = document.getElementById('articles-grid');
        const menuContainer = document.getElementById('right-menu');
        
        const errorHTML = `<div class="error">${message}</div>`;
        featuredContainer.innerHTML = errorHTML;
        gridContainer.innerHTML = errorHTML;
        menuContainer.innerHTML = errorHTML;
    }

    renderSidebarIndex() {
        const menuContainer = document.getElementById('right-menu');
        const categories = this.getCategoriesWithCount();
        
        // 只取每個分類的第一個字
        const verticalTabsHTML = categories.map((cat, index) => `
            <div class="vertical-tab" data-category="${cat.name}">
                <span class="tab-number">${String(index + 2).padStart(2, '0')}</span>
                <span class="tab-text">${cat.name.charAt(0)}</span>
            </div>
        `).join('');

        menuContainer.innerHTML = `
            <div class="index-content">
                <div class="vertical-tabs">
                    <div class="vertical-tab active" data-category="all">
                        <span class="tab-number">01</span>
                        <span class="tab-text">全</span>
                    </div>
                    ${verticalTabsHTML}
                </div>
            </div>
        `;

        this.addVerticalTabClickEvents();
    }

    getCategoriesWithCount() {
        const categoryCount = {};
        this.articles.forEach(article => {
            const category = article.category || '其他';
            categoryCount[category] = (categoryCount[category] || 0) + 1;
        });

        return Object.entries(categoryCount)
            .map(([name, count]) => ({ name, count }))
            .sort((a, b) => b.count - a.count);
    }

    addVerticalTabClickEvents() {
        const verticalTabs = document.querySelectorAll('.vertical-tab');
        
        verticalTabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                e.preventDefault();
                const category = tab.dataset.category;
                this.filterByCategory(category);
                
                // 更新活躍狀態
                verticalTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
            });
        });
    }

    filterByCategory(category) {
        if (category === 'all') {
            this.renderArticleGrid();
            this.renderFeaturedArticle();
            return;
        }

        // 篩選文章
        const filteredArticles = this.articles.filter(article => 
            article.category === category
        );

        if (filteredArticles.length === 0) {
            const gridContainer = document.getElementById('articles-grid');
            gridContainer.innerHTML = `
                <div class="empty-state">
                    <h3>此類別暫無文章</h3>
                    <p>更多 ${category} 相關內容即將推出</p>
                </div>
            `;
            return;
        }

        // 顯示第一篇作為特色文章，其餘作為網格
        this.renderFilteredFeaturedArticle(filteredArticles[0]);
        this.renderFilteredArticleGrid(filteredArticles.slice(1));
    }

    renderFilteredFeaturedArticle(article) {
        const featuredContainer = document.getElementById('featured-article');
        featuredContainer.innerHTML = `
            <img src="${this.getImageUrl(article.image)}" 
                 alt="${article.title}"
                 onerror="this.src='https://via.placeholder.com/800x400/e91e63/ffffff?text=圖片載入失敗'">
            <div class="featured-content">
                <div class="category-tag">${article.category || '特輯'}</div>
                <h2>${article.title}</h2>
                <p>${article.description}</p>
                <div class="featured-meta">
                    <span>${article.author || '編輯部'}</span>
                    <span>${this.formatDate(article.date)}</span>
                    <span>${article.readTime || '5'} 分鐘閱讀</span>
                </div>
            </div>
        `;
    }

    renderFilteredArticleGrid(articles) {
        const gridContainer = document.getElementById('articles-grid');
        
        if (articles.length === 0) {
            gridContainer.innerHTML = '';
            return;
        }

        const articlesHTML = articles.map((article, index) => `
            <article class="article-card" data-index="${index}">
                <img src="${this.getImageUrl(article.image)}" 
                     alt="${article.title}"
                     onerror="this.src='https://via.placeholder.com/400x200/f5f5f5/666666?text=圖片載入失敗'">
                <div class="article-card-content">
                    <h3>${article.title}</h3>
                    <p>${this.truncateText(article.description, 80)}</p>
                    <div class="article-card-meta">
                        <span class="category-tag">${article.category || '生活'}</span>
                        <span>${this.formatDate(article.date)}</span>
                    </div>
                </div>
            </article>
        `).join('');

        gridContainer.innerHTML = articlesHTML;
    }

    showEmptyState() {
        const featuredContainer = document.getElementById('featured-article');
        const gridContainer = document.getElementById('articles-grid');
        const menuContainer = document.getElementById('right-menu');
        
        featuredContainer.innerHTML = `
            <div class="empty-state">
                <h3>暫無文章</h3>
                <p>精彩內容即將推出，敬請期待</p>
            </div>
        `;
        gridContainer.innerHTML = '';
        menuContainer.innerHTML = `
            <div class="index-content">
                <div class="empty-state">
                    <p>暫無分類</p>
                </div>
            </div>
        `;
    }

    setupBookFlipAnimation() {
        // 使用 setTimeout 確保 DOM 已完全載入
        setTimeout(() => {
            const bookContainer = document.querySelector('.book-container');
            const pages = document.querySelectorAll('.book-page');
            
            if (!bookContainer || pages.length === 0) {
                console.log('Book container or pages not found, retrying...');
                return;
            }
            
            let currentPageIndex = 0;
            let startX = 0;
            let startY = 0;
            let isDragging = false;
            let isAnimating = false;
            let dragThreshold = 60; // 減少觸發距離
            
            // 自動生成頁面指示器
            const createPageIndicators = () => {
                const pageIndicator = document.querySelector('.page-indicator');
                if (pageIndicator && pages.length > 0) {
                    pageIndicator.innerHTML = ''; // 清空現有內容
                    
                    // 根據頁面數量創建紅點
                    for (let i = 0; i < pages.length; i++) {
                        const dot = document.createElement('div');
                        dot.className = 'indicator-dot';
                        dot.setAttribute('data-page', i);
                        
                        // 第一個點設為活躍狀態
                        if (i === 0) {
                            dot.classList.add('active');
                        }
                        
                        pageIndicator.appendChild(dot);
                    }
                }
            };
            
            // 創建指示器
            createPageIndicators();
            
            // 初始化頁面狀態
            const initializePages = () => {
                pages.forEach((page, index) => {
                    if (page) {
                        page.classList.remove('flipping-away', 'on-top');
                        page.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
                        
                        if (index === currentPageIndex) {
                            // 當前顯示的頁面
                            page.style.zIndex = '2';
                            page.style.transform = 'rotateY(0deg)';
                            page.classList.add('active');
                        } else if (index < currentPageIndex) {
                            // 已經翻過去的頁面（隱藏在左邊）
                            page.style.zIndex = '1';
                            page.style.transform = 'rotateY(-180deg)';
                            page.classList.remove('active');
                        } else {
                            // 還沒翻到的頁面（在底下等待）
                            page.style.zIndex = '1';
                            page.style.transform = 'rotateY(0deg)';
                            page.classList.remove('active');
                        }
                    }
                });
            };

            // 添加書本翻頁聲效（模擬）
            const playFlipSound = () => {
                // 可以在這裡添加音效
                bookContainer.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    bookContainer.style.transform = 'scale(1)';
                }, 100);
            };

            initializePages();

            // 桌面滑鼠事件
            let mouseDownHandler = (e) => {
                if (isAnimating) return;
                startX = e.clientX;
                startY = e.clientY;
                isDragging = true;
                bookContainer.style.cursor = 'grabbing';
                bookContainer.style.transition = 'transform 0.1s ease';
            };

            let mouseMoveHandler = (e) => {
                if (!isDragging || isAnimating) return;
                
                const deltaX = e.clientX - startX;
                const deltaY = Math.abs(e.clientY - startY);
                
                // 如果垂直移動太多，取消拖動
                if (deltaY > 50) {
                    isDragging = false;
                    bookContainer.style.cursor = 'grab';
                    return;
                }
                
                // 視覺回饋：輕微傾斜
                const tiltAngle = Math.max(-3, Math.min(3, deltaX * 0.05));
                bookContainer.style.transform = `rotateZ(${tiltAngle}deg) scale(0.99)`;
                
                if (Math.abs(deltaX) > dragThreshold) {
                    if (deltaX < 0 && currentPageIndex < pages.length - 1) {
                        flipToNext();
                        isDragging = false;
                    } else if (deltaX > 0 && currentPageIndex > 0) {
                        flipToPrev();
                        isDragging = false;
                    }
                }
            };

            let mouseUpHandler = () => {
                if (isDragging) {
                    isDragging = false;
                    bookContainer.style.cursor = 'grab';
                    bookContainer.style.transform = 'rotateZ(0deg) scale(1)';
                    bookContainer.style.transition = 'transform 0.3s ease';
                }
            };

            bookContainer.addEventListener('mousedown', mouseDownHandler);
            document.addEventListener('mousemove', mouseMoveHandler);
            document.addEventListener('mouseup', mouseUpHandler);

            // 移動設備觸摸事件
            let touchStartX = 0;
            let touchStartY = 0;
            let touchStartTime = 0;

            let touchStartHandler = (e) => {
                if (isAnimating) return;
                const touch = e.touches[0];
                touchStartX = touch.clientX;
                touchStartY = touch.clientY;
                touchStartTime = Date.now();
                
                bookContainer.style.transition = 'transform 0.1s ease';
                // 不阻止默認行為，讓圖片點擊可以正常工作
            };

            let touchMoveHandler = (e) => {
                if (isAnimating) return;
                const touch = e.touches[0];
                const deltaX = touch.clientX - touchStartX;
                const deltaY = Math.abs(touch.clientY - touchStartY);
                
                // 如果垂直移動太多，不處理水平滑動
                if (deltaY > 50) return;
                
                // 視覺回饋
                const tiltAngle = Math.max(-3, Math.min(3, deltaX * 0.05));
                bookContainer.style.transform = `rotateZ(${tiltAngle}deg) scale(0.99)`;
                
                e.preventDefault();
            };

            let touchEndHandler = (e) => {
                if (isAnimating) return;
                
                const touch = e.changedTouches[0];
                const deltaX = touch.clientX - touchStartX;
                const deltaY = Math.abs(touch.clientY - touchStartY);
                const deltaTime = Date.now() - touchStartTime;
                
                bookContainer.style.transform = 'rotateZ(0deg) scale(1)';
                bookContainer.style.transition = 'transform 0.3s ease';
                
                // 如果是小幅度移動且時間短，可能是點擊行為，不處理翻頁
                const isLikelyTap = Math.abs(deltaX) < 10 && deltaY < 10 && deltaTime < 300;
                
                if (!isLikelyTap) {
                    // 檢查是否是有效的水平滑動
                    if (deltaY < 50 && Math.abs(deltaX) > dragThreshold) {
                        // 快速滑動檢測
                        const velocity = Math.abs(deltaX) / deltaTime;
                        const effectiveThreshold = velocity > 0.5 ? dragThreshold * 0.7 : dragThreshold;
                        
                        if (Math.abs(deltaX) > effectiveThreshold) {
                            if (deltaX < 0 && currentPageIndex < pages.length - 1) {
                                flipToNext();
                            } else if (deltaX > 0 && currentPageIndex > 0) {
                                flipToPrev();
                            }
                        }
                    }
                    e.preventDefault();
                }
            };

            bookContainer.addEventListener('touchstart', touchStartHandler, { passive: false });
            bookContainer.addEventListener('touchmove', touchMoveHandler, { passive: false });
            bookContainer.addEventListener('touchend', touchEndHandler, { passive: false });

            bookContainer.style.cursor = 'grab';

            // 向前翻頁 (從右到左滑動，當前頁翻過去露出下一頁)
            const flipToNext = () => {
                if (isAnimating || currentPageIndex >= pages.length - 1) return;
                
                isAnimating = true;
                playFlipSound();
                
                const currentPage = pages[currentPageIndex];
                const nextPage = pages[currentPageIndex + 1];
                
                if (!currentPage || !nextPage) {
                    isAnimating = false;
                    return;
                }
                
                // 下一頁在底下保持可見狀態
                nextPage.style.zIndex = '1';
                nextPage.style.transform = 'rotateY(0deg)';
                nextPage.classList.remove('flipping-away');
                nextPage.classList.add('active');
                
                // 當前頁面在上層，準備翻轉
                currentPage.style.zIndex = '3';
                currentPage.classList.add('flipping-away');
                currentPage.classList.remove('active');
                
                // 執行翻頁動畫：當前頁面向左翻轉180度
                setTimeout(() => {
                    currentPage.style.transform = 'rotateY(-180deg)';
                }, 50);
                
                setTimeout(() => {
                    currentPageIndex++;
                    // 清理狀態，讓下一頁成為正常的當前頁
                    nextPage.style.zIndex = '2';
                    currentPage.style.zIndex = '1';
                    currentPage.classList.remove('flipping-away');
                    isAnimating = false;
                    updateSwipeInstruction();
                }, 850);
            };

            // 向後翻頁 (從左到右滑動，前一頁翻回來覆蓋當前頁)
            const flipToPrev = () => {
                if (isAnimating || currentPageIndex <= 0) return;
                
                isAnimating = true;
                playFlipSound();
                
                const currentPage = pages[currentPageIndex];
                const prevPage = pages[currentPageIndex - 1];
                
                if (!currentPage || !prevPage) {
                    isAnimating = false;
                    return;
                }
                
                // 當前頁面移到底層，保持可見
                currentPage.style.zIndex = '1';
                currentPage.style.transform = 'rotateY(0deg)';
                currentPage.classList.remove('active');
                
                // 前一頁從已翻轉狀態準備翻回來
                prevPage.style.zIndex = '3';
                prevPage.style.transform = 'rotateY(-180deg)';
                prevPage.classList.add('flipping-away');
                
                // 執行翻頁動畫：前一頁從左邊翻轉回來
                setTimeout(() => {
                    prevPage.style.transform = 'rotateY(0deg)';
                    prevPage.classList.add('active');
                }, 50);
                
                setTimeout(() => {
                    currentPageIndex--;
                    // 清理狀態，讓前一頁成為正常的當前頁
                    prevPage.style.zIndex = '2';
                    prevPage.classList.remove('flipping-away');
                    currentPage.style.zIndex = '1';
                    isAnimating = false;
                    updateSwipeInstruction();
                }, 850);
            };
            
            // 更新滑動指示文字和頁面指示器
            const updateSwipeInstruction = () => {
                const instruction = document.querySelector('.swipe-instruction p');
                if (instruction) {
                    if (currentPageIndex === 0) {
                        instruction.textContent = '向左滑動翻頁';
                    } else if (currentPageIndex === pages.length - 1) {
                        instruction.textContent = '向右滑動返回';
                    } else {
                        instruction.textContent = '左右滑動翻頁';
                    }
                }
                
                // 更新頁面指示器
                const indicators = document.querySelectorAll('.indicator-dot');
                indicators.forEach((indicator, index) => {
                    if (index === currentPageIndex) {
                        indicator.classList.add('active');
                    } else {
                        indicator.classList.remove('active');
                    }
                });
            };
            
            // 初始化指示文字
            updateSwipeInstruction();
            
            // 頁面指示器點擊事件
            const setupIndicatorEvents = () => {
                const indicators = document.querySelectorAll('.indicator-dot');
                indicators.forEach((indicator, index) => {
                    indicator.addEventListener('click', () => {
                        if (isAnimating || index === currentPageIndex) return;
                        
                        // 直接跳到指定頁面
                        jumpToPage(index);
                    });
                });
            };
            
            // 直接跳到指定頁面的函數
            const jumpToPage = (targetIndex) => {
                if (targetIndex < 0 || targetIndex >= pages.length || targetIndex === currentPageIndex) return;
                
                isAnimating = true;
                
                // 隱藏當前頁面
                if (pages[currentPageIndex]) {
                    pages[currentPageIndex].classList.remove('active');
                    pages[currentPageIndex].style.zIndex = '1';
                    if (targetIndex > currentPageIndex) {
                        pages[currentPageIndex].style.transform = 'rotateY(-180deg)';
                    } else {
                        pages[currentPageIndex].style.transform = 'rotateY(0deg)';
                    }
                }
                
                // 更新索引
                currentPageIndex = targetIndex;
                
                // 顯示目標頁面
                if (pages[currentPageIndex]) {
                    pages[currentPageIndex].style.zIndex = '2';
                    pages[currentPageIndex].style.transform = 'rotateY(0deg)';
                    pages[currentPageIndex].classList.add('active');
                }
                
                // 更新其他頁面狀態
                pages.forEach((page, index) => {
                    if (page && index !== currentPageIndex) {
                        page.classList.remove('active');
                        page.style.zIndex = '1';
                        if (index < currentPageIndex) {
                            page.style.transform = 'rotateY(-180deg)';
                        } else {
                            page.style.transform = 'rotateY(0deg)';
                        }
                    }
                });
                
                // 更新指示器和指示文字
                updateSwipeInstruction();
                
                setTimeout(() => {
                    isAnimating = false;
                }, 800);
            };
            
            setupIndicatorEvents();
            
            // 圖片點擊放大功能
            const setupImageZoom = () => {
                const images = document.querySelectorAll('.departed-image');
                const modal = document.getElementById('imageModal');
                const modalImage = modal.querySelector('.modal-image');
                const modalTitle = modal.querySelector('.modal-title');
                const closeBtn = modal.querySelector('.modal-close');
                
                images.forEach(image => {
                    image.addEventListener('click', (e) => {
                        e.stopPropagation(); // 防止觸發翻頁
                        
                        modalImage.src = image.src;
                        modalImage.alt = image.alt;
                        modalTitle.textContent = image.alt;
                        
                        modal.classList.add('active');
                        document.body.style.overflow = 'hidden'; // 防止背景滾動
                    });
                });
                
                // 關閉模態窗口
                const closeModal = () => {
                    modal.classList.remove('active');
                    document.body.style.overflow = '';
                    setTimeout(() => {
                        modalImage.src = '';
                    }, 300);
                };
                
                closeBtn.addEventListener('click', closeModal);
                
                // 點擊背景關閉
                modal.addEventListener('click', (e) => {
                    if (e.target === modal) {
                        closeModal();
                    }
                });
                
                // ESC鍵關閉
                document.addEventListener('keydown', (e) => {
                    if (e.key === 'Escape' && modal.classList.contains('active')) {
                        closeModal();
                    }
                });
            };
            
            setupImageZoom();
            
            // 鍵盤支持（可選）
            document.addEventListener('keydown', (e) => {
                if (bookContainer.offsetParent === null) return; // 頁面不可見時不響應
                
                if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    flipToPrev();
                } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                    e.preventDefault();
                    flipToNext();
                }
            });
            
        }, 100);
    }
}

// 當頁面載入完成後啟動應用
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new MagazineApp();
});

// 添加平滑滾動效果
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
