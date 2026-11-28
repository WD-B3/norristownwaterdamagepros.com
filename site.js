(function(){var h=document.getElementById('top'),b=document.querySelector('.burger');if(!h||!b)return;
b.addEventListener('click',function(){var o=h.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
window.addEventListener('resize',function(){if(window.innerWidth>900){h.classList.remove('open');b.setAttribute('aria-expanded','false');}});})();
