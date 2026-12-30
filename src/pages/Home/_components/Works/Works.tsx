import type { WorksContent } from '@/types/works';
import { client } from '@/libs/microcms';
import { Title } from '@/components/Title/Title';
import { CustomSwiper } from '@/components/CustomSwiper/CustomSwiper';
import { useEffect, useState } from 'react';
import { Loading } from '@/components/Loading/Loading';

interface WorksProps {
  excludeId?: string;
  title?: string;
  text?: string;
  buttonText?: string;
  link?: string;
}

export function Works({
  excludeId,
  title = 'SELECTED\nWORKS.',
  text = '制作したプロジェクトの一部をご紹介します。',
  buttonText = 'VIEW MY WORKS',
  link,
}: WorksProps) {
  const [works, setWorks] = useState<WorksContent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client
      .get({
        endpoint: 'works',
        queries: {
          orders: 'customOrder',
          limit: 10,
        },
      })
      .then((res: { contents: WorksContent[] }) => {
        setWorks(res.contents);
      })
      .catch((err: unknown) => {
        console.error('実績一覧取得エラー:', err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const filteredWorks = excludeId
    ? works.filter((work) => work.id !== excludeId)
    : works;

  if (loading) {
    return <Loading />;
  }

  if (filteredWorks.length === 0) {
    return null;
  }

  return (
    <div
      id="works"
      className="w-full bg-transparent pt-16 md:pt-24 pb-10 border-b border-neutral-200 dark:border-[#26313D]"
    >
      <div className="w-full flex flex-col lg:flex-row gap-12 xl:gap-16 items-start">
        <div className="w-full pl-4 md:pl-12 xl:pl-12 lg:w-4/12 lg:pr-4">
          <Title
            size="M"
            title={title}
            text={text}
            buttonText={buttonText}
            link={link}
          />
        </div>

        <div className="w-full overflow-hidden">
          <CustomSwiper type="A" items={filteredWorks} />
        </div>
      </div>
    </div>
  );
}
