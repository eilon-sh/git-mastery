import type { RouteDefinition } from '@solidjs/router';
import { Navigate } from '@solidjs/router';
import GIT_DATA from '@/data/git-data';
import FlashCard from '@/components/flash-card';
import Terminal from '@/components/terminal';
import QuizCard from '@/components/quiz-card';

const routes: RouteDefinition[] = [
  {
    path: '/',
    component: () => <FlashCard data={GIT_DATA} />,
  },
  {
    path: '/practice',
    component: () => <Terminal data={GIT_DATA} />,
  },
  {
    path: '/quiz',
    component: () => <QuizCard data={GIT_DATA} />,
  },
  {
    path: '*',
    component: () => <Navigate href="/" />,
  },
];

export default routes;
