import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from "./components/navbar/navbar.component";
import { Toasts } from "./components/toast/toasts";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, Toasts],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('fe');
}
