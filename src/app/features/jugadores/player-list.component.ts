import { Component, inject, Output, EventEmitter, Input } from '@angular/core';
import { LocalStorageService } from '../../core/storage/local-storage.service';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { Player } from '../../shared/models/player.model';

@Component({
  standalone: true,
  selector: 'app-player-list',
  imports: [CommonModule, MatTableModule, MatIconModule, MatButtonModule],
  template: `
    <table mat-table [dataSource]="data">
      <ng-container matColumnDef="codigo"
        ><th mat-header-cell *matHeaderCellDef>Código</th>
        <td mat-cell *matCellDef="let p">{{ p.codigo }}</td></ng-container
      >
      <ng-container matColumnDef="nombres"
        ><th mat-header-cell *matHeaderCellDef>Nombres</th>
        <td mat-cell *matCellDef="let p">{{ p.nombres }}</td></ng-container
      >
      <ng-container matColumnDef="camiseta"
        ><th mat-header-cell *matHeaderCellDef>Camiseta</th>
        <td mat-cell *matCellDef="let p">{{ p.camiseta || '—' }}</td></ng-container
      >
      <ng-container matColumnDef="equipo"
        ><th mat-header-cell *matHeaderCellDef>Equipo</th>
        <td mat-cell *matCellDef="let p">{{ p.equipo }}</td></ng-container
      >
      <ng-container matColumnDef="campeonatos"
        ><th mat-header-cell *matHeaderCellDef>Campeonatos</th>
        <td mat-cell *matCellDef="let p">{{ p.campeonatos || '—' }}</td></ng-container
      >
      <ng-container matColumnDef="acciones">
        <th mat-header-cell *matHeaderCellDef>Acciones</th>
        <td mat-cell *matCellDef="let p">
          <button mat-button (click)="edit.emit(p)">Editar</button>
          <button mat-button color="warn" (click)="remove(p.codigo)">Eliminar</button>
        </td>
      </ng-container>
      <tr mat-header-row *matHeaderRowDef="cols"></tr>
      <tr mat-row *matRowDef="let row; columns: cols"></tr>
    </table>
  `,
})
export class PlayerListComponent {
  private store = inject(LocalStorageService);
  cols = ['codigo', 'nombres', 'camiseta', 'equipo', 'campeonatos', 'acciones'];
  @Output() edit = new EventEmitter<Player>();
  get data() {
    return this.store.playersSig();
  }
  remove(codigo: string) {
    this.store.remove(codigo);
  }
}
