import { Directive, ElementRef, Host, HostListener } from '@angular/core';

@Directive({
  selector: '[appHoverColor]'
})
export class HoverColor {

  constructor(private el: ElementRef) { }

  @HostListener('mouseenter') onMouseEnter(){
    this.el.nativeElement.style.backgroundColor = '#e2e8f0';
   }

   @HostListener('mouseleave') onMouseLeave(){
    this.el.nativeElement.style.backgroundColor = '';
   }

}
