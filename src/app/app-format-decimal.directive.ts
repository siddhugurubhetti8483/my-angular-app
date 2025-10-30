import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appDecimalInput]'
})
export class DecimalInputDirective {

  constructor(private el: ElementRef) { }
  @HostListener('input', ['$event']) onInput(event: KeyboardEvent) {
    const inputValue = this.el.nativeElement.value;
    const regex = /^\d{0,2}(\.\d{0,2})?$/;
    console.log("inputValue", inputValue);
    if (!regex.test(inputValue)) {
      event.preventDefault();
      this.el.nativeElement.value = inputValue.slice(0, -1); // Remove the invalid character
      return; // Add a return statement here
    }
  
    return; // Add a return statement here for valid input
  }
  
  
  
  

}
