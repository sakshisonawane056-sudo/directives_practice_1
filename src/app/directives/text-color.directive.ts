import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appTextColor]'
})
export class TextColorDirective {
  private readonly originalColor: string;

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    private renderer: Renderer2
  ) {
    this.originalColor = this.elementRef.nativeElement.style.color;
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.renderer.setStyle(this.elementRef.nativeElement, 'color', 'red');
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    if (this.originalColor) {
      this.renderer.setStyle(this.elementRef.nativeElement, 'color', this.originalColor);
    } else {
      this.renderer.removeStyle(this.elementRef.nativeElement, 'color');
    }
  }
}
