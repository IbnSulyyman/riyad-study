// data.js

const showcaseSection = {
  type: 'section',
  className: 'full-wrapper mt-n90',
  children: {
    type: 'div',
    className: 'section-showcases',
    children: {
      type: 'div',
      className: 'section-showcases-container',
      children: [
        // Column 1 - Narrow, Fast scroll (speed 2.25)
        {
          type: 'div',
          className: 'section-showcases-column',
          attributes: {
            'data-rellax-y': '',
            'data-rellax-speed': '2.25',
            'data-rellax-percentage': '0',
          },
          children: [
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/travel01.jpg',
                  width: 320,
                  height: 369,
                  alt: 'Image Description',
                },
              },
            },
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/estate01.jpg',
                  width: 320,
                  height: 369,
                  alt: 'Image Description',
                },
              },
            },
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/study01.jpg',
                  width: 320,
                  height: 369,
                  alt: 'Image Description',
                },
              },
            },
          ],
        },

        // Column 2 - Tall, Slow scroll (speed 0.8)
        {
          type: 'div',
          className: 'section-showcases-column',
          attributes: {
            'data-rellax-y': '',
            'data-rellax-speed': '0.8',
            'data-rellax-percentage': '0',
          },
          children: [
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/travel02.jpg',
                  width: 640,
                  height: 1052,
                  alt: 'Image Description',
                },
              },
            },
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/estate02.jpg',
                  width: 640,
                  height: 1052,
                  alt: 'Image Description',
                },
              },
            },
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/study02.jpg',
                  width: 640,
                  height: 1052,
                  alt: 'Image Description',
                },
              },
            },
          ],
        },

        // Column 3 - Wide/Short, Fast scroll (speed 2.25, offset 0.02)
        {
          type: 'div',
          className: 'section-showcases-column',
          attributes: {
            'data-rellax-y': '',
            'data-rellax-speed': '2.25',
            'data-rellax-percentage': '0.02',
          },
          children: [
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/travel03.jpg',
                  width: 640,
                  height: 370,
                  alt: 'Image Description',
                },
              },
            },
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/estate03.jpg',
                  width: 640,
                  height: 370,
                  alt: 'Image Description',
                },
              },
            },
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/study03.jpg',
                  width: 640,
                  height: 370,
                  alt: 'Image Description',
                },
              },
            },
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/travel04.jpg',
                  width: 640,
                  height: 370,
                  alt: 'Image Description',
                },
              },
            },
          ],
        },

        // Column 4 - Tall, Slow scroll (speed 0.8)
        {
          type: 'div',
          className: 'section-showcases-column',
          attributes: {
            'data-rellax-y': '',
            'data-rellax-speed': '0.8',
            'data-rellax-percentage': '0',
          },
          children: [
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/estate04.jpg',
                  width: 640,
                  height: 1051,
                  alt: 'Image Description',
                },
              },
            },
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/study04.jpg',
                  width: 640,
                  height: 1051,
                  alt: 'Image Description',
                },
              },
            },
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/travel05.jpg',
                  width: 640,
                  height: 1051,
                  alt: 'Image Description',
                },
              },
            },
          ],
        },

        // Column 5 - Narrow, Fast scroll (speed 2.25)
        {
          type: 'div',
          className: 'section-showcases-column',
          attributes: {
            'data-rellax-y': '',
            'data-rellax-speed': '2.25',
            'data-rellax-percentage': '0',
          },
          children: [
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/estate05.jpg',
                  width: 320,
                  height: 370,
                  alt: 'Image Description',
                },
              },
            },
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/study05.jpg',
                  width: 320,
                  height: 370,
                  alt: 'Image Description',
                },
              },
            },
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/travel01.jpg',
                  width: 320,
                  height: 370,
                  alt: 'Image Description',
                },
              },
            },
            {
              type: 'div',
              className: 'section-showcases-item',
              children: {
                type: 'Image',
                props: {
                  src: '/assets/images/estate01.jpg',
                  width: 320,
                  height: 370,
                  alt: 'Image Description',
                },
              },
            },
          ],
        },
      ],
    },
  },
};
