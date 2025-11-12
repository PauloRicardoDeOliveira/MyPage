import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { ComponentModule } from './components/component.module';
import { AngularMaterialModule } from './angular-material/angular-material.module';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet,
     RouterLink,
      RouterLinkActive,
      ComponentModule,
       AngularMaterialModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
