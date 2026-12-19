import { Component } from '@angular/core';
import { Routes } from '@angular/router';

@Component({
  standalone: true,
  template: ''
})
class SectionAnchor {}

export const routes: Routes = [
  { path: '', component: SectionAnchor, data: { routeKey: 'home' } },
  { path: 'home', component: SectionAnchor, data: { routeKey: 'home' } },
  { path: 'about', component: SectionAnchor, data: { routeKey: 'about' } },
  { path: 'skills', component: SectionAnchor, data: { routeKey: 'skills' } },
  { path: 'projects', component: SectionAnchor, data: { routeKey: 'projects' } },
  { path: 'interests', component: SectionAnchor, data: { routeKey: 'interests' } },
  { path: 'contact', component: SectionAnchor, data: { routeKey: 'contact' } },
  { path: '**', redirectTo: '' }
];
