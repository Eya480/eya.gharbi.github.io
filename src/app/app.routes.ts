import { Routes } from '@angular/router';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Projects } from './components/projects/projects';
import { Contact } from './components/contact/contact';
// import { Testimonials } from './components/testimonials/testimonials';
import { Interests } from './components/interests/interests';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    component: Hero,
    data: { routeKey: 'home' }
  },
  {
    path: 'about',
    component: About,
    data: { routeKey: 'about' }
  },
  {
    path: 'skills',
    component: Skills,
    data: { routeKey: 'skills' }
  },
  {
    path: 'projects',
    component: Projects,
    data: { routeKey: 'projects' }
  },
  {
    path: 'interests',
    component: Interests,
    data: { routeKey: 'interests' }
  },
  // {
  //   path: 'testimonials',
  //   component: Testimonials,
  //   data: { routeKey: 'testimonials' }
  // },
  {
    path: 'contact',
    component: Contact,
    data: { routeKey: 'contact' }
  },
  { path: '**', redirectTo: 'home' }
];
