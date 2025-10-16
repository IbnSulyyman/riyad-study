import { useState, useEffect, useRef } from 'react';
import { tw } from 'twind';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Ahmed Musa – Real Estate Client',
    video: '/videos/video.mp4',
    quote:
      'Riyad Agency made buying my apartment in Cairo fast and stress-free. Their team handled everything professionally.',
  },
  {
    id: 2,
    name: 'Fatima Noor – Travel Client',
    video: '/videos/travel-client.mp4',
    quote: 'From visa assistance to flight booking, Riyad Travel made my Umrah trip smooth and memorable.',
  },
  {
    id: 3,
    name: 'Ibrahim Qassim – Study in Egypt Client',
    video: '/videos/study-client.mp4',
    quote:
      'Riyad Agency guided me through every step of my admission process. I’m now studying at Al-Azhar University!',
  },
];

const VideoSection = () => {
  const [current, setCurrent] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const nextSlide = () => setCurrent((current + 1) % testimonials.length);
  const prevSlide = () => setCurrent((current - 1 + testimonials.length) % testimonials.length);

  // Auto play video whenever slide changes
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.currentTime = 0;
      video.play().catch(() => console.warn('Autoplay blocked until user interacts.'));
    }
  }, [current]);

  // Re-enable play when sound is toggled
  useEffect(() => {
    const video = videoRef.current;
    if (video && soundEnabled) video.play();
  }, [soundEnabled]);

  return (
    <section className={tw(`bg-gradient-to-b from-gray-50 to-white py-20 shadow-inner`)}>
      <div className={tw(`max-w-6xl mx-auto px-4 text-center`)}>
        <h2 className={tw(`text-indigo-600 font-semibold uppercase tracking-wide`)}>Testimonials</h2>
        <p className={tw(`mt-2 text-4xl font-bold text-gray-900`)}>Hear from Our Happy Clients</p>
        <p className={tw(`mt-3 text-gray-600 max-w-2xl mx-auto`)}>
          Real stories from students, travelers, and property owners who trusted Riyad Agency.
        </p>

        <div className={tw(`relative mt-12`)}>
          <div className={tw(`overflow-hidden rounded-2xl shadow-xl`)}>
            <video
              ref={videoRef}
              key={testimonials[current].id}
              src={testimonials[current].video}
              controls
              autoPlay
              muted={!soundEnabled}
              onEnded={nextSlide}
              className={tw(`w-full h-96 object-cover`)}
            ></video>
          </div>

          <p className={tw(`mt-6 text-lg italic text-gray-700 max-w-2xl mx-auto`)}>"{testimonials[current].quote}"</p>
          <p className={tw(`text-sm text-gray-500 mt-2`)}>— {testimonials[current].name}</p>

          <div className={tw(`flex justify-center mt-8 gap-4`)}>
            <button onClick={prevSlide} className={tw(`p-3 bg-white rounded-full shadow hover:bg-gray-100 transition`)}>
              <ChevronLeft className={tw(`w-6 h-6 text-gray-600`)} />
            </button>
            <button onClick={nextSlide} className={tw(`p-3 bg-white rounded-full shadow hover:bg-gray-100 transition`)}>
              <ChevronRight className={tw(`w-6 h-6 text-gray-600`)} />
            </button>
          </div>

          {!soundEnabled && (
            <button
              onClick={() => setSoundEnabled(true)}
              className={tw(
                `mt-10 px-6 py-3 bg-indigo-600 text-white rounded-full font-medium shadow-lg hover:bg-indigo-700 transition`,
              )}
            >
              🔊 Enable Sound
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default VideoSection;
