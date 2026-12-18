/*============================================================
  Mundo Escolar Minecraft — Interactividad (Vistas, Acordeones, Copiar)
============================================================*/
(function () {
	'use strict';

	var VALID_VIEWS = {
		'alumnos': 'vista-alumnos',
		'vista-alumnos': 'vista-alumnos',
		'padres': 'vista-padres',
		'padres-tutores': 'vista-padres',
		'vista-padres': 'vista-padres',
		'docentes': 'vista-docentes',
		'vista-docentes': 'vista-docentes'
	};

	var KEY_FROM_ID = {
		'vista-alumnos': 'alumnos',
		'vista-padres': 'padres',
		'vista-docentes': 'docentes'
	};

	var toastTimer = null;

	function showToast(message) {
		var toast = document.getElementById('mc-toast');
		if (!toast) return;
		toast.textContent = message;
		toast.classList.add('show');
		if (toastTimer) clearTimeout(toastTimer);
		toastTimer = setTimeout(function () {
			toast.classList.remove('show');
		}, 2400);
	}

	function closeMobileNav() {
		var header = document.getElementById('header');
		if (header && header.classList.contains('nav-collapse')) {
			header.classList.remove('nav-collapse');
		}
	}

	function activateView(viewKey, options) {
		options = options || {};
		var targetId = VALID_VIEWS[viewKey] || 'vista-alumnos';
		var canonicalKey = KEY_FROM_ID[targetId];

		// Toggle view panels
		var panels = document.querySelectorAll('.mc-view-panel');
		for (var i = 0; i < panels.length; i++) {
			var isMatch = panels[i].id === targetId;
			panels[i].classList.toggle('active', isMatch);
			panels[i].setAttribute('aria-hidden', isMatch ? 'false' : 'true');
		}

		// Sync sticky tab buttons
		var tabBtns = document.querySelectorAll('.mc-tab-btn');
		for (var j = 0; j < tabBtns.length; j++) {
			var isTabMatch = tabBtns[j].getAttribute('data-tab') === canonicalKey;
			tabBtns[j].classList.toggle('active', isTabMatch);
			tabBtns[j].setAttribute('aria-selected', isTabMatch ? 'true' : 'false');
		}

		// Sync Hero selector cards
		var heroCards = document.querySelectorAll('.mc-audience-card');
		for (var k = 0; k < heroCards.length; k++) {
			var isCardMatch = heroCards[k].getAttribute('data-audience') === canonicalKey;
			heroCards[k].classList.toggle('is-active', isCardMatch);
		}

		// Sync Navbar active state
		var navLinks = document.querySelectorAll('.mc-nav-view');
		for (var m = 0; m < navLinks.length; m++) {
			var isNavMatch = navLinks[m].getAttribute('data-view') === canonicalKey;
			navLinks[m].classList.toggle('active-nav', isNavMatch);
		}

		// Update URL hash without jarring jump
		if (options.updateHash !== false && history.replaceState) {
			var hashTarget = options.customHash || ('#' + targetId);
			history.replaceState(null, '', hashTarget);
		}

		// Smooth scroll to view or specific anchor
		if (options.scrollTo) {
			var dest = document.querySelector(options.scrollTo);
			if (dest) {
				var headerOffset = 136;
				var topPos = dest.getBoundingClientRect().top + window.pageYOffset - headerOffset;
				window.scrollTo({ top: Math.max(topPos, 0), behavior: 'smooth' });
			}
		} else if (options.scroll) {
			var tabsBar = document.getElementById('selector-vistas');
			if (tabsBar) {
				var barPos = tabsBar.getBoundingClientRect().top + window.pageYOffset - 76;
				window.scrollTo({ top: Math.max(barPos, 0), behavior: 'smooth' });
			}
		}
	}

	function copyToClipboard(text, buttonEl, label) {
		function onSuccess() {
			if (buttonEl) {
				var originalHTML = buttonEl.getAttribute('data-original-html');
				if (!originalHTML) {
					buttonEl.setAttribute('data-original-html', buttonEl.innerHTML);
					originalHTML = buttonEl.innerHTML;
				}
				buttonEl.classList.add('copied');
				buttonEl.innerHTML = '<i class="fa fa-check"></i> ¡Copiado!';
				setTimeout(function () {
					buttonEl.classList.remove('copied');
					buttonEl.innerHTML = originalHTML;
				}, 1800);
			}
			showToast('Copiado: ' + (label || text));
		}

		if (navigator.clipboard && navigator.clipboard.writeText) {
			navigator.clipboard.writeText(text).then(onSuccess).catch(function () {
				fallbackCopy(text, onSuccess);
			});
		} else {
			fallbackCopy(text, onSuccess);
		}
	}

	function fallbackCopy(text, cb) {
		var textarea = document.createElement('textarea');
		textarea.value = text;
		textarea.setAttribute('readonly', '');
		textarea.style.position = 'fixed';
		textarea.style.top = '-9999px';
		document.body.appendChild(textarea);
		textarea.select();
		try {
			document.execCommand('copy');
			if (cb) cb();
		} catch (e) {
			showToast('Selecciona y copia manualmente: ' + text);
		}
		document.body.removeChild(textarea);
	}

	function handleHashRoute(shouldScroll) {
		var rawHash = (window.location.hash || '').replace(/^#/, '').toLowerCase();
		if (!rawHash || rawHash === 'inicio') {
			activateView('alumnos', { updateHash: false, scroll: false });
			return;
		}
		if (rawHash === 'como-conectarse') {
			activateView('alumnos', {
				updateHash: false,
				scrollTo: '#como-conectarse'
			});
			return;
		}
		if (VALID_VIEWS[rawHash]) {
			activateView(rawHash, {
				updateHash: false,
				scroll: shouldScroll
			});
		}
	}

	document.addEventListener('DOMContentLoaded', function () {
		// Hero audience cards
		var heroCards = document.querySelectorAll('.mc-audience-card');
		for (var i = 0; i < heroCards.length; i++) {
			heroCards[i].addEventListener('click', function () {
				var target = this.getAttribute('data-audience');
				activateView(target, { scroll: true });
			});
			heroCards[i].addEventListener('keydown', function (e) {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					var target = this.getAttribute('data-audience');
					activateView(target, { scroll: true });
				}
			});
		}

		// Sticky tab buttons
		var tabBtns = document.querySelectorAll('.mc-tab-btn');
		for (var j = 0; j < tabBtns.length; j++) {
			tabBtns[j].addEventListener('click', function () {
				var target = this.getAttribute('data-tab');
				activateView(target, { scroll: true });
			});
		}

		// Navbar view links
		var navViewLinks = document.querySelectorAll('.mc-nav-view');
		for (var k = 0; k < navViewLinks.length; k++) {
			navViewLinks[k].addEventListener('click', function (e) {
				e.preventDefault();
				var target = this.getAttribute('data-view');
				closeMobileNav();
				activateView(target, { scroll: true });
			});
		}

		// "Inicio" nav link
		var inicioLinks = document.querySelectorAll('a[href="#inicio"]');
		for (var n = 0; n < inicioLinks.length; n++) {
			inicioLinks[n].addEventListener('click', function (e) {
				e.preventDefault();
				closeMobileNav();
				window.scrollTo({ top: 0, behavior: 'smooth' });
				if (history.replaceState) {
					history.replaceState(null, '', '#inicio');
				}
			});
		}

		// "Cómo conectarse" CTA links
		var connectLinks = document.querySelectorAll('a[href="#como-conectarse"]');
		for (var c = 0; c < connectLinks.length; c++) {
			connectLinks[c].addEventListener('click', function (e) {
				e.preventDefault();
				closeMobileNav();
				activateView('alumnos', {
					customHash: '#como-conectarse',
					scrollTo: '#como-conectarse'
				});
			});
		}

		// Copy buttons (server address, port, and command pills)
		var copyTriggers = document.querySelectorAll('[data-copy]');
		for (var p = 0; p < copyTriggers.length; p++) {
			copyTriggers[p].addEventListener('click', function () {
				var text = this.getAttribute('data-copy');
				var label = this.getAttribute('data-copy-label') || text;
				copyToClipboard(text, this, label);
			});
		}

		// Accordion toggles (Commands & Parent FAQ)
		var accTriggers = document.querySelectorAll('.mc-acc-trigger');
		for (var a = 0; a < accTriggers.length; a++) {
			accTriggers[a].addEventListener('click', function () {
				var item = this.closest('.mc-acc-item');
				if (!item) return;
				var isOpen = item.classList.contains('open');
				item.classList.toggle('open', !isOpen);
				this.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
			});
		}

		// Initial route handling
		handleHashRoute(true);
	});

	window.addEventListener('hashchange', function () {
		handleHashRoute(true);
	});
})();
