import { Component, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  AlertController, ToastController,
  IonButton, IonButtons, IonCol, IonContent, IonGrid, IonHeader, IonIcon, IonInput, IonItem, IonItemOption,
  IonItemOptions, IonItemSliding, IonLabel, IonList, IonRow, IonSkeletonText, IonTitle, IonToggle, IonToolbar,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { moon, trash } from 'ionicons/icons';
import { CartaComponent } from '../components/carta/carta.component';
import { Carta } from '../models/carta';
import { CARTAS } from '../models/cartas.data';

@Component({
  selector: 'app-home',
  imports: [
    CurrencyPipe, FormsModule, CartaComponent,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonToggle, IonIcon, IonContent, IonGrid, IonRow, IonCol,
    IonSkeletonText, IonList, IonItem, IonLabel, IonItemSliding, IonItemOptions, IonItemOption, IonInput, IonButton,
  ],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage implements OnInit {
  cartas: Carta[] = [];
  carrito: Carta[] = [];
  cargando = true;
  oscuro = false;
  esqueletos = [1, 2, 3, 4, 5, 6];

  // UT3.9 · Datos del formulario
  nombre = '';
  email = '';

  constructor(private toastCtrl: ToastController, private alertCtrl: AlertController) {
    addIcons({ moon, trash });
  }

  ngOnInit(): void {
    // UT3.11 · Skeleton: simulamos que los datos tardan en llegar
    setTimeout(() => {
      this.cartas = CARTAS;
      this.cargando = false;
    }, 1500);
  }

  // UT3.5 · Modo oscuro
  cambiarTema(): void {
    document.documentElement.classList.toggle('ion-palette-dark', this.oscuro);
  }

  get total(): number {
    return this.carrito.reduce((suma, c) => suma + c.precio, 0);
  }

  // UT3.10 · Toast
  async anadir(carta: Carta): Promise<void> {
    this.carrito = [...this.carrito, carta];
    const toast = await this.toastCtrl.create({ message: carta.nombre + ' añadida al carrito', duration: 1500, color: 'success' });
    await toast.present();
  }

  quitar(indice: number): void {
    this.carrito = this.carrito.filter((_, i) => i !== indice);
  }

  // UT3.9 + UT3.10 · Formulario y Alert
  async pedir(): Promise<void> {
    if (!this.nombre.trim() || !this.email.includes('@') || this.carrito.length === 0) {
      const aviso = await this.alertCtrl.create({
        header: 'Faltan datos',
        message: 'Añade alguna carta y rellena tu nombre y un email válido.',
        buttons: ['Vale'],
      });
      await aviso.present();
      return;
    }
    const alert = await this.alertCtrl.create({
      header: 'Confirmar pedido',
      message: `${this.carrito.length} carta(s) por ${this.total.toFixed(2)} €`,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: 'Confirmar', handler: () => { this.carrito = []; this.nombre = ''; this.email = ''; } },
      ],
    });
    await alert.present();
  }
}
