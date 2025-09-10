// import { Component, signal } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { CurrencyConverterPipe } from './pipe/currency-converter-pipe';

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet, CurrencyConverterPipe],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {
//   protected readonly title = signal('Currency_Converter');
//   amount = 10
// }







// 

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CurrencyConverterPipe } from './pipe/currency-converter-pipe';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CurrencyConverterPipe],
  templateUrl: './app.html',
  styleUrls: ['./app.css'] // ✅ should be plural
})
export class App {
  protected readonly title = signal('Currency Converter');
  amount = 100;
}
