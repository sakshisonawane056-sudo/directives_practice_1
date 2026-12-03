import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appUppercase]'
})
export class UppercaseDirective {
  constructor(
    private elementRef: ElementRef<HTMLInputElement>,
    private renderer: Renderer2
  ) {}

  @HostListener('keyup')
  onKeyup(): void {
    const input = this.elementRef.nativeElement;
    this.renderer.setProperty(input, 'value', input.value.toUpperCase());
  }
}
