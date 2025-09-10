// import { Pipe, PipeTransform } from '@angular/core';

// @Pipe({
//   name: 'currencyConverter'
// })
// export class CurrencyConverterPipe implements PipeTransform {

//   transform(value: number, ...args: number[]): unknown {
//     console.log(args);

//     if (args.length) {
//       let [data] = args
//       return value * data;
//     } else {
//       return value*85;
//     }
//   }

// }




// 


import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyConverter',
  standalone: true
})
export class CurrencyConverterPipe implements PipeTransform {

  // simple static conversion rates
  private rates: { [key: string]: number } = {
    USD: 1,   // base currency
    INR: 83,
    EUR: 0.92,
    GBP: 0.79
  };

  transform(value: number, from: string = 'USD', to: string = 'INR'): string {
    if (!value || !this.rates[from] || !this.rates[to]) {
      return 'Invalid';
    }

    const converted = (value / this.rates[from]) * this.rates[to];
    return `${converted.toFixed(2)} ${to}`;
  }
}
