let currentTestFilter = 'all';

        /* -------------------- 2. SPA NAVIGATION -------------------- */
        function navigate(viewId) {
            // Hide all views
            document.querySelectorAll('.spa-view').forEach(el => el.classList.add('hidden'));
            // Show target view
            const target = document.getElementById(`view-${viewId}`);
            if (target) {
                target.classList.remove('hidden');
            }

            // Update active nav button styles (Desktop)
            document.querySelectorAll('.nav-btn').forEach(btn => {
                if (btn.dataset.nav === viewId) {
                    btn.className = 'nav-btn px-4 py-1.5 rounded-full text-sm font-semibold transition-all bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm';
                } else {
                    btn.className = 'nav-btn px-4 py-1.5 rounded-full text-sm font-medium transition-all text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white';
                }
            });

            // Update active nav button styles (Mobile)
            document.querySelectorAll('.mobile-nav-btn').forEach(btn => {
                if (btn.dataset.nav === viewId) {
                    btn.className = 'mobile-nav-btn block w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300';
                } else {
                    btn.className = 'mobile-nav-btn block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800';
                }
            });

            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        function toggleMobileMenu() {
            document.getElementById('mobile-menu').classList.toggle('hidden');
        }

        /* -------------------- 3. DARK / LIGHT THEME -------------------- */
        function toggleTheme() {
            document.documentElement.classList.toggle('dark');
        }

        /* -------------------- 4. TOAST NOTIFICATION -------------------- */
        function showToast(msg) {
            const toast = document.getElementById('toast');
            document.getElementById('toast-message').textContent = msg;
            toast.classList.remove('hidden');
            setTimeout(() => {
                toast.classList.remove('translate-y-4', 'opacity-0');
            }, 10);
            setTimeout(() => {
                toast.classList.add('translate-y-4', 'opacity-0');
                setTimeout(() => toast.classList.add('hidden'), 300);
            }, 3000);
        }

        /* -------------------- 5. BLOG (.md) RENDERER & UPLOAD -------------------- */
        function renderBlogGrid() {
            const grid = document.getElementById('blog-grid');
            grid.innerHTML = blogPosts.map(post => `
                <article onclick="openBlogModal('${post.id}')" class="cursor-pointer group bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-teal-300 dark:hover:border-teal-700 transition-all flex flex-col">
                    <div class="flex items-center justify-between gap-2 mb-4">
                        <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${post.category === 'Chemistry' ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300' : 'bg-teal-100 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300'}">${post.category}</span>
                        <span class="text-xs text-slate-400">${post.date}</span>
                    </div>
                    <h3 class="font-display font-bold text-lg text-slate-900 dark:text-white group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors leading-snug">
                        ${post.title}
                    </h3>
                    <p class="mt-2.5 text-sm text-slate-600 dark:text-slate-400 line-clamp-3 flex-grow">
                        ${post.excerpt}
                    </p>
                    <div class="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-teal-600 dark:text-teal-400">
                        <span>Read Article</span>
                        <span class="group-hover:translate-x-1 transition-transform">&rarr;</span>
                    </div>
                </article>
            `).join('');
        }

        function handleMarkdownUpload(event) {
            const file = event.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(e) {
                const mdContent = e.target.result;
                // Extract first heading as title if present, else use filename
                const titleMatch = mdContent.match(/^#\s+(.+)/m);
                const title = titleMatch ? titleMatch[1].trim() : file.name.replace(/\.(md|markdown|txt)$/i, '');
                const plainExcerpt = mdContent.replace(/[#>*_`]/g, '').slice(0, 130).trim() + '...';

                const newPost = {
                    id: 'custom-' + Date.now(),
                    title: title,
                    category: 'Uploaded .md',
                    date: 'Just now',
                    excerpt: plainExcerpt,
                    markdown: mdContent
                };

                blogPosts.unshift(newPost);
                renderBlogGrid();
                openBlogModal(newPost.id);
                showToast(`Loaded "${file.name}" successfully!`);
            };
            reader.readAsText(file);
            event.target.value = '';
        }

        function openBlogModal(postId) {
            const post = blogPosts.find(p => p.id === postId);
            if (!post) return;

            document.getElementById('modal-blog-badge').textContent = post.category;
            document.getElementById('modal-blog-date').textContent = post.date;
            document.getElementById('modal-blog-content').innerHTML = marked.parse(post.markdown);

            const modal = document.getElementById('blog-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeBlogModal() {
            const modal = document.getElementById('blog-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        /* -------------------- 6. MOCK TESTS (.html) RUNNER & UPLOAD -------------------- */
        function filterTests(category) {
            currentTestFilter = category;
            document.querySelectorAll('.test-filter-btn').forEach(btn => {
                if (btn.dataset.filter === category) {
                    btn.className = 'test-filter-btn px-5 py-2 rounded-full text-sm font-semibold transition-all bg-slate-900 text-white dark:bg-white dark:text-slate-900';
                } else {
                    btn.className = 'test-filter-btn px-5 py-2 rounded-full text-sm font-semibold transition-all bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-teal-400';
                }
            });
            renderTestsGrid();
        }

        function renderTestsGrid() {
            const grid = document.getElementById('tests-grid');
            const filtered = currentTestFilter === 'all' 
                ? mockTests 
                : mockTests.filter(t => t.subject === currentTestFilter);

            grid.innerHTML = filtered.map(test => {
                const isBio = test.subject === 'biology';
                return `
                <div class="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all flex flex-col">
                    <div class="flex items-center justify-between gap-2 mb-4">
                        <span class="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${isBio ? 'bg-teal-100 text-teal-800 dark:bg-teal-950/70 dark:text-teal-300' : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950/70 dark:text-indigo-300'}">
                            ${isBio ? '🧬 Biology' : '⚗️ Chemistry'}
                        </span>
                        <span class="text-xs text-slate-400 font-medium">${test.questionsCount} • ${test.duration}</span>
                    </div>
                    <h3 class="font-display font-bold text-lg text-slate-900 dark:text-white leading-snug mb-6 flex-grow">
                        ${test.title}
                    </h3>
                    <button onclick="openTestModal('${test.id}')" class="w-full py-2.5 rounded-xl ${isBio ? 'bg-teal-600 hover:bg-teal-500' : 'bg-indigo-600 hover:bg-indigo-500'} text-white font-semibold text-sm transition-colors shadow-sm">
                        Start Mock Test
                    </button>
                </div>`;
            }).join('');
        }

        function handleHtmlTestUpload(event) {
            const file = event.target.files[0];
            if (!file) return;

            const reader = new FileReader();
            reader.onload = function(e) {
                const htmlContent = e.target.result;
                const cleanTitle = file.name.replace(/\.(html|htm)$/i, '').replace(/[-_]/g, ' ');
                const detectedSubject = /chem/i.test(cleanTitle) ? 'chemistry' : 'biology';

                const newTest = {
                    id: 'custom-test-' + Date.now(),
                    title: cleanTitle,
                    subject: detectedSubject,
                    questionsCount: 'Custom HTML',
                    duration: 'Self-paced',
                    html: htmlContent
                };

                mockTests.unshift(newTest);
                renderTestsGrid();
                openTestModal(newTest.id);
                showToast(`Loaded test "${file.name}"!`);
            };
            reader.readAsText(file);
            event.target.value = '';
        }

        function openTestModal(testId) {
            const test = mockTests.find(t => t.id === testId);
            if (!test) return;

            const badge = document.getElementById('runner-subject-badge');
            badge.textContent = test.subject;
            badge.className = `px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider shrink-0 ${test.subject === 'biology' ? 'bg-teal-100 text-teal-800 dark:bg-teal-900/70 dark:text-teal-300' : 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/70 dark:text-indigo-300'}`;

            document.getElementById('runner-title').textContent = test.title;
            document.getElementById('test-iframe').srcdoc = test.html;

            const modal = document.getElementById('test-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeTestModal() {
            const modal = document.getElementById('test-modal');
            modal.classList.add('hidden');
            modal.classList.remove('flex');
            document.getElementById('test-iframe').srcdoc = '';
        }

        /* -------------------- 7. CONTACT FORM -------------------- */
        function handleContactSubmit(event) {
            event.preventDefault();
            document.getElementById('contact-form').reset();
            const successBox = document.getElementById('contact-success');
            successBox.classList.remove('hidden');
            showToast('Message sent successfully!');
            setTimeout(() => successBox.classList.add('hidden'), 6000);
        }

        /* ---- multi-page overrides ---- */
const blogPosts = SITE.posts, mockTests = SITE.tests;
const root = document.body.dataset.root;
function navigate(id){ location.href = root + (id==='home' ? 'index.html' : 'pages/' + (id==='tests'?'mock-tests':id) + '.html'); }
function toggleTheme(){ const d=document.documentElement.classList.toggle('dark'); try{localStorage.theme=d?'dark':'light'}catch(e){} }
function openTestModal(id){
  const t=mockTests.find(x=>x.id===id); if(!t)return;
  document.getElementById('runner-subject-badge').textContent=t.subject;
  document.getElementById('runner-title').textContent=t.title;
  const f=document.getElementById('test-iframe'); f.removeAttribute('srcdoc'); f.src=root+t.path;
  const m=document.getElementById('test-modal'); m.classList.remove('hidden'); m.classList.add('flex');
}
function closeTestModal(){ const m=document.getElementById('test-modal'); m.classList.add('hidden'); m.classList.remove('flex'); document.getElementById('test-iframe').src='about:blank'; }
function handleContactSubmit(e){
  e.preventDefault();
  const text=[...e.target.querySelectorAll('input,select,textarea')].map(x=>x.value).join('\n');
  location.href='mailto:openscience.official@gmail.com?subject=Open%20Science%20enquiry&body='+encodeURIComponent(text);
}
const page=document.body.dataset.page, current=location.hash.slice(1);
document.querySelectorAll('.nav-btn,.mobile-nav-btn').forEach(b=>{ if(b.dataset.nav===page) b.classList.add('text-teal-600','font-semibold'); });
if(page==='blog') renderBlogGrid();
if(page==='tests') renderTestsGrid();
