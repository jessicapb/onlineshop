import { Component } from '@angular/core';
import { Producto } from "./producto/producto";

@Component({
  selector: 'app-listadoproductos',
  imports: [Producto],
  templateUrl: './listadoproductos.html',
  styleUrl: './listadoproductos.css'
})
export class Listadoproductos {
    title = 'Listado de Productos'
}
