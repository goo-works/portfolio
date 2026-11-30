
import { useEffect, useState } from "react";
import { client } from '@/libs/microcms.ts';
import { MainVisual } from "@/pages/Home/_components/MainVisual/MainVisual.tsx";
import { Works } from "@/pages/Home/_components/Works/Works.tsx";
import { Loading } from '@/components/Loading/Loading.tsx';
import { WorksContent } from "@/types/works";
import { About } from "./_components/About/About";
import { Blog } from "./_components/Blog/Blog";
import { Contact } from "./_components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";

export function Home() {
  const [, setWorks] = useState<WorksContent[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

 useEffect(() => {
    client.get({
      endpoint: 'works',
      queries: {
        orders: '-publishedAt',
        limit: 10
      }
    })
    .then((res: { contents: WorksContent[] }) => {
      setWorks(res.contents);
    })
    .catch((err: unknown) => {
      console.error("microCMS データ取得エラー:", err);
    })
    .finally(() => {
      setLoading(false);
      setTimeout(() => {
        setIsLoaded(true);
      }, 200);
    });
  }, []);
  
  if (loading) {
    return <Loading />;
  }

  return (
    <>
      <MainVisual />
      
      <Works />

      <About />

      <Blog />

      <Contact />

      <Footer />
    
    </>
  )
}