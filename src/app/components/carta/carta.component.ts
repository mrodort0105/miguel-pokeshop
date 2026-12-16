import { Component, ElementRef, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { AnimationController, IonButton, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonCardSubtitle, IonIcon, IonImg } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cartOutline, flame } from 'ionicons/icons';
import { Carta } from '../../models/carta';

// UT2.3 · Componente: una tarjeta de carta
@Component({
  selector: 'app-carta',
  imports: [CurrencyPipe, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonButton, IonIcon, IonImg],
  templateUrl: './carta.component.html',
  styleUrl: './carta.component.scss',
})
export class CartaComponent {
  @Input() carta!: Carta;                         // datos que llegan del padre
  @Output() anadir = new EventEmitter<Carta>();   // evento hacia el padre

  @ViewChild('boton', { read: ElementRef }) boton!: ElementRef;

  constructor(private animCtrl: AnimationController) {
    addIcons({ cartOutline, flame });             // UT3.6 · Iconos
  }

  onAnadir(): void {
    // UT3.12 · Animación sencilla al pulsar el botón
    this.animCtrl.create()
      .addElement(this.boton.nativeElement)
      .duration(300)
      .keyframes([
        { offset: 0, transform: 'scale(1)' },
        { offset: 0.5, transform: 'scale(1.2)' },
        { offset: 1, transform: 'scale(1)' },
      ])
      .play();
    this.anadir.emit(this.carta);
  }
}
