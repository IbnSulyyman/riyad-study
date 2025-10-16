(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [63185],
  {
    35057: function (t, e, n) {
      Promise.resolve().then(n.bind(n, 63561));
    },
    63561: function (t, e, n) {
      'use strict';
      n.r(e),
        n.d(e, {
          default: function () {
            return l;
          },
        });
      var i = n(57437),
        o = n(2265);
      n(43034), n(9072), n(71978), n(78443), n(91756), n(2996);
      var s = n(16463),
        a = n(28141);
      n(14972);
      let r = () => {
        var t = document.querySelector('.main-nav'),
          e = document.querySelector('.nav-logo-wrap .logo'),
          n = document.querySelector('.light-after-scroll');
        window.scrollY > 0
          ? (t.classList.remove('transparent'),
            t.classList.add('small-height', 'body-scrolled'),
            e && e.classList.add('small-height'),
            n && n.classList.remove('dark'))
          : 0 === window.scrollY &&
            (t.classList.add('transparent'),
            t.classList.remove('small-height', 'body-scrolled'),
            e && e.classList.remove('small-height'),
            n && n.classList.add('dark'));
      };
      function l(t) {
        let { children: e } = t,
          l = (0, s.usePathname)();
        return (
          (0, o.useEffect)(() => {
            (function () {
              let { WOW: t } = n(29605);
              setTimeout(() => {
                document.body.classList.contains('appear-animate') &&
                  document.querySelectorAll('.wow').forEach((t) => t.classList.add('no-animate'));
                var e = new t({
                  boxClass: 'wow',
                  animateClass: 'animatedfgfg',
                  offset: 100,
                  live: !1,
                  callback: function (t) {
                    t.classList.add('animated');
                  },
                });
                document.body.classList.contains('appear-animate')
                  ? e.init()
                  : document.querySelectorAll('.wow').forEach((t) => (t.style.opacity = '1')),
                  document.body.classList.contains('appear-animate') &&
                    document.querySelectorAll('.wow-p').forEach((t) => t.classList.add('no-animate'));
                var n = new t({
                  boxClass: 'wow-p',
                  animateClass: 'animatedfgfg',
                  offset: 100,
                  live: !1,
                  callback: function (t) {
                    t.classList.add('animated');
                  },
                });
                document.body.classList.contains('appear-animate')
                  ? n.init()
                  : document.querySelectorAll('.wow-p').forEach((t) => (t.style.opacity = '1')),
                  document.body.classList.contains('appear-animate') &&
                  window.innerWidth >= 1024 &&
                  document.documentElement.classList.contains('no-mobile')
                    ? document.querySelectorAll('.wow-menubar').forEach((t) => {
                        t.classList.add('no-animate', 'fadeInDown', 'animated'),
                          setInterval(() => {
                            t.classList.remove('no-animate');
                          }, 1500);
                      })
                    : document.querySelectorAll('.wow-menubar').forEach((t) => (t.style.opacity = '1'));
              }, 100);
            })(),
              (0, a.S)();
            var t,
              e = document.querySelector('.main-nav');
            return (
              (null == e ? void 0 : e.classList.contains('transparent'))
                ? e.classList.add('js-transparent')
                : (null == e ? void 0 : null === (t = e.classList) || void 0 === t ? void 0 : t.contains('dark')) ||
                  null == e ||
                  e.classList.add('js-no-transparent-white'),
              window.addEventListener('scroll', r),
              (0, a.J)(),
              () => {
                window.removeEventListener('scroll', r);
              }
            );
          }, [l]),
          (0, o.useEffect)(() => {
            Promise.all([n.e(71779), n.e(87953)])
              .then(n.bind(n, 87953))
              .then(() => {});
          }, []),
          (0, i.jsxs)('html', {
            lang: 'en',
            className: 'no-mobile no-touch ',
            children: [
              (0, i.jsxs)('head', {
                children: [
                  (0, i.jsx)('link', {
                    href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap',
                    rel: 'stylesheet',
                  }),
                  (0, i.jsx)('link', {
                    href:
                      'https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,400;0,500;1,400;1,500&display=swap',
                    rel: 'stylesheet',
                  }),
                  (0, i.jsx)('link', {
                    href: 'https://fonts.googleapis.com/css2?family=Epilogue:wght@400;500&family=Poppins&display=swap',
                    rel: 'stylesheet',
                  }),
                  (0, i.jsx)('link', {
                    href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap',
                    rel: 'stylesheet',
                  }),
                  (0, i.jsx)('link', {
                    href:
                      'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap',
                    rel: 'stylesheet',
                  }),
                  (0, i.jsx)('link', {
                    href:
                      'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap',
                    rel: 'stylesheet',
                  }),
                ],
              }),
              (0, i.jsx)('body', { className: 'appear-animate body', children: e }),
            ],
          })
        );
      }
    },
    16463: function (t, e, n) {
      'use strict';
      var i = n(71169);
      n.o(i, 'usePathname') &&
        n.d(e, {
          usePathname: function () {
            return i.usePathname;
          },
        });
    },
    29605: function () {
      (function () {
        var t,
          e,
          n,
          i,
          o,
          s = function (t, e) {
            return function () {
              return t.apply(e, arguments);
            };
          },
          a =
            [].indexOf ||
            function (t) {
              for (var e = 0, n = this.length; e < n; e++) if (e in this && this[e] === t) return e;
              return -1;
            };
        (e = (function () {
          function t() {}
          return (
            (t.prototype.extend = function (t, e) {
              var n, i;
              for (n in e) (i = e[n]), null == t[n] && (t[n] = i);
              return t;
            }),
            (t.prototype.isMobile = function (t) {
              return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(t);
            }),
            (t.prototype.createEvent = function (t, e, n, i) {
              var o;
              return (
                null == e && (e = !1),
                null == n && (n = !1),
                null == i && (i = null),
                null != document.createEvent
                  ? (o = document.createEvent('CustomEvent')).initCustomEvent(t, e, n, i)
                  : null != document.createEventObject
                  ? ((o = document.createEventObject()).eventType = t)
                  : (o.eventName = t),
                o
              );
            }),
            (t.prototype.emitEvent = function (t, e) {
              return null != t.dispatchEvent
                ? t.dispatchEvent(e)
                : e in (null != t)
                ? t[e]()
                : 'on' + e in (null != t)
                ? t['on' + e]()
                : void 0;
            }),
            (t.prototype.addEvent = function (t, e, n) {
              return null != t.addEventListener
                ? t.addEventListener(e, n, !1)
                : null != t.attachEvent
                ? t.attachEvent('on' + e, n)
                : (t[e] = n);
            }),
            (t.prototype.removeEvent = function (t, e, n) {
              return null != t.removeEventListener
                ? t.removeEventListener(e, n, !1)
                : null != t.detachEvent
                ? t.detachEvent('on' + e, n)
                : delete t[e];
            }),
            (t.prototype.innerHeight = function () {
              return 'innerHeight' in window ? window.innerHeight : document.documentElement.clientHeight;
            }),
            t
          );
        })()),
          (n =
            this.WeakMap ||
            this.MozWeakMap ||
            (n = (function () {
              function t() {
                (this.keys = []), (this.values = []);
              }
              return (
                (t.prototype.get = function (t) {
                  var e, n, i, o;
                  for (o = this.keys, e = n = 0, i = o.length; n < i; e = ++n) if (o[e] === t) return this.values[e];
                }),
                (t.prototype.set = function (t, e) {
                  var n, i, o, s;
                  for (s = this.keys, n = i = 0, o = s.length; i < o; n = ++i)
                    if (s[n] === t) {
                      this.values[n] = e;
                      return;
                    }
                  return this.keys.push(t), this.values.push(e);
                }),
                t
              );
            })())),
          (t =
            this.MutationObserver ||
            this.WebkitMutationObserver ||
            this.MozMutationObserver ||
            (t = (function () {
              function t() {
                'undefined' != typeof console &&
                  null !== console &&
                  console.warn('MutationObserver is not supported by your browser.'),
                  'undefined' != typeof console &&
                    null !== console &&
                    console.warn('WOW.js cannot detect dom mutations, please call .sync() after loading new content.');
              }
              return (t.notSupported = !0), (t.prototype.observe = function () {}), t;
            })())),
          (i =
            this.getComputedStyle ||
            function (t, e) {
              return (
                (this.getPropertyValue = function (e) {
                  var n;
                  return (
                    'float' === e && (e = 'styleFloat'),
                    o.test(e) &&
                      e.replace(o, function (t, e) {
                        return e.toUpperCase();
                      }),
                    (null != (n = t.currentStyle) ? n[e] : void 0) || null
                  );
                }),
                this
              );
            }),
          (o = /(\-([a-z]){1})/g),
          (this.WOW = (function () {
            function o(t) {
              null == t && (t = {}),
                (this.scrollCallback = s(this.scrollCallback, this)),
                (this.scrollHandler = s(this.scrollHandler, this)),
                (this.resetAnimation = s(this.resetAnimation, this)),
                (this.start = s(this.start, this)),
                (this.scrolled = !0),
                (this.config = this.util().extend(t, this.defaults)),
                null != t.scrollContainer && (this.config.scrollContainer = document.querySelector(t.scrollContainer)),
                (this.animationNameCache = new n()),
                (this.wowEvent = this.util().createEvent(this.config.boxClass));
            }
            return (
              (o.prototype.defaults = {
                boxClass: 'wow',
                animateClass: 'animated',
                offset: 0,
                mobile: !0,
                live: !0,
                callback: null,
                scrollContainer: null,
              }),
              (o.prototype.init = function () {
                var t;
                return (
                  (this.element = window.document.documentElement),
                  'interactive' === (t = document.readyState) || 'complete' === t
                    ? this.start()
                    : this.util().addEvent(document, 'DOMContentLoaded', this.start),
                  (this.finished = [])
                );
              }),
              (o.prototype.start = function () {
                var e, n, i, o, s;
                if (
                  ((this.stopped = !1),
                  (this.boxes = function () {
                    var t, n, i, o;
                    for (
                      t = 0, i = this.element.querySelectorAll('.' + this.config.boxClass), o = [], n = i.length;
                      t < n;
                      t++
                    )
                      (e = i[t]), o.push(e);
                    return o;
                  }.call(this)),
                  (this.all = function () {
                    var t, n, i, o;
                    for (t = 0, i = this.boxes, o = [], n = i.length; t < n; t++) (e = i[t]), o.push(e);
                    return o;
                  }.call(this)),
                  this.boxes.length)
                ) {
                  if (this.disabled()) this.resetStyle();
                  else for (n = 0, i = (o = this.boxes).length; n < i; n++) (e = o[n]), this.applyStyle(e, !0);
                }
                if (
                  (this.disabled() ||
                    (this.util().addEvent(this.config.scrollContainer || window, 'scroll', this.scrollHandler),
                    this.util().addEvent(window, 'resize', this.scrollHandler),
                    (this.interval = setInterval(this.scrollCallback, 50))),
                  this.config.live)
                )
                  return new t(
                    ((s = this),
                    function (t) {
                      var e, n, i, o, a;
                      for (e = 0, a = [], n = t.length; e < n; e++)
                        (o = t[e]),
                          a.push(
                            function () {
                              var t, e, n, s;
                              for (t = 0, n = o.addedNodes || [], s = [], e = n.length; t < e; t++)
                                (i = n[t]), s.push(this.doSync(i));
                              return s;
                            }.call(s),
                          );
                      return a;
                    }),
                  ).observe(document.body, { childList: !0, subtree: !0 });
              }),
              (o.prototype.stop = function () {
                if (
                  ((this.stopped = !0),
                  this.util().removeEvent(this.config.scrollContainer || window, 'scroll', this.scrollHandler),
                  this.util().removeEvent(window, 'resize', this.scrollHandler),
                  null != this.interval)
                )
                  return clearInterval(this.interval);
              }),
              (o.prototype.sync = function (e) {
                if (t.notSupported) return this.doSync(this.element);
              }),
              (o.prototype.doSync = function (t) {
                var e, n, i, o, s;
                if ((null == t && (t = this.element), 1 === t.nodeType)) {
                  for (
                    n = 0,
                      o = (t = t.parentNode || t).querySelectorAll('.' + this.config.boxClass),
                      s = [],
                      i = o.length;
                    n < i;
                    n++
                  )
                    (e = o[n]),
                      0 > a.call(this.all, e)
                        ? (this.boxes.push(e),
                          this.all.push(e),
                          this.stopped || this.disabled() ? this.resetStyle() : this.applyStyle(e, !0),
                          s.push((this.scrolled = !0)))
                        : s.push(void 0);
                  return s;
                }
              }),
              (o.prototype.show = function (t) {
                return (
                  this.applyStyle(t),
                  (t.className = t.className + ' ' + this.config.animateClass),
                  null != this.config.callback && this.config.callback(t),
                  this.util().emitEvent(t, this.wowEvent),
                  this.util().addEvent(t, 'animationend', this.resetAnimation),
                  this.util().addEvent(t, 'oanimationend', this.resetAnimation),
                  this.util().addEvent(t, 'webkitAnimationEnd', this.resetAnimation),
                  this.util().addEvent(t, 'MSAnimationEnd', this.resetAnimation),
                  t
                );
              }),
              (o.prototype.applyStyle = function (t, e) {
                var n, i, o, s;
                return (
                  (i = t.getAttribute('data-wow-duration')),
                  (n = t.getAttribute('data-wow-delay')),
                  (o = t.getAttribute('data-wow-iteration')),
                  this.animate(
                    ((s = this),
                    function () {
                      return s.customStyle(t, e, i, n, o);
                    }),
                  )
                );
              }),
              (o.prototype.animate =
                'requestAnimationFrame' in window
                  ? function (t) {
                      return window.requestAnimationFrame(t);
                    }
                  : function (t) {
                      return t();
                    }),
              (o.prototype.resetStyle = function () {
                var t, e, n, i, o;
                for (e = 0, i = this.boxes, o = [], n = i.length; e < n; e++)
                  (t = i[e]), o.push((t.style.visibility = 'visible'));
                return o;
              }),
              (o.prototype.resetAnimation = function (t) {
                var e;
                if (t.type.toLowerCase().indexOf('animationend') >= 0)
                  return ((e = t.target || t.srcElement).className = e.className
                    .replace(this.config.animateClass, '')
                    .trim());
              }),
              (o.prototype.customStyle = function (t, e, n, i, o) {
                return (
                  e && this.cacheAnimationName(t),
                  (t.style.visibility = e ? 'hidden' : 'visible'),
                  n && this.vendorSet(t.style, { animationDuration: n }),
                  i && this.vendorSet(t.style, { animationDelay: i }),
                  o && this.vendorSet(t.style, { animationIterationCount: o }),
                  this.vendorSet(t.style, { animationName: e ? 'none' : this.cachedAnimationName(t) }),
                  t
                );
              }),
              (o.prototype.vendors = ['moz', 'webkit']),
              (o.prototype.vendorSet = function (t, e) {
                var n, i, o, s;
                for (n in ((i = []), e))
                  (o = e[n]),
                    (t['' + n] = o),
                    i.push(
                      function () {
                        var e, i, a, r;
                        for (e = 0, a = this.vendors, r = [], i = a.length; e < i; e++)
                          (s = a[e]), r.push((t['' + s + n.charAt(0).toUpperCase() + n.substr(1)] = o));
                        return r;
                      }.call(this),
                    );
                return i;
              }),
              (o.prototype.vendorCSS = function (t, e) {
                var n, o, s, a, r, l;
                for (n = 0, a = (r = i(t)).getPropertyCSSValue(e), o = (s = this.vendors).length; n < o; n++)
                  (l = s[n]), (a = a || r.getPropertyCSSValue('-' + l + '-' + e));
                return a;
              }),
              (o.prototype.animationName = function (t) {
                var e;
                try {
                  e = this.vendorCSS(t, 'animation-name').cssText;
                } catch (n) {
                  e = i(t).getPropertyValue('animation-name');
                }
                return 'none' === e ? '' : e;
              }),
              (o.prototype.cacheAnimationName = function (t) {
                return this.animationNameCache.set(t, this.animationName(t));
              }),
              (o.prototype.cachedAnimationName = function (t) {
                return this.animationNameCache.get(t);
              }),
              (o.prototype.scrollHandler = function () {
                return (this.scrolled = !0);
              }),
              (o.prototype.scrollCallback = function () {
                var t;
                if (
                  this.scrolled &&
                  ((this.scrolled = !1),
                  (this.boxes = function () {
                    var e, n, i, o;
                    for (e = 0, i = this.boxes, o = [], n = i.length; e < n; e++)
                      if ((t = i[e])) {
                        if (this.isVisible(t)) {
                          this.show(t);
                          continue;
                        }
                        o.push(t);
                      }
                    return o;
                  }.call(this)),
                  !(this.boxes.length || this.config.live))
                )
                  return this.stop();
              }),
              (o.prototype.offsetTop = function (t) {
                for (var e; void 0 === t.offsetTop; ) t = t.parentNode;
                for (e = t.offsetTop; (t = t.offsetParent); ) e += t.offsetTop;
                return e;
              }),
              (o.prototype.isVisible = function (t) {
                var e, n, i, o, s;
                return (
                  (n = t.getAttribute('data-wow-offset') || this.config.offset),
                  (o =
                    (s = (this.config.scrollContainer && this.config.scrollContainer.scrollTop) || window.pageYOffset) +
                    Math.min(this.element.clientHeight, this.util().innerHeight()) -
                    n),
                  (e = (i = this.offsetTop(t)) + t.clientHeight),
                  i <= o && e >= s
                );
              }),
              (o.prototype.util = function () {
                return null != this._util ? this._util : (this._util = new e());
              }),
              (o.prototype.disabled = function () {
                return !this.config.mobile && this.util().isMobile(navigator.userAgent);
              }),
              o
            );
          })());
      }.call(this));
    },
    71978: function () {},
    2996: function () {},
    91756: function () {},
    78443: function () {},
    43034: function () {},
    14972: function () {},
    9072: function () {},
  },
  function (t) {
    t.O(0, [60342, 15028, 962, 15321, 64667, 47688, 37971, 28141, 92971, 47023, 1744], function () {
      return t((t.s = 35057));
    }),
      (_N_E = t.O());
  },
]);
