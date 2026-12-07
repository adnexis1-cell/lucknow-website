function openLeadModal(serviceName) {
  var modal = document.getElementById('leadModal');
  if (!modal) return;
  modal.classList.add('modal-active');
  if (serviceName) {
    var titleEl = document.getElementById('modalTitle');
    if (titleEl) titleEl.innerText = serviceName;
    var selectEl = document.getElementById('leadService');
    if (selectEl) {
      for (var i = 0; i < selectEl.options.length; i++) {
        if (selectEl.options[i].value.toLowerCase().indexOf(serviceName.toLowerCase().slice(0, 10)) !== -1) {
          selectEl.selectedIndex = i;
          break;
        }
      }
    }
  }
}

function closeLeadModal() {
  var modal = document.getElementById('leadModal');
  if (modal) modal.classList.remove('modal-active');
}

function handleLeadSubmit(e) {
  e.preventDefault();
  var name = document.getElementById('leadName').value.trim();
  var business = document.getElementById('leadBusiness').value.trim();
  var service = document.getElementById('leadService').value;
  var message = 'Hello Qube Tech Systems, my name is ' + name + ' (' + business + '). I want to discuss *' + service + '* for my business. Please share details and proposal.';
  window.open('https://wa.me/918503906208?text=' + encodeURIComponent(message), '_blank', 'noopener');
  closeLeadModal();
}

var heroTabsOrder = ['web', 'seo', 'ads'];
var heroTabIndex = 0;
var heroAutoTimer = null;

function switchHeroTab(tabId, userClicked) {
  var btns = document.querySelectorAll('.tab-btn');
  var panels = document.querySelectorAll('.tab-panel');
  btns.forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('data-tab') === tabId);
  });
  panels.forEach(function (p) {
    p.classList.toggle('active', p.id === 'panel-' + tabId);
  });
  var idx = heroTabsOrder.indexOf(tabId);
  if (idx !== -1) heroTabIndex = idx;
  if (userClicked && heroAutoTimer) {
    clearInterval(heroAutoTimer);
    heroAutoTimer = null;
  }
}

function toggleMobileMenu() {
  var drawer = document.getElementById('mobileDrawer');
  if (drawer) drawer.classList.toggle('open');
}

var selectedEstGoal = '2-Day Business Website (₹8,999)';
function selectEstGoal(btn, goalLabel, estimateText) {
  selectedEstGoal = goalLabel;
  document.querySelectorAll('.est-pill').forEach(function (p) { p.classList.remove('active'); });
  if (btn) btn.classList.add('active');
  var out = document.getElementById('estPreview');
  if (out && estimateText) out.innerText = estimateText;
}

function submitQuickEstimator(e) {
  e.preventDefault();
  var name = (document.getElementById('estName').value || '').trim();
  var biz = (document.getElementById('estBusiness').value || '').trim();
  var area = (document.getElementById('estArea').value || 'Jaipur').trim();
  var msg = 'Hi Qube Tech Systems, I am ' + name + ' from ' + biz + ' (' + area + '). I selected: *' + selectedEstGoal + '*. Please send my free ranking audit & proposal.';
  window.open('https://wa.me/918503906208?text=' + encodeURIComponent(msg), '_blank', 'noopener');
}

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLeadModal();
});

document.addEventListener('DOMContentLoaded', function () {
  var heroTabs = document.querySelectorAll('.tab-btn');
  if (heroTabs.length === 3) {
    heroAutoTimer = setInterval(function () {
      heroTabIndex = (heroTabIndex + 1) % heroTabsOrder.length;
      switchHeroTab(heroTabsOrder[heroTabIndex], false);
    }, 3600);
  }
  if ('IntersectionObserver' in window) {
    var els = document.querySelectorAll('.reveal');
    els.forEach(function (el) { el.classList.add('is-hidden'); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-hidden');
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.04 });
    els.forEach(function (el) { io.observe(el); });
  }
});
