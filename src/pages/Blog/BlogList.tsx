import { useEffect, useState } from 'react';
import { Title } from '@/components/Title/Title';
import { Header } from '@/components/Header/Header';
import { Contact } from '@/pages/Home/_components/Contact/Contact';
import { Footer } from '@/components/Footer/Footer';
import { BlogListSection } from '@/components/BlogListSection/BlogListSection';

export function BlogList() {
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="w-full min-h-screen bg-transparent flex flex-col justify-between">
      <div className="w-full">
        <div className="w-full px-2 sm:px-4 pt-4">
          <Header />
        </div>

        <div
          className={`w-full px-4 md:px-8 xl:px-12 py-16 md:py-24 transition-opacity ease-in-out duration-700 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-full flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">
            <div className="w-full lg:w-4/12 lg:sticky lg:top-8">
              <Title
                size="L"
                title="BLOG."
                titleLanguage="EN"
                text="最新の投稿一覧"
              />
            </div>

            <div className="w-full lg:w-8/12">
              <BlogListSection maxHeight={520} />
            </div>
          </div>
        </div>
      </div>

      <Contact />
      <Footer />
    </div>
  );
}
