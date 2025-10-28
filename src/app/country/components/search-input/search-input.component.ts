import { Component, input, output, signal, effect } from '@angular/core';

@Component({
  selector: 'country-search-input',
  imports: [],
  templateUrl: './search-input.component.html',
})
export class SearchInputComponent {

  placeholder = input('Buscar');
  valorEmitido = output<string>();

  debounceTime = input(500);

  inputValue = signal<string>('');

  debounceEffect = effect((onCleanup) => {
    const value = this.inputValue();

    const timeout =  setTimeout(()=> {
      this.valorEmitido.emit(value)
    }, this.debounceTime())

    onCleanup(() => {
      clearTimeout(timeout);
    })
  });

}
