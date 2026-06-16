// nav.js - Injects shared navigation
function injectNav(activePage) {
  const pages = [
    ['index.html','Home'],['erp-intro.html','ERP Overview'],['architecture.html','Architecture'],
    ['iam.html','IAM'],['waf.html','WAF'],['traffic.html','Traffic'],
    ['soc-siem.html','SOC/SIEM'],['splunk.html','Splunk'],
    ['matrix.html','Matrix'],['scenarios.html','Scenarios'],['dashboard.html','Dashboard']
  ];
  const links = pages.map(([href,label])=>`<a href="${href}" class="nav-link${href===activePage?' active':''}">${label}</a>`).join('');
  const mobileLinks = pages.map(([href,label])=>`<a href="${href}" class="nav-link-mobile">${label}</a>`).join('');
  document.getElementById('nav-placeholder').innerHTML = `
  <nav id="navbar" class="fixed top-0 left-0 right-0 z-50">
    <div class="glass-nav px-6 py-4">
      <div class="max-w-7xl mx-auto flex items-center justify-between">
        <a href="index.html" class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center">
            <i data-lucide="shield" class="w-5 h-5 text-white"></i>
          </div>
          <div>
            <span class="text-white font-bold text-lg">ERP<span class="text-cyan-400">Sec</span></span>
            <div class="text-xs text-gray-400 font-mono">Security Portal</div>
          </div>
        </a>
        <div class="hidden lg:flex items-center gap-1 flex-wrap">${links}</div>
        <button id="mobile-menu-btn" class="lg:hidden text-gray-400 hover:text-white"><i data-lucide="menu" class="w-6 h-6"></i></button>
      </div>
    </div>
    <div id="mobile-menu" class="hidden lg:hidden glass-nav border-t border-white/10">
      <div class="px-6 py-4 grid grid-cols-2 gap-2">${mobileLinks}</div>
    </div>
  </nav>`;
  lucide.createIcons();
  document.getElementById('mobile-menu-btn')?.addEventListener('click',()=>document.getElementById('mobile-menu')?.classList.toggle('hidden'));
}
