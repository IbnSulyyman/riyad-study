import { tw } from 'twind';
import { useState } from 'react';
import Quote from '@/constants/svg/quote.svg';

const socialProofs = [
  {
    name: `Aisha Abdullahi`,
    country: `Nigeria`,
    image: `/images/student-1.webp`,
    text: `Riyad Agency helped me gain admission into Cairo University. The process was so smooth — from document preparation to final acceptance. I couldn’t have done it without their support!`,
  },
  {
    name: `Mohamed Ali`,
    country: `Sudan`,
    image: `/images/student-2.webp`,
    text: `Studying in Egypt was my dream, but I didn’t know where to start. Riyad Agency guided me through scholarships, applications, and even helped me find accommodation near my faculty.`,
  },
  {
    name: `Fatima Khan`,
    country: `Pakistan`,
    image: `/images/student-3.webp`,
    text: `Thanks to Riyad Agency, I’m now studying Medicine at Al-Azhar University. They made every step — from visa to arrival — easy and stress-free. Their team really cares about students.`,
  },
  {
    name: `David Johnson`,
    country: `Ghana`,
    image: `/images/student-4.webp`,
    text: `What stood out for me was how organized and transparent they were. Riyad Agency gave me clear updates and made the admission process to Ain Shams University effortless.`,
  },
];

const SocialProof = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((currentIndex + 1) % socialProofs.length);
  const previous = () => setCurrentIndex((currentIndex - 1 + socialProofs.length) % socialProofs.length);

  return (
    <div className={tw(`container mx-auto my-16 px-4`)}>
      <div className={tw(`max-w-4xl mx-auto bg-white rounded-3xl shadow-lg p-8 relative`)}>
        <Quote className={tw(`w-16 absolute top-8 left-8 text-indigo-100`)} />
        <p className={tw(`text-gray-700 text-lg leading-relaxed pt-12 pb-6`)}>“{socialProofs[currentIndex].text}”</p>

        <div className={tw(`flex items-center justify-between mt-4`)}>
          <div className={tw(`flex items-center`)}>
            <img
              src={socialProofs[currentIndex].image}
              alt={socialProofs[currentIndex].name}
              className={tw(`h-14 w-14 rounded-full object-cover border-2 border-indigo-500`)}
            />
            <div className={tw(`ml-3`)}>
              <p className={tw(`font-semibold text-gray-900 text-base`)}>{socialProofs[currentIndex].name}</p>
              <p className={tw(`text-gray-500 text-sm`)}>Student from {socialProofs[currentIndex].country}</p>
            </div>
          </div>

          <div className={tw(`flex gap-4`)}>
            <button
              onClick={previous}
              aria-label="Previous testimonial"
              className={tw(`p-2 bg-gray-100 rounded-full hover:bg-indigo-100 transition`)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="#4F46E5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="15 6 9 12 15 18" />
              </svg>
            </button>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className={tw(`p-2 bg-gray-100 rounded-full hover:bg-indigo-100 transition`)}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="#4F46E5"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 6 15 12 9 18" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialProof;
