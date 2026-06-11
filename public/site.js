/* ============================================================
   iHome Flooring — shared site behaviour
   ============================================================ */
   (function(){
    'use strict';

    /* ---------- Mobile nav ---------- */
    function initNav(){
      var toggle = document.querySelector('.nav-toggle');
      var links  = document.querySelector('.nav-links');
      if(toggle && links){
        toggle.addEventListener('click', function(){
          toggle.classList.toggle('open');
          links.classList.toggle('open');
        });
        links.querySelectorAll('a').forEach(function(a){
          a.addEventListener('click', function(){
            toggle.classList.remove('open'); links.classList.remove('open');
          });
        });
      }
    }

    /* ---------- Reveal on scroll ---------- */
    function initReveal(){
      var els = document.querySelectorAll('.reveal');
      if(!('IntersectionObserver' in window) || !els.length){
        els.forEach(function(e){ e.classList.add('in'); }); return;
      }
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(en){
          if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { threshold:0.12, rootMargin:'0px 0px -8% 0px' });
      els.forEach(function(e){ io.observe(e); });
    }

    /* ---------- Hero direction switcher (homepage) ---------- */
    function initHeroSwitcher(){
      var sw = document.querySelector('[data-hero-switch]');
      if(!sw) return;
      var stage = document.querySelector('[data-hero-stage]');
      var KEY = 'ihome-hero';
      function apply(v){
        stage.setAttribute('data-hero', v);
        sw.querySelectorAll('button').forEach(function(b){
          b.classList.toggle('on', b.dataset.h === v);
        });
        try{ localStorage.setItem(KEY, v); }catch(e){}
      }
      sw.querySelectorAll('button').forEach(function(b){
        b.addEventListener('click', function(){ apply(b.dataset.h); });
      });
      var saved;
      try{ saved = localStorage.getItem(KEY); }catch(e){}
      apply(saved || '1');
    }

    /* ---------- Gallery filter (gallery / products) ---------- */
    function initFilter(){
      var bar = document.querySelector('[data-filter]');
      if(!bar) return;
      var items = document.querySelectorAll('[data-cat]');
      bar.querySelectorAll('button').forEach(function(b){
        b.addEventListener('click', function(){
          bar.querySelectorAll('button').forEach(function(x){ x.classList.remove('on'); });
          b.classList.add('on');
          var f = b.dataset.f;
          items.forEach(function(it){
            var show = f === 'all' || it.dataset.cat === f;
            it.style.display = show ? '' : 'none';
          });
        });
      });
    }

    /* ============================================================
       CHATBOT — canned-reply demo with typing indicator
       ============================================================ */
    var BOT = {
      greeting: "G'day! I'm Ivy, the iHome Flooring assistant. 👋 How can I help with your flooring project today?",
      quick: ['Get a quote','Book a measure','Flooring types','Showroom hours'],
      rules: [
        { k:['quote','price','cost','estimate','how much','budget'],
          a:"Happy to help with a quote! Our free in-home measure & quote covers supply and installation. Could you tell me:<br>• Which rooms / approx. area (m²)?<br>• Preferred floor — timber, hybrid, laminate or bamboo?<br>Or call our team on <a href='tel:0297896686'>02 9789 6686</a> for an instant chat." },
        { k:['measure','book','appointment','consult','visit','in-home','in home'],
          a:"Lovely — we offer a <b>free in-home measure & consultation</b> across Sydney's North Shore and Inner West. Pop your suburb and a good time on our <a href='contact.html'>Contact page</a> and Henry's team will confirm within one business day." },
        { k:['timber','hardwood','engineered','wood'],
          a:"Our timber range covers solid hardwood and engineered oak boards — warm, timeless and built to last. <a href='products-timber.html'>See the Timber collection →</a>" },
        { k:['hybrid','waterproof','water proof'],
          a:"Hybrid is our most popular pick — 100% waterproof, scratch-resistant and perfect for kitchens, bathrooms and busy homes. <a href='products-hybrid.html'>Explore Hybrid →</a>" },
        { k:['laminate'],
          a:"Laminate gives you the timber look for less, with a tough scratch-resistant surface. <a href='products-laminate.html'>View Laminate →</a>" },
        { k:['bamboo','eco','sustain'],
          a:"Our bamboo flooring is strong, sustainable and beautifully grained — a great eco-conscious choice. <a href='products-bamboo.html'>Discover Bamboo →</a>" },
        { k:['type','options','range','product','material','kind'],
          a:"We supply & install four ranges:<br>• <a href='products-timber.html'>Timber</a> — solid & engineered<br>• <a href='products-hybrid.html'>Hybrid</a> — 100% waterproof<br>• <a href='products-laminate.html'>Laminate</a> — value & durability<br>• <a href='products-bamboo.html'>Bamboo</a> — sustainable<br>Which sounds right for your space?" },
        { k:['showroom','hours','open','address','location','where','visit us'],
          a:"You'll find us at two Sydney showrooms — <b>Lane Cove</b> and <b>Homebush West</b>.<br>Open Mon–Fri 9–5, Sat 9–4. Full details on our <a href='contact.html'>Contact page</a>." },
        { k:['suburb','area','sydney','north shore','deliver','service','where do you'],
          a:"We service Sydney's North Shore and Inner West — Chatswood, Mosman, Lane Cove, Gladesville, Roseville, Lindfield, Killara, Strathfield and surrounds. Tell me your suburb and I'll confirm." },
        { k:['sand','polish','restore','recoat'],
          a:"Yes — we also sand, polish and recoat existing timber floors to bring them back to life. Ask us for a restoration quote on the <a href='contact.html'>Contact page</a>." },
        { k:['install','installation','fit','lay'],
          a:"Our in-house installers handle everything — subfloor prep, supply, laying and finishing — with a workmanship guarantee. Want to book a <a href='contact.html'>free measure</a>?" },
        { k:['warranty','guarantee'],
          a:"All our floors come with manufacturer warranties (up to 25 years on selected ranges) plus our own installation workmanship guarantee. Happy to detail the specifics for your chosen product." },
        { k:['hello','hi','hey','gday','g day','good morning','good afternoon'],
          a:"Hi there! 😊 Are you after a quote, product info, or booking a free measure?" },
        { k:['thank','cheers','ta '],
          a:"Anytime! If you'd like, leave your details on the <a href='contact.html'>Contact page</a> and we'll be in touch. 🙂" },
        { k:['contact','call','phone','email','reach'],
          a:"You can reach us on <a href='tel:0297896686'>02 9789 6686</a> or <a href='mailto:henry@ihomeflooring.com.au'>henry@ihomeflooring.com.au</a>. Prefer we call you? Drop your number on the <a href='contact.html'>Contact page</a>." }
      ],
      fallback: "Great question — let me point you to the right place. You can browse our <a href='products.html'>products</a>, learn <a href='about.html'>about us</a>, or get a free quote via the <a href='contact.html'>Contact page</a>. For anything specific, call <a href='tel:0297896686'>02 9789 6686</a> and our team will sort you out."
    };

    function botReply(text){
      var t = (' ' + text.toLowerCase() + ' ');
      for(var i=0;i<BOT.rules.length;i++){
        var r = BOT.rules[i];
        for(var j=0;j<r.k.length;j++){ if(t.indexOf(r.k[j]) !== -1) return r.a; }
      }
      return BOT.fallback;
    }

    function initChat(){
      var fab = document.querySelector('.chat-fab');
      var panel = document.querySelector('.chat-panel');
      if(!fab || !panel) return;
      var body = panel.querySelector('.chat-body');
      var input = panel.querySelector('.chat-input input');
      var send = panel.querySelector('.chat-send');
      var quickWrap = panel.querySelector('.chat-quick');
      var opened = false;

      function scroll(){ body.scrollTop = body.scrollHeight; }
      function add(role, html){
        var m = document.createElement('div');
        m.className = 'msg ' + role; m.innerHTML = html;
        body.appendChild(m); scroll(); return m;
      }
      function typing(){
        var t = document.createElement('div');
        t.className = 'typing'; t.innerHTML = '<i></i><i></i><i></i>';
        body.appendChild(t); scroll(); return t;
      }
      function respond(text){
        var t = typing();
        var delay = 650 + Math.min(text.length*14, 1100);
        setTimeout(function(){
          t.remove(); add('bot', botReply(text));
        }, delay);
      }
      function userSend(text){
        text = (text||'').trim(); if(!text) return;
        add('user', text.replace(/</g,'&lt;'));
        input.value = '';
        if(quickWrap){ quickWrap.style.display='none'; }
        respond(text);
      }

      function open(){
        panel.classList.add('open'); fab.classList.add('hide');
        if(!opened){
          opened = true;
          setTimeout(function(){
            var t = typing();
            setTimeout(function(){ t.remove(); add('bot', BOT.greeting); buildQuick(); }, 700);
          }, 350);
        }
        setTimeout(function(){ input && input.focus(); }, 450);
      }
      function close(){ panel.classList.remove('open'); fab.classList.remove('hide'); }

      function buildQuick(){
        if(!quickWrap) return;
        quickWrap.innerHTML = '';
        quickWrap.style.display = 'flex';
        BOT.quick.forEach(function(q){
          var b = document.createElement('button');
          b.className = 'qbtn'; b.textContent = q;
          b.addEventListener('click', function(){ userSend(q); });
          quickWrap.appendChild(b);
        });
      }

      fab.addEventListener('click', open);
      panel.querySelector('.chat-close').addEventListener('click', close);
      send.addEventListener('click', function(){ userSend(input.value); });
      input.addEventListener('keydown', function(e){ if(e.key==='Enter'){ userSend(input.value); } });
    }

    /* ---------- Hero scroll cue ---------- */
    function initHeroScroll(){
      var cue = document.querySelector('.hero-scroll-cue');
      if(!cue) return;
      cue.style.cursor = 'pointer';
      cue.onclick = function(e){
        e.preventDefault();
        var trust = document.querySelector('.trust');
        if(trust){
          trust.scrollIntoView({ behavior:'smooth' });
        }
      };
    }

    /* ---------- boot ---------- */
    function boot(){ initNav(); initReveal(); initHeroSwitcher(); initFilter(); initChat(); initHeroScroll(); }
    if(document.readyState === 'loading'){
      document.addEventListener('DOMContentLoaded', boot);
    } else {
      boot();
    }
  })();
