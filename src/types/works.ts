export interface WorksContent {
  id: string;
  title: string;
  subTitle?: string;
  content: string;
  publishedAt: string;
  category?: (string | { itemText: string; [key: string]: any })[];
  eyeCatch?: {
    url: string;
    [key: string]: any;
  };
  [key: string]: any;
}
