import { Link } from 'react-router-dom';
import { Title } from '@/components/Title/Title';
import { Header } from '@/components/Header/Header';
import { Contact } from '@/pages/Home/_components/Contact/Contact';
import { Footer } from '@/components/Footer/Footer';

type NotFoundViewProps = {
  isLoaded?: boolean;
  message?: string;
};

export function NotFoundView({
  isLoaded = true,
  message = 'お探しのページは、削除されたかURLが変更された可能性があります。',
}: NotFoundViewProps) {
  return (
    <div className="w-full min-h-screen bg-transparent flex flex-col justify-between">
      <div className="w-full">
        <div className="w-full px-4 md:px-8 xl:px-12">
          <Header isLoaded={isLoaded} />
        </div>

        <div className="w-full px-4 md:px-8 xl:px-12 py-12 md:py-48 flex flex-col items-start max-w-2xl">
          <Title Size="M" Title={"404\nNOT FOUND."} Text={message} />

          <div className="pl-1 pt-2">
            <Link
              to="/"
              className="group inline-flex items-center font-outfit text-xs font-bold tracking-widest text-black dark:text-[#F5F5F3] border-b border-black dark:border-[#F5F5F3] pb-1 uppercase transition-colors duration-300 hover:text-neutral-400 dark:hover:text-[#60a5fa] hover:border-neutral-400 dark:hover:border-[#60a5fa]"
            >
              BACK TO TOP
              <svg
                className="w-3 h-3 ml-2 transition-transform duration-300 transform group-hover:translate-x-0.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      <Contact />
      <Footer />
    </div>
  );
}
