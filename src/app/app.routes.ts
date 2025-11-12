import { Routes } from '@angular/router';


import { Home } from './page/home/home';
import { About } from './page/about/about';
import { Contact } from './page/contact/contact';
import { Skills } from './page/skills/skills';
import { MyProjects } from './page/my-projects/my-projects';


export const routes: Routes = [

    { path: '', component: Home, title: 'Seu Nome | Home' },
  { path: 'sobre', component: About, title: 'Sobre Mim' },
  { path: 'projetos', component: MyProjects, title: 'Meus Projetos' },
  { path: 'habilidades', component: Skills, title: 'Habilidades' },
  { path: 'contato', component: Contact, title: 'Contato' },
  { path: '**', redirectTo: '' } // Rota para 404/página não encontrada
];

