import { Link } from 'react-router-dom';
import { Title } from '@/components/Title/Title';
import { Header } from '@/components/Header/Header';
import { Contact } from '@/pages/Home/_components/Contact/Contact';
import { Footer } from '@/components/Footer/Footer';

type NotFoundViewProps = {
  message?: string;
};

export function NotFoundView({
  message = 'お探しのページは、削除されたかURLが変更された可能性があります。',
}: NotFoundViewProps) {
  return (
    <div className="w-full min-h-screen bg-transparent flex flex-col justify-between">
      <div className="w-full">
        <div className="w-full px-2 sm:px-4 pt-4">
          <Header />
        </div>

        <div className="w-full px-4 md:px-8 xl:px-12 py-12 md:py-48 flex flex-col items-start max-w-2xl">
          <Title size="M" title={"404\nNOT FOUND."} text={message} buttonText='BACK TO TOP' link='/' />
        </div>
      </div>

      <Contact />
      <Footer />
    </div>
  );
}
