import { Component } from '@angular/core';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonInput,
  IonButton,
  IonItem,
  IonLabel,
  IonCard,
  IonCardContent,
  IonList
} from '@ionic/angular/standalone';

import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonInput,
    IonButton,
    IonItem,
    IonLabel,
    IonCard,
    IonCardContent,
    IonList,
    FormsModule,
    CommonModule
  ],
})
export class HomePage {

  numero1: number = 0;
  numero2: number = 0;
  resultado: number = 0;

  historial: string[] = [];

  sumar() {

    this.resultado =
      Number(this.numero1) + Number(this.numero2);

    this.historial.push(
      this.numero1 + " + " +
      this.numero2 + " = " +
      this.resultado
    );
  }

  restar() {

    this.resultado =
      Number(this.numero1) - Number(this.numero2);

    this.historial.push(
      this.numero1 + " - " +
      this.numero2 + " = " +
      this.resultado
    );
  }

  multiplicar() {

    this.resultado =
      Number(this.numero1) * Number(this.numero2);

    this.historial.push(
      this.numero1 + " × " +
      this.numero2 + " = " +
      this.resultado
    );
  }

  dividir() {

    if (this.numero2 === 0) {

      alert('No se puede dividir entre 0');
      return;

    }

    this.resultado =
      Number(this.numero1) / Number(this.numero2);

    this.historial.push(
      this.numero1 + " ÷ " +
      this.numero2 + " = " +
      this.resultado
    );
  }

  limpiar() {

    this.numero1 = 0;
    this.numero2 = 0;
    this.resultado = 0;

  }

  limpiarHistorial() {

    const confirmar = confirm(
      '¿Deseas borrar el historial?'
    );

    if (confirmar) {

      this.historial = [];

    }

  }

}