import { Component, Signal} from '@angular/core';
import { ProductDetailsComponent } from '../product-details/product-details.component';
import { ProductsService } from '../products.service';
import { IProduct } from '../product.model';

// un décorateur, on y me toutes les métadonnées qu'on veut pour la classe, la partie de code
@Component({
  selector: 'bot-catalog',
  imports: [ProductDetailsComponent],
  templateUrl: './catalog.component.html', // chemin du .html, le template
  styleUrl: './catalog.component.css', // chemin du .css, le style
})

export class CatalogComponent {

  products!: Signal<IProduct[]>;

  constructor(private productsService: ProductsService){

  }

  ngOnInit(){
    this.products= this.productsService.getProducts();
  }
}
