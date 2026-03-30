/* @refresh reload */
import { Router } from '@solidjs/router';
import { render } from 'solid-js/web';
import AppLayout from '@/layouts/app-layout';
import routes from '@/routes/app-routes';
import '@/styles/global.css';

render(
  () => <Router root={AppLayout}>{routes}</Router>,
  document.getElementById('root')!
);
