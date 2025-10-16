import { tw, css } from 'twind/css';
import Button from '@/components/button';
import Netlify from '@/constants/svg/netlify.svg';
import Nike from '@/constants/svg/nike.svg';
import Figma from '@/constants/svg/figma.svg';
import Aws from '@/constants/svg/aws.svg';

const headerStyle = css`
  background-color: #ffffff;
  min-height: calc(100vh - 6rem);
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 50%;
    background-image: url('/egypt-flag.jpg');
    background-size: cover;
    background-position: center top;
    background-repeat: no-repeat;
    opacity: 0.08;
    filter: blur(2px);
    z-index: 0;
    pointer-events: none;
  }

  @keyframes slideInFromTop {
    0% {
      opacity: 0;
      transform: translateY(-30px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes fadeIn {
    0% {
      opacity: 0;
    }
    100% {
      opacity: 1;
    }
  }

  h1 {
    animation: slideInFromTop 0.8s ease-out;
  }

  p {
    animation: slideInFromTop 1s ease-out 0.2s backwards;
  }

  button {
    animation: slideInFromTop 1.2s ease-out 0.4s backwards;
  }

  .logos {
    animation: fadeIn 1s ease-out 0.6s backwards;
  }
`;

const Header = () => (
  <header className={tw(headerStyle)}>
    <div className={tw(`max-w-4xl mx-auto py-16 px-14 sm:px-6 lg:px-8`)}>
      <h1
        className={tw(`font-sans font-bold text-4xl md:text-5xl lg:text-8xl text-center leading-snug`)}
        style={{ color: '#200309' }}
      >
        Your Gateway to Studying in Egypt Starts Here
      </h1>

      <div className={tw(`max-w-xl mx-auto`)}>
        <p className={tw(`mt-10 text-gray-500 text-center text-xxl lg:text-3xl`)}>
          Unlock educational opportunities at top Egyptian universities. From admissions guidance to scholarship advice,
          accommodation support, and airport pickup. <br /> Riyad Agency makes your study journey seamless and
          stress-free.
        </p>
      </div>
      <div className={tw(`mt-10 flex justify-center items-center w-full mx-auto`)}>
        <Button primary onClick={() => (window.location.href = '/landing/contact/index.html')}>
          Contact Us
        </Button>
      </div>
    </div>
    <div className={tw(`flex justify-center w-full`)}>
      <div className={tw(`mt-4 w-full`)}>
        <p className={tw(`font-mono uppercase text-center font-medium text-sm text-gray-600`)}>These folks get it</p>
        <div className={tw(`flex items-center justify-center mx-auto flex-wrap`)}>
          <Aws className={tw(`m-12 mb-8`)} width={120} />
          <Netlify className={tw(`m-12`)} width={140} />
          <Nike className={tw(`m-12`)} width={140} />
          <Figma className={tw(`m-12`)} width={140} />
        </div>
      </div>
    </div>
  </header>
);

export default Header;
