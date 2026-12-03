import { Directive, ElementRef, HostListener, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCreditCard]'
})
export class CreditCardDirective {
  constructor(
    private elementRef: ElementRef<HTMLInputElement>,
    private renderer: Renderer2
  ) {}

  @HostListener('keyup', ['$event'])
  onKeyup(event: KeyboardEvent): void {
    const input = event.target as HTMLInputElement;
    const digits = input.value.replace(/\D/g, '').slice(0, 16);
    const formattedValue = this.formatCreditCard(digits);

    this.renderer.setProperty(this.elementRef.nativeElement, 'value', formattedValue);
  }

  formatCreditCard(data: string): string {
    const groups: string[] = [];

    for (let i = 0; i < data.length; i += 4) {
      groups.push(data.slice(i, i + 4));
    }

    return groups.join(' ');
  }
}
