import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appFontSize]'
})
export class FontSizeDirective {
  private readonly originalFontSize: string;

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    private renderer: Renderer2
  ) {
    this.originalFontSize = this.elementRef.nativeElement.style.fontSize;
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    const currentFontSize = parseFloat(
      window.getComputedStyle(this.elementRef.nativeElement).fontSize
    );
    this.renderer.setStyle(
      this.elementRef.nativeElement,
      'font-size',
      `${currentFontSize * 1.2}px`
    );
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    if (this.originalFontSize) {
      this.renderer.setStyle(
        this.elementRef.nativeElement,
        'font-size',
        this.originalFontSize
      );
    } else {
      this.renderer.removeStyle(this.elementRef.nativeElement, 'font-size');
    }
  }
}
