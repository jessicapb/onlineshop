import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Listadoproductos } from "./listadoproductos/listadoproductos";

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, Listadoproductos],
    templateUrl: './app.html',
    styleUrl: './app.css'
})

export class App {
    title = 'Tienda Online';
}
