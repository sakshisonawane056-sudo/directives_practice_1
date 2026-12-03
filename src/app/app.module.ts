import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HighlightDirective } from './directives/highlight.directive';
import { TextColorDirective } from './directives/text-color.directive';
import { FontSizeDirective } from './directives/font-size.directive';
import { LowercaseDirective } from './directives/lowercase.directive';
import { UppercaseDirective } from './directives/uppercase.directive';
import { CreditCardDirective } from './directives/credit-card.directive';
import { MatSnackBarModule } from '@angular/material/snack-bar';

@NgModule({
  declarations: [
    AppComponent,
    HighlightDirective,
    TextColorDirective,
    FontSizeDirective,
    LowercaseDirective,
    UppercaseDirective,
    CreditCardDirective
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatSnackBarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
