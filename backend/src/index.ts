import express, { Request, Response } from 'express';
const app = express();
app.use(express.json());
const port = 3000;
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}
let todos: Todo[] = [
  { id: 1, title: 'Learn TypeScript', completed: false },
  { id: 2, title: 'Build a REST API', completed: false },
];
let nextId = 3;

interface Article {
  id: number;
  title: string;
  content: string;
  summary: string;
  createdAt: string;
}

let articles: Article[] = [
  {
    id: 1,
    title: 'Getting Started with TypeScript',
    content: 'TypeScript is a typed superset of JavaScript...',
    summary: 'Learn the basics of TypeScript',
    createdAt: '2024-01-15',
  },
  {
    id: 2,
    title: 'Building REST APIs with Express',
    content: 'Express makes it easy to build RESTful APIs...',
    summary: 'A guide to building REST APIs',
    createdAt: '2024-02-20',
  },
];
let nextArticleId = 3;

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World');
});
/*定义一个GET接口,'/'是路径,req是请求,res是响应*/



app.get('/api/time', (req: Request, res: Response) => {
  const now = new Date();
  res.json({
    time: now.toISOString(),
    timestamp: now.getTime(),
  });
});

app.get('/api/articles', (req: Request, res: Response) => {
  res.json(articles);
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

