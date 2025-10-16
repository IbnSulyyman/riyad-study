import { tw } from 'twind';
import Check from '@/constants/svg/check.svg';

const WhyyouSection = () => (
  <section className={tw(`bg-white pb-6`)}>
    <div className={tw(`max-w-7xl mx-auto p-4 sm:p-6 lg:p-8`)}>
      <div className={tw(`container mx-auto px-6 p-6 bg-white`)}>
        <div className={tw(`mb-16 text-center`)}>
          <h4 className={tw(`text-base text-indigo-600 font-semibold tracking-wide uppercase`)}>Why Study in Egypt</h4>
          <p className={tw(`mt-2 text-5xl lg:text-7xl font-bold tracking-tight text-gray-900`)}>
            Discover opportunities that make Egypt a global education hub
          </p>
        </div>
        <div className={tw(`flex flex-wrap my-12`)}>
          <div className={tw(`w-full border-b md:w-1/2 md:border-r lg:w-1/3 p-8`)}>
            <div className={tw(`flex items-center mb-6`)}>
              <Check width={20} height={20} fill="currentColor" className={tw(`h-6 w-6 text-indigo-500`)} />
              <div className={tw(`ml-4 text-xl`)}>World-Class Universities</div>
            </div>
            <p className={tw(`leading-loose text-gray-500`)}>
              Egypt is home to some of Africa and the Middle East’s most respected universities, offering quality
              education and internationally recognized degrees.
            </p>
          </div>
          <div className={tw(`w-full border-b md:w-1/2 lg:w-1/3 lg:border-r p-8`)}>
            <div className={tw(`flex items-center mb-6`)}>
              <Check width={20} height={20} fill="currentColor" className={tw(`h-6 w-6 text-indigo-500`)} />
              <div className={tw(`ml-4 text-xl`)}>Affordable Tuition & Living</div>
            </div>
            <p className={tw(`leading-loose text-gray-500`)}>
              Studying in Egypt is cost-effective — enjoy high-quality education, affordable housing, and reasonable
              living expenses compared to other destinations.
            </p>
          </div>
          <div className={tw(`w-full border-b md:w-1/2 md:border-r lg:w-1/3 lg:border-r-0 p-8`)}>
            <div className="flex items-center mb-6">
              <Check width={20} height={20} fill="currentColor" className={tw(`h-6 w-6 text-indigo-500`)} />
              <div className={tw(`ml-4 text-xl`)}>Rich Cultural Experience</div>
            </div>
            <p className={tw(`leading-loose text-gray-500`)}>
              Immerse yourself in Egypt’s deep history, vibrant culture, and welcoming community — an inspiring
              environment for learning and growth.
            </p>
          </div>
          <div className={tw(`w-full border-b md:w-1/2 lg:w-1/3 lg:border-r lg:border-b-0 p-8`)}>
            <div className={tw(`flex items-center mb-6`)}>
              <Check width={20} height={20} fill="currentColor" className={tw(`h-6 w-6 text-indigo-500`)} />
              <div className={tw(`ml-4 text-xl`)}>Strategic Location</div>
            </div>
            <p className={tw(`leading-loose text-gray-500`)}>
              Located at the crossroads of Africa, the Middle East, and Europe — Egypt provides easy access to regional
              and international opportunities.
            </p>
          </div>
          <div className={tw(`w-full border-b md:w-1/2 md:border-r md:border-b-0 lg:w-1/3 lg:border-b-0 p-8`)}>
            <div className={tw(`flex items-center mb-6`)}>
              <Check width={20} height={20} fill="currentColor" className={tw(`h-6 w-6 text-indigo-500`)} />
              <div className={tw(`ml-4 text-xl`)}>Diverse Academic Programs</div>
            </div>
            <p className={tw(`leading-loose text-gray-500`)}>
              Choose from hundreds of programs in Medicine, Engineering, Business, Islamic Studies, and more — all
              taught by expert faculty.
            </p>
          </div>
          <div className={tw(`w-full md:w-1/2 lg:w-1/3 p-8`)}>
            <div className={tw(`flex items-center mb-6`)}>
              <Check width={20} height={20} fill="currentColor" className={tw(`h-6 w-6 text-indigo-500`)} />
              <div className={tw(`ml-4 text-xl`)}>24/7 Student Support</div>
            </div>
            <p className={tw(`leading-loose text-gray-500`)}>
              With Riyad Agency, you’re never alone — our team offers round-the-clock assistance from admission to
              graduation and beyond.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default WhyyouSection;
