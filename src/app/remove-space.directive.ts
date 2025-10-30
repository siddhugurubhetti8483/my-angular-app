import { Directive, HostListener, ElementRef, OnInit } from '@angular/core';

@Directive({
  selector: '[appRemoveSpace]'
})
export class RemoveSpaceDirective{

  constructor(private elementRef: ElementRef) { }

  @HostListener('input')
  onInput(): void {
    const input = this.elementRef.nativeElement as HTMLInputElement;
    input.value = input.value.replace(/\s/g, '');
  }
}
