(()=>{
  const root=document.documentElement;
  let saved;try{saved=localStorage.getItem('portfolio-theme')}catch{}
  root.dataset.theme=saved==='light'?'light':'dark';
  document.addEventListener('DOMContentLoaded',()=>{
    const buttons=document.querySelectorAll('[data-theme-toggle]');
    const graphic=`<span class="theme-sky" aria-hidden="true">
      <svg class="theme-stars" viewBox="0 0 76 40" fill="#f9f6e9"><circle cx="43" cy="9" r="1.7"/><circle cx="59" cy="6" r="1.2"/><circle cx="65" cy="18" r="2"/><circle cx="49" cy="23" r="1.2"/><circle cx="59" cy="31" r="1.5"/><path d="M37 29v6m-3-3h6" stroke="#f9f6e9" stroke-width="1.1" stroke-linecap="round"/></svg>
      <svg class="theme-clouds" viewBox="0 0 76 40" fill="#fff8e8"><path d="M-5 30H30a6 6 0 0 0-5-8 9 9 0 0 0-16-2 7 7 0 0 0-10 5Z"/><path d="M5 10h20a4 4 0 0 0-5-4 6 6 0 0 0-10 1 4 4 0 0 0-5 3Z" opacity=".75"/></svg>
      <span class="theme-orb"><svg class="theme-moon" viewBox="0 0 32 32"><circle cx="10" cy="10" r="3.7" fill="#c7c9ad"/><circle cx="22" cy="9" r="4.1" fill="#c7c9ad"/><circle cx="17" cy="23" r="3.4" fill="#c7c9ad"/><circle cx="22" cy="9" r="1.8" fill="#f6f4e3"/></svg><svg class="theme-sun" viewBox="0 0 32 32" fill="none" stroke="#996422" stroke-width="1.6" stroke-linecap="round"><circle cx="16" cy="16" r="6" fill="#ffefb5"/><path d="M16 4v3m0 18v3M4 16h3m18 0h3M7.5 7.5l2 2m13 13 2 2m0-17-2 2m-13 13-2 2"/></svg></span>
    </span>`;
    function render(){const light=root.dataset.theme==='light';for(const button of buttons){button.setAttribute('aria-label','Light mode');button.setAttribute('aria-pressed',String(light));button.title=light?'Switch to dark mode':'Switch to light mode'}const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=light?'#efefed':'#272727'}
    for(const button of buttons){button.innerHTML=graphic;button.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='light'?'dark':'light';try{localStorage.setItem('portfolio-theme',root.dataset.theme)}catch{};render()})}render();
  });
})();
