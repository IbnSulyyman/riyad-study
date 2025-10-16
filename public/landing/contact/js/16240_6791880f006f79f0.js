(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([
  [16240],
  {
    16240: function (e, s, t) {
      Promise.resolve().then(t.bind(t, 5462)),
        Promise.resolve().then(t.bind(t, 20318)),
        Promise.resolve().then(t.bind(t, 4402)),
        Promise.resolve().then(t.bind(t, 34446)),
        Promise.resolve().then(t.t.bind(t, 38173, 23)),
        Promise.resolve().then(t.t.bind(t, 231, 23)),
        Promise.resolve().then(t.bind(t, 10912)),
        Promise.resolve().then(t.bind(t, 61481));
    },
    5462: function (e, s, t) {
      'use strict';
      t.d(s, {
        default: function () {
          return n;
        },
      });
      var i = t(57437),
        a = t(67768),
        l = t(2265);
      function n(e) {
        let { faqData: s = a.nR } = e,
          t = (0, l.useRef)([]),
          n = (0, l.useRef)([]),
          [r, c] = (0, l.useState)(-1);
        return (
          (0, l.useEffect)(() => {
            if (
              (t.current.forEach((e) => {
                e.classList.remove('active');
              }),
              n.current.forEach((e) => {
                (e.style.height = '0px'),
                  (e.style.overflow = 'hidden'),
                  (e.style.transition = 'all 0.5s ease-in-out'),
                  (e.style.marginBottom = '0px');
              }),
              -1 !== r)
            ) {
              t.current[r].classList.add('active');
              let e = n.current[r];
              (e.style.height = e.scrollHeight + 'px'),
                (e.style.overflow = 'hidden'),
                (e.style.transition = 'all 0.5s ease-in-out'),
                (e.style.marginBottom = '1.55em');
            }
          }, [r]),
          (0, i.jsx)('dl', {
            className: 'toggle',
            children: s.map((e, s) =>
              (0, i.jsxs)(
                l.Fragment,
                {
                  children: [
                    (0, i.jsx)('dt', {
                      onClick: () => {
                        c((e) => (e == s ? -1 : s));
                      },
                      children: (0, i.jsx)('a', { ref: (e) => (t.current[s] = e), children: e.question }),
                    }),
                    (0, i.jsx)('dd', {
                      ref: (e) => (n.current[s] = e),
                      className: 'black faqAnswer',
                      children: e.answer,
                    }),
                  ],
                },
                s,
              ),
            ),
          })
        );
      }
    },
    20318: function (e, s, t) {
      'use strict';
      t.r(s),
        t.d(s, {
          default: function () {
            return n;
          },
        });
      var i = t(57437),
        a = t(42110),
        l = t(2265);
      function n(e) {
        return (
          (0, l.useEffect)(() => {
            (0, a.a0)(document.querySelectorAll('.parallax-5'), { speed: 0.5 });
          }, []),
          (0, i.jsx)('div', { ...e, children: e.children })
        );
      }
    },
    4402: function (e, s, t) {
      'use strict';
      t.d(s, {
        default: function () {
          return h;
        },
      });
      var i = t(57437),
        a = t(7509),
        l = t(66648),
        n = t(87138),
        r = t(2265),
        c = t(36792),
        o = t(89108),
        u = t(16463);
      function d(e) {
        let { links: s } = e,
          [t, a] = (0, r.useState)([-1, -1]),
          l = (e) => {
            let s = [...t];
            t[0] == e ? (s[0] = -1) : (s[0] = e), a(s);
          },
          d = (e) => {
            let s = [...t];
            t[1] == e ? (s[1] = -1) : (s[1] = e), a(s);
          },
          m = (0, u.usePathname)();
        return (
          (0, r.useEffect)(
            () => (
              setTimeout(() => {
                (0, o.k)();
              }, 1e3),
              (0, c.Y)(),
              window.addEventListener('resize', c.Y),
              () => {
                window.removeEventListener('resize', c.Y);
              }
            ),
            [],
          ),
          (0, i.jsxs)(i.Fragment, {
            children: [
              s
                .slice(0, 3)
                .map((e, s) =>
                  (0, i.jsxs)(
                    'li',
                    {
                      className: t[0] == s ? 'js-opened' : '',
                      children: [
                        (0, i.jsxs)('a', {
                          href: '#',
                          onClick: () => l(s),
                          className: 'mn-has-sub '.concat(
                            e.subMenu.some((e) => e.links.some((e) => e.href.split('/')[1] == m.split('/')[1]))
                              ? 'active'
                              : '',
                          ),
                          children: [e.title, ' ', (0, i.jsx)('i', { className: 'mi-chevron-down' })],
                        }),
                        (0, i.jsx)('ul', {
                          className: 'mn-sub mn-has-multi '.concat(t[0] == s ? 'mobile-sub-active' : '', ' '),
                          children: e.subMenu.map((e, s) =>
                            (0, i.jsxs)(
                              'li',
                              {
                                className: 'mn-sub-multi',
                                children: [
                                  e.title && (0, i.jsx)('span', { className: 'mn-group-title', children: e.title }),
                                  (0, i.jsx)('ul', {
                                    children: e.links.map((e, s) =>
                                      (0, i.jsx)(
                                        'li',
                                        {
                                          children: (0, i.jsxs)(n.default, {
                                            className: m.split('/')[1] == e.href.split('/')[1] ? 'active' : '',
                                            href: e.href,
                                            children: [e.icon && (0, i.jsx)('i', { className: e.icon }), ' ', e.text],
                                          }),
                                        },
                                        s,
                                      ),
                                    ),
                                  }),
                                ],
                              },
                              s,
                            ),
                          ),
                        }),
                      ],
                    },
                    s,
                  ),
                ),
              s.slice(3, 5).map((e, s) => {
                var a;
                return (0, i.jsxs)(
                  'li',
                  {
                    className: t[0] == s + 3 ? 'js-opened' : '',
                    children: [
                      (0, i.jsxs)('a', {
                        onClick: () => l(s + 3),
                        href: '#',
                        className: 'mn-has-sub '.concat(
                          e.subItems.some((e) => e.links.some((e) => e.href.split('/')[1] == m.split('/')[1]))
                            ? 'active'
                            : (
                                null === (a = m.split('/')[1]) || void 0 === a
                                  ? void 0
                                  : a.includes('main-portfolio-lazyload')
                              )
                            ? 'active'
                            : '',
                        ),
                        children: [e.title, ' ', (0, i.jsx)('i', { className: 'mi-chevron-down' })],
                      }),
                      e.subItems &&
                        (0, i.jsxs)('ul', {
                          className: 'mn-sub  '.concat(t[0] == s + 3 ? 'mobile-sub-active' : '', ' '),
                          children: [
                            e.subItems.map((e, s) =>
                              (0, i.jsxs)(
                                'li',
                                {
                                  className: t[1] == s ? 'js-opened' : '',
                                  children: [
                                    (0, i.jsxs)('a', {
                                      href: '#',
                                      onClick: () => d(s),
                                      className: 'mn-has-sub '.concat(
                                        e.links.some((e) => e.href.split('/')[1] == m.split('/')[1]) ? 'active' : '',
                                      ),
                                      children: [
                                        e.title,
                                        ' ',
                                        (0, i.jsx)('i', { className: 'mi-chevron-right right' }),
                                      ],
                                    }),
                                    e.links &&
                                      (0, i.jsx)('ul', {
                                        className: 'mn-sub  '.concat(t[1] == s ? 'mobile-sub-active' : '', ' '),
                                        children: e.links.map((e, s) =>
                                          (0, i.jsx)(
                                            'li',
                                            {
                                              children: (0, i.jsx)(n.default, {
                                                className: m.split('/')[1] == e.href.split('/')[1] ? 'active' : '',
                                                href: e.href,
                                                children: e.label,
                                              }),
                                            },
                                            s,
                                          ),
                                        ),
                                      }),
                                  ],
                                },
                                s,
                              ),
                            ),
                            !s &&
                              (0, i.jsx)(i.Fragment, {
                                children: e.subItems[0].links[0].href.includes('-dark')
                                  ? (0, i.jsx)('li', {
                                      children: (0, i.jsx)(n.default, {
                                        className: m.split('/')[1].includes('main-portfolio-lazyload') ? 'active' : '',
                                        href: '/main-portfolio-lazyload-dark',
                                        children: 'Lazyload',
                                      }),
                                    })
                                  : (0, i.jsx)('li', {
                                      children: (0, i.jsx)(n.default, {
                                        className: m.split('/')[1].includes('main-portfolio-lazyload') ? 'active' : '',
                                        href: '/main-portfolio-lazyload',
                                        children: 'Lazyload',
                                      }),
                                    }),
                              }),
                          ],
                        }),
                    ],
                  },
                  s,
                );
              }),
            ],
          })
        );
      }
      var m = t(51710);
      function h(e) {
        let { links: s } = e;
        return (0, i.jsxs)('div', {
          className: 'main-nav-sub full-wrapper',
          children: [
            (0, i.jsx)('div', {
              className: 'nav-logo-wrap local-scroll',
              children: (0, i.jsxs)(n.default, {
                href: '/',
                className: 'logo',
                children: [
                  (0, i.jsx)(l.default, {
                    src: '/assets/images/logo-dark.svg',
                    alt: 'Your Company Logo',
                    width: 105,
                    height: 34,
                    className: 'light-mode-logo',
                  }),
                  (0, i.jsx)(l.default, {
                    src: '/assets/images/logo-white.svg',
                    alt: 'Your Company Logo',
                    width: 105,
                    height: 34,
                    className: 'dark-mode-logo',
                  }),
                ],
              }),
            }),
            (0, i.jsxs)('div', {
              onClick: a.H,
              className: 'mobile-nav',
              role: 'button',
              tabIndex: 0,
              children: [
                (0, i.jsx)('i', { className: 'mobile-nav-icon' }),
                (0, i.jsx)('span', { className: 'visually-hidden', children: 'Menu' }),
              ],
            }),
            (0, i.jsxs)('div', {
              className: 'inner-nav desktop-nav',
              children: [
                (0, i.jsx)('ul', { className: 'clearlist local-scroll', children: (0, i.jsx)(d, { links: s }) }),
                (0, i.jsxs)('ul', {
                  className: 'items-end clearlist',
                  children: [
                    (0, i.jsx)(m.Z, {}),
                    (0, i.jsx)('li', {
                      children: (0, i.jsx)(n.default, {
                        href: '/main-pages-contact-1',
                        className: 'opacity-1 no-hover',
                        children: (0, i.jsxs)('span', {
                          className: 'link-hover-anim underline',
                          'data-link-animate': 'y',
                          children: [
                            (0, i.jsx)('span', {
                              className: 'link-strong link-strong-unhovered',
                              children: "Let's work together",
                            }),
                            (0, i.jsx)('span', {
                              className: 'link-strong link-strong-hovered',
                              'aria-hidden': 'true',
                              children: "Let's work together",
                            }),
                          ],
                        }),
                      }),
                    }),
                  ],
                }),
              ],
            }),
          ],
        });
      }
    },
    51710: function (e, s, t) {
      'use strict';
      t.d(s, {
        Z: function () {
          return l;
        },
      });
      var i = t(57437),
        a = t(2265);
      function l() {
        let [e, s] = (0, a.useState)(!1),
          [t, l] = (0, a.useState)('En'),
          n = (0, a.useRef)(null),
          r = () => {
            s(!e);
          },
          c = (e) => {
            l(e), s(!1);
          };
        return (0, i.jsxs)('li', {
          className: 'languageSelect',
          children: [
            (0, i.jsxs)('a', {
              href: '#',
              className: 'mn-has-sub opacity-1',
              onClick: (e) => {
                e.preventDefault(), r();
              },
              children: [t, ' ', (0, i.jsx)('i', { className: 'mi-chevron-down' })],
            }),
            (0, i.jsxs)('ul', {
              className: 'mn-sub to-left '.concat(e ? 'open' : 'closed'),
              ref: n,
              children: [
                (0, i.jsx)('li', {
                  children: (0, i.jsx)('a', { href: '#', onClick: () => c('En'), children: 'English' }),
                }),
                (0, i.jsx)('li', {
                  children: (0, i.jsx)('a', { href: '#', onClick: () => c('Fr'), children: 'French' }),
                }),
                (0, i.jsx)('li', {
                  children: (0, i.jsx)('a', { href: '#', onClick: () => c('De'), children: 'German' }),
                }),
              ],
            }),
          ],
        });
      }
    },
    34446: function (e, s, t) {
      'use strict';
      t.d(s, {
        default: function () {
          return a;
        },
      });
      var i = t(57437);
      function a() {
        return (0, i.jsxs)('div', {
          className: 'container position-relative',
          children: [
            (0, i.jsxs)('div', {
              className: 'row',
              children: [
                (0, i.jsx)('div', {
                  className: 'col-lg-6',
                  children: (0, i.jsxs)('div', {
                    className: 'pe-lg-5',
                    children: [
                      (0, i.jsx)('h2', { className: 'h5', children: "Don't hesitate to reach out to us." }),
                      (0, i.jsx)('p', {
                        className: 'text-gray mb-0',
                        children:
                          'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur finibus urna, quis facilisis tortor. Sed imperdiet sed massa sed consequat. Vestibulum vehicula commodo nibh sit amet sodales. Nunc a neque rutrum mi convallis rhoncus sodales at augue. Donec egestas ultrices ullamcorper.',
                      }),
                    ],
                  }),
                }),
                (0, i.jsx)('div', {
                  className: 'col-lg-6',
                  children: (0, i.jsxs)('div', {
                    className: 'row mb-60 mb-sm-50',
                    children: [
                      (0, i.jsx)('div', {
                        className: 'col-sm-6 mb-xs-30 d-flex align-items-stretch',
                        children: (0, i.jsxs)('div', {
                          className: 'alt-features-item border-left mt-0 wow fadeScaleIn',
                          'data-wow-delay': '.3s',
                          children: [
                            (0, i.jsxs)('div', {
                              className: 'alt-features-icon',
                              children: [
                                (0, i.jsx)('svg', {
                                  width: 24,
                                  height: 24,
                                  viewBox: '0 0 24 24',
                                  fill: 'currentColor',
                                  'aria-hidden': 'true',
                                  xmlns: 'http://www.w3.org/2000/svg',
                                  fillRule: 'evenodd',
                                  clipRule: 'evenodd',
                                  children: (0, i.jsx)('path', {
                                    d:
                                      'M24 21h-24v-18h24v18zm-23-16.477v15.477h22v-15.477l-10.999 10-11.001-10zm21.089-.523h-20.176l10.088 9.171 10.088-9.171z',
                                  }),
                                }),
                                (0, i.jsx)('div', {
                                  className: 'alt-features-icon-s',
                                  children: (0, i.jsx)('svg', {
                                    xmlns: 'http://www.w3.org/2000/svg',
                                    width: 24,
                                    height: 24,
                                    viewBox: '0 0 24 24',
                                    fill: 'currentColor',
                                    'aria-hidden': 'true',
                                    children: (0, i.jsx)('path', {
                                      d:
                                        'M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm3.445 17.827c-3.684 1.684-9.401-9.43-5.8-11.308l1.053-.519 1.746 3.409-1.042.513c-1.095.587 1.185 5.04 2.305 4.497l1.032-.505 1.76 3.397-1.054.516z',
                                    }),
                                  }),
                                }),
                              ],
                            }),
                            (0, i.jsx)('h4', { className: 'alt-features-title', children: 'Say hello' }),
                            (0, i.jsxs)('div', {
                              className: 'alt-features-descr clearlinks',
                              children: [
                                (0, i.jsx)('div', {
                                  children: (0, i.jsx)('a', {
                                    href: 'mailto:ibthemes21@gmail.com',
                                    children: 'ibthemes21@gmail.com',
                                  }),
                                }),
                                (0, i.jsx)('div', { children: '+1 837 652 8800' }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      (0, i.jsx)('div', {
                        className: 'col-sm-6 d-flex align-items-stretch',
                        children: (0, i.jsxs)('div', {
                          className: 'alt-features-item border-left mt-0 wow fadeScaleIn',
                          'data-wow-delay': '.5s',
                          children: [
                            (0, i.jsx)('div', {
                              className: 'alt-features-icon',
                              children: (0, i.jsx)('svg', {
                                width: 24,
                                height: 24,
                                viewBox: '0 0 24 24',
                                fill: 'currentColor',
                                'aria-hidden': 'true',
                                xmlns: 'http://www.w3.org/2000/svg',
                                fillRule: 'evenodd',
                                clipRule: 'evenodd',
                                children: (0, i.jsx)('path', {
                                  d:
                                    'M12 10c-1.104 0-2-.896-2-2s.896-2 2-2 2 .896 2 2-.896 2-2 2m0-5c-1.657 0-3 1.343-3 3s1.343 3 3 3 3-1.343 3-3-1.343-3-3-3m-7 2.602c0-3.517 3.271-6.602 7-6.602s7 3.085 7 6.602c0 3.455-2.563 7.543-7 14.527-4.489-7.073-7-11.072-7-14.527m7-7.602c-4.198 0-8 3.403-8 7.602 0 4.198 3.469 9.21 8 16.398 4.531-7.188 8-12.2 8-16.398 0-4.199-3.801-7.602-8-7.602',
                                }),
                              }),
                            }),
                            (0, i.jsx)('h4', { className: 'alt-features-title', children: 'Location' }),
                            (0, i.jsx)('div', {
                              className: 'alt-features-descr',
                              children: '123 King Street, London W6 9JG, United Kingdom',
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                }),
              ],
            }),
            (0, i.jsxs)('div', {
              className: 'row wow fadeInUp',
              'data-wow-delay': '0.5s',
              children: [
                (0, i.jsx)('div', {
                  className: 'col-md-6 mb-sm-50',
                  children: (0, i.jsxs)('form', {
                    onSubmit: (e) => e.preventDefault(),
                    className: 'form contact-form pe-lg-5',
                    id: 'contact_form',
                    children: [
                      (0, i.jsxs)('div', {
                        className: 'row',
                        children: [
                          (0, i.jsx)('div', {
                            className: 'col-lg-6',
                            children: (0, i.jsxs)('div', {
                              className: 'form-group',
                              children: [
                                (0, i.jsx)('label', { htmlFor: 'name', children: 'Name' }),
                                (0, i.jsx)('input', {
                                  type: 'text',
                                  name: 'name',
                                  id: 'name',
                                  className: 'input-lg round form-control',
                                  placeholder: 'Enter your name',
                                  pattern: '.{3,100}',
                                  required: !0,
                                  'aria-required': 'true',
                                }),
                              ],
                            }),
                          }),
                          (0, i.jsx)('div', {
                            className: 'col-lg-6',
                            children: (0, i.jsxs)('div', {
                              className: 'form-group',
                              children: [
                                (0, i.jsx)('label', { htmlFor: 'email', children: 'Email' }),
                                (0, i.jsx)('input', {
                                  type: 'email',
                                  name: 'email',
                                  id: 'email',
                                  className: 'input-lg round form-control',
                                  placeholder: 'Enter your email',
                                  pattern: '.{5,100}',
                                  required: !0,
                                  'aria-required': 'true',
                                }),
                              ],
                            }),
                          }),
                        ],
                      }),
                      (0, i.jsxs)('div', {
                        className: 'form-group',
                        children: [
                          (0, i.jsx)('label', { htmlFor: 'message', children: 'Message' }),
                          (0, i.jsx)('textarea', {
                            name: 'message',
                            id: 'message',
                            className: 'input-lg round form-control',
                            style: { height: 130 },
                            placeholder: 'Enter your message',
                            defaultValue: '',
                            required: !0,
                          }),
                        ],
                      }),
                      (0, i.jsxs)('div', {
                        className: 'row',
                        children: [
                          (0, i.jsx)('div', {
                            className: 'col-lg-5',
                            children: (0, i.jsx)('div', {
                              className: 'pt-20',
                              children: (0, i.jsx)('button', {
                                className: 'submit_btn btn btn-mod btn-white btn-large btn-round btn-hover-anim',
                                id: 'submit_btn',
                                'aria-controls': 'result',
                                children: (0, i.jsx)('span', { children: 'Send Message' }),
                              }),
                            }),
                          }),
                          (0, i.jsx)('div', {
                            className: 'col-lg-7',
                            children: (0, i.jsxs)('div', {
                              className: 'form-tip pt-20 pt-sm-0 mt-sm-20',
                              children: [
                                (0, i.jsx)('i', { className: 'icon-info size-16' }),
                                'All the fields are required. By sending the form you agree to the ',
                                (0, i.jsx)('a', { href: '#', children: 'Terms & Conditions' }),
                                ' and',
                                ' ',
                                (0, i.jsx)('a', { href: '#', children: 'Privacy Policy' }),
                                '.',
                              ],
                            }),
                          }),
                        ],
                      }),
                      (0, i.jsx)('div', { id: 'result', role: 'region', 'aria-live': 'polite', 'aria-atomic': 'true' }),
                    ],
                  }),
                }),
                (0, i.jsx)('div', {
                  className: 'col-md-6 d-flex align-items-stretch',
                  children: (0, i.jsx)('div', {
                    className: 'map-boxed',
                    children: (0, i.jsx)('iframe', {
                      src:
                        'https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3071.5318265717196!2d-75.60465104752062!3d39.660249785873326!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c703f3cdadbfdb%3A0x80d20252268fc006!2zMjQ1IFF1aWdsZXkgQmx2ZCBzdGUgaywgTmV3IENhc3RsZSwgREUgMTk3MjAsINCh0L_QvtC70YPRh9C10L3RliDQqNGC0LDRgtC4INCQ0LzQtdGA0LjQutC4!5e0!3m2!1suk!2sua!4v1662469609333!5m2!1suk!2sua',
                      width: 600,
                      height: 450,
                      style: { border: 0 },
                      allowFullScreen: '',
                      loading: 'lazy',
                      referrerPolicy: 'no-referrer-when-downgrade',
                    }),
                  }),
                }),
              ],
            }),
          ],
        });
      }
    },
    67768: function (e, s, t) {
      'use strict';
      t.d(s, {
        M0: function () {
          return l;
        },
        _f: function () {
          return i;
        },
        nR: function () {
          return a;
        },
      });
      let i = [
          {
            id: 1,
            question: '01. Discussion',
            answer:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit quam lectus, facilisis auctor, ultrices ut, elementum vulputate, nunc.',
          },
          {
            id: 2,
            question: '02. Design',
            answer:
              'Donec nec justo eget felis facilisis fermentum. Aliquam porttitor mauris sit amet dignissim pellentesque felis.',
          },
          {
            id: 3,
            question: '03. Development',
            answer:
              'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Phasellus hendrerit. Pellentesque aliquet nibh nec urna.',
          },
          {
            id: 4,
            question: '04. Production',
            answer:
              'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Phasellus hendrerit. Pellentesque aliquet nibh nec urna.',
          },
        ],
        a = [
          {
            id: 1,
            question: 'What do you mean by an End Product?',
            answer:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vehicula porttitor rutrum. Ut laoreet sodales rutrum. Ut eget tristique nibh. Cras mattis est eget lacus dignissim, non consectetur velit pellentesque. Ut sit amet placerat eros, id gravida arcu. Sed felis purus, tempor ac vestibulum nec, consectetur at purus.',
          },
          {
            id: 2,
            question: 'Where do I find my Purchase or License code?',
            answer:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vehicula porttitor rutrum. Ut laoreet sodales rutrum. Ut eget tristique nibh. Cras mattis est eget lacus dignissim, non consectetur velit pellentesque. Ut sit amet placerat eros, id gravida arcu. Sed felis purus, tempor ac vestibulum nec, consectetur at purus.',
          },
          {
            id: 3,
            question: 'Do I need to buy a licence for each site?',
            answer:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vehicula porttitor rutrum. Ut laoreet sodales rutrum. Ut eget tristique nibh. Cras mattis est eget lacus dignissim, non consectetur velit pellentesque. Ut sit amet placerat eros, id gravida arcu. Sed felis purus, tempor ac vestibulum nec, consectetur at purus.',
          },
          {
            id: 4,
            question: 'Is my license transferable?',
            answer:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vehicula porttitor rutrum. Ut laoreet sodales rutrum. Ut eget tristique nibh. Cras mattis est eget lacus dignissim, non consectetur velit pellentesque. Ut sit amet placerat eros, id gravida arcu. Sed felis purus, tempor ac vestibulum nec, consectetur at purus.',
          },
        ],
        l = [
          {
            question: 'Our Story',
            answer:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec\n            condimentum, mauris a bibendum cursus, risus quam venenatis ipsum,\n            in facilisis tellus lacus ac augue. Fusce placerat condimentum\n            luctus. Pellentesque venenatis lacus eu ex sollicitudin maximus.\n            Class aptent taciti sociosqu ad litora torquent per conubia nostra,\n            per inceptos himenaeos. Vestibulum rhoncus eros vitae enim lobortis\n            cursus. Suspendisse potenti. Ut sed tortor ut dolor consequat congue\n            a lacinia ante. Phasellus vel urna eu lacus luctus luctus vitae quis',
          },
          {
            question: 'Our Mission',
            answer:
              'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec\n            condimentum, mauris a bibendum cursus, risus quam venenatis ipsum,\n            in facilisis tellus lacus ac augue. Fusce placerat condimentum\n            luctus. Pellentesque venenatis lacus eu ex sollicitudin maximus.\n            Class aptent taciti sociosqu ad litora torquent per conubia nostra,\n            per inceptos himenaeos. Vestibulum rhoncus eros vitae enim lobortis\n            cursus. Suspendisse potenti. Ut sed tortor ut dolor consequat congue\n            a lacinia ante. Phasellus vel urna eu lacus luctus luctus vitae quis',
          },
        ];
    },
    16463: function (e, s, t) {
      'use strict';
      var i = t(71169);
      t.o(i, 'usePathname') &&
        t.d(s, {
          usePathname: function () {
            return i.usePathname;
          },
        });
    },
    36792: function (e, s, t) {
      'use strict';
      function i() {
        var e = document.querySelector('.mobile-nav'),
          s = document.querySelector('.desktop-nav');
        e.setAttribute('aria-expanded', 'false'),
          document.querySelector('.main-nav') &&
            (document.querySelector('.desktop-nav > ul').style.maxHeight =
              window.innerHeight - document.querySelector('.main-nav').offsetHeight - 20 + 'px'),
          window.innerWidth <= 1024
            ? (document.querySelector('.main-nav').classList.add('mobile-on'),
              e.classList.contains('active') || (s.style.display = 'none'))
            : window.innerWidth > 1024 &&
              (document.querySelector('.main-nav').classList.remove('mobile-on'), (s.style.display = 'block'));
      }
      t.d(s, {
        Y: function () {
          return i;
        },
      });
    },
    89108: function (e, s, t) {
      'use strict';
      t.d(s, {
        k: function () {
          return i;
        },
      });
      let i = () => {
        document.querySelectorAll('a[href^="#"]').forEach((e) => {
          e.href &&
            '#' != e.href &&
            !e.hasAttribute('data-bs-toggle') &&
            e.addEventListener('click', (s) => {
              s.preventDefault(), console.log('clicle');
              let t = e.href.split('#')[1],
                i = document.getElementById(t);
              if (i) {
                let e = i.getBoundingClientRect().top + window.pageYOffset + 70;
                window.scrollTo({ top: e, behavior: 'smooth' });
              }
            });
        });
      };
    },
    7509: function (e, s, t) {
      'use strict';
      t.d(s, {
        H: function () {
          return i;
        },
        a: function () {
          return a;
        },
      });
      let i = () => {
          var e = document.querySelector('.mobile-nav'),
            s = document.querySelector('.desktop-nav');
          s.classList.contains('js-opened')
            ? ((s.style.maxHeight = '0px'), s.classList.remove('js-opened'), e.classList.remove('active'))
            : ((s.style.maxHeight = 'calc(100vh - 60px)'), s.classList.add('js-opened'), e.classList.add('active'));
        },
        a = () => {
          var e = document.querySelector('.mobile-nav'),
            s = document.querySelector('.desktop-nav');
          s.classList.contains('js-opened') &&
            ((s.style.maxHeight = '0px'), s.classList.remove('js-opened'), e.classList.remove('active'));
        };
    },
  },
]);
