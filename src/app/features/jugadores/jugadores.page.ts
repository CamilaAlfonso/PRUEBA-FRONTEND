import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { PlayerFormComponent } from './player-form.component';
import { PlayerListComponent } from './player-list.component';
import { Player } from '../../shared/models/player.model';
import { LocalStorageService } from '../../core/storage/local-storage.service';

@Component({
  standalone: true,
  selector: 'app-jugadores-page',
  imports: [CommonModule, MatButtonModule, PlayerFormComponent, PlayerListComponent],
  template: `
    <h2>Gestión de Jugadores</h2>
    <button mat-raised-button color="primary" (click)="openCreate()">Agregar jugador</button>

    <app-player-list (edit)="openEdit($event)"></app-player-list>

    <app-player-form
      *ngIf="formOpen()"
      [original]="editing()"
      (saved)="save($event)"
      (cancel)="close()"
    >
    </app-player-form>
  `,
})
export class JugadoresPage {
  private store = new LocalStorageService();
  formOpen = signal(false);
  editing = signal<Player | null>(null);

  openCreate() {
    this.editing.set(null);
    this.formOpen.set(true);
  }
  openEdit(p: Player) {
    this.editing.set(p);
    this.formOpen.set(true);
  }
  close() {
    this.formOpen.set(false);
  }

  save(p: Player) {
    this.store.upsert(p, this.editing()?.codigo);
    this.close();
  }
}
