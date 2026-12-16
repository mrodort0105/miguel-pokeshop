import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import {
  IonButton, IonButtons, IonCheckbox, IonContent, IonFooter, IonHeader, IonIcon, IonImg, IonInput, IonItem,
  IonItemOption, IonItemOptions, IonItemSliding, IonLabel, IonList, IonNote, IonRadio, IonRadioGroup,
  IonTitle, IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add, remove, trash, close, bagCheckOutline, cartOutline } from 'ionicons/icons';
import { DatosPedido, LineaCarrito } from '../../models/carta';

@Component({
  selector: 'app-carrito',
  imports: [
    CurrencyPipe, FormsModule,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonIcon, IonContent, IonList, IonItem, IonLabel,
    IonItemSliding, IonItemOptions, IonItemOption, IonImg, IonNote, IonInput, IonCheckbox, IonRadioGroup, IonRadio, IonFooter,
  ],
  templateUrl: './carrito.component.html',
  styleUrl: './carrito.component.scss',
})
export class CarritoComponent {
  @Input() lineas: LineaCarrito[] = [];
  @Output() cerrar = new EventEmitter<void>();
  @Output() cambiarCantidad = new EventEmitter<{ id: string; delta: number }>();
  @Output() quitar = new EventEmitter<string>();
  @Output() pedido = new EventEmitter<DatosPedido>();

  /** UT3.9 · Formularios: modelo del formulario (template-driven) */
  datos: DatosPedido = { nombre: '', email: '', direccion: '', envio: 'estandar', terminos: false };
  intentado = false;
  @ViewChild('f') formulario?: NgForm;

  readonly COSTE_ENVIO = { estandar: 3.9, express: 7.9 };

  constructor() {
    addIcons({ add, remove, trash, close, bagCheckOutline, cartOutline });
  }

  get subtotal(): number { return this.lineas.reduce((t, l) => t + l.carta.precio * l.cantidad, 0); }
  get envio(): number { return this.lineas.length ? this.COSTE_ENVIO[this.datos.envio] : 0; }
  get total(): number { return this.subtotal + this.envio; }

  enviar(): void {
    this.intentado = true;
    this.formulario?.form.markAllAsTouched();
    if (this.formulario?.valid && this.datos.terminos && this.lineas.length) {
      this.pedido.emit({ ...this.datos });
    }
  }
}
