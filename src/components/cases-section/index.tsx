import { tw } from 'twind';
import Particles from 'react-tsparticles';

const ParticleBg = () => (
  <Particles
    params={{
      particles: {
        number: {
          value: 400,
          density: {
            enable: true,
            value_area: 3000,
          },
        },
        line_linked: {
          enable: false,
        },
        move: {
          direction: `right`,
          speed: 0.3,
        },
        size: {
          value: 1,
        },
        opacity: {
          anim: {
            enable: true,
            speed: 0.5,
            opacity_min: 0.1,
          },
        },
      },
      interactivity: {
        events: {
          onclick: {
            enable: false,
          },
        },
      },
      retina_detect: true,
    }}
  />
);

const students = [
  {
    title: `Ahmed from Nigeria — now studying Medicine at Cairo University.`,
    image: `/images/student-1.webp`,
    alt: `Ahmed at Cairo University`,
  },
  {
    title: `Fatima from Ghana — got accepted into Al-Azhar with our admission guidance.`,
    image: `/images/student-2.webp`,
    alt: `Fatima at Al-Azhar University`,
  },
  {
    title: `John from Kenya — secured a scholarship at Ain Shams University through our assistance.`,
    image: `/images/student-3.webp`,
    alt: `John at Ain Shams University`,
  },
  {
    title: `Maryam from Uganda — now pursuing Pharmacy at Alexandria University.`,
    image: `/images/student-4.webp`,
    alt: `Maryam at Alexandria University`,
  },
  {
    title: `Samuel from Tanzania — enrolled in Engineering at Helwan University.`,
    image: `/images/student-5.webp`,
    alt: `Samuel at Helwan University`,
  },
  {
    title: `Aisha from Sudan — studying Islamic Studies at Al-Azhar, thanks to our support.`,
    image: `/images/student-6.webp`,
    alt: `Aisha at Al-Azhar University`,
  },
];

const SuccessStories = () => (
  <section>
    <div className={tw(`w-full min-h-screen bg-gray-900 relative`)}>
      <div className={tw(`absolute left-0 top-0 h-screen w-full overflow-hidden`)}>
        <ParticleBg />
      </div>
      <div className={tw(`max-w-7xl mx-4 lg:mx-auto pt-20 lg:pt-40`)}>
        <h1 className={tw(`text-white text-4xl lg:text-7xl font-bold text-center`)}>
          Success Stories from Students in Egypt
        </h1>
        <p className={tw(`text-white text-gray-400 text-center text-xl mt-12`)}>
          Real students, real achievements — see how we helped them reach their academic goals.
        </p>
        <div className={tw(`mx-auto pt-24`)}>
          <div className={tw(`w-full flex flex-wrap justify-around`)}>
            {students.map((student) => (
              <div
                key={student.title}
                className={tw(
                  `xl:w-1/3 sm:w-5/12 sm:max-w-xs relative mb-32 lg:mb-20
                  xl:max-w-sm lg:w-1/2 w-11/12 mx-auto sm:mx-0 cursor-pointer hover:scale-105 transition-transform duration-300`,
                )}
              >
                <div className={tw(`h-64 z-20`)}>
                  <img
                    src={student.image}
                    alt={student.alt}
                    className={tw(`h-full w-full object-cover overflow-hidden rounded`)}
                    width={400}
                    height={300}
                  />
                </div>
                <div className={tw(`p-4 shadow-lg w-full mx-auto -mt-8 bg-white rounded-b z-30 relative`)}>
                  <p className={tw(`uppercase text-sm text-gray-700 text-center pb-1`)}>Student Journey</p>
                  <p className={tw(`text-gray-500 text-center pb-1 text-sm`)}>{student.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default SuccessStories;
