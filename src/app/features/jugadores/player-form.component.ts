import { Component, inject, Input, Output, EventEmitter, computed, signal } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { LocalStorageService } from '../../core/storage/local-storage.service';
import { uppercaseAlnum } from '../../shared/validators/uppercase-alnum.validator';
import { Player } from '../../shared/models/player.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

const EQUIPOS_BASE = [
  'América de Cali',
  'Atalanta',
  'Barcelona',
  'Boca Juniors',
  'Borussia Dortmund',
  'Colo-Colo',
  'Junior',
  'Millonarios',
  'Nacional',
  'River Plate',
];

@Component({
  standalone: true,
  selector: 'app-player-form',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
  ],
  template: `
    <form class="grid gap-3" [formGroup]="fg" (ngSubmit)="submit()">
      <mat-form-field appearance="outline">
        <mat-label>Código</mat-label>
        <input matInput formControlName="codigo" (input)="forceUppercase('codigo')" />
        <mat-error *ngIf="fg.controls.codigo.hasError('uppercaseAlnum')"
          >Solo A-Z y 0-9, máx 10.</mat-error
        >
        <mat-error *ngIf="fg.controls.codigo.hasError('exists')">El código ya existe.</mat-error>
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>Nombres</mat-label>
        <input matInput formControlName="nombres" maxlength="100" />
        <mat-hint align="end">{{ fg.controls.nombres.value?.length || 0 }}/100</mat-hint>
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>Camiseta</mat-label>
        <input matInput formControlName="camiseta" maxlength="2" />
      </mat-form-field>

      <mat-form-field appearance="outline">
        <mat-label>Equipo</mat-label>
        <mat-select formControlName="equipo">
          <mat-option *ngFor="let e of equipos()" [value]="e">{{ e }}</mat-option>
        </mat-select>
      </mat-form-field>

      <mat-form-field *ngIf="muestraCampeonatos()" appearance="outline">
        <mat-label>Campeonatos</mat-label>
        <input matInput formControlName="campeonatos" maxlength="3" />
      </mat-form-field>

      <button mat-raised-button color="primary" [disabled]="fg.invalid">Guardar</button>
      <button mat-button type="button" (click)="cancel.emit()">Cancelar</button>
    </form>
  `,
  styles: [
    `
      .grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        align-items: start;
      }
      @media (max-width: 768px) {
        .grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class PlayerFormComponent {
  private fb = inject(FormBuilder);
  private store = inject(LocalStorageService);

  @Input() original?: Player | null = null;
  @Output() saved = new EventEmitter<Player>();
  @Output() cancel = new EventEmitter<void>();

  equipos = signal([...EQUIPOS_BASE].sort((a, b) => a.localeCompare(b, 'es')));

  fg = this.fb.group({
    codigo: ['', [uppercaseAlnum(10)]],
    nombres: ['', [Validators.required, Validators.maxLength(100)]],
    camiseta: ['', [Validators.maxLength(2)]],
    equipo: ['', [Validators.required]],
    campeonatos: ['', [Validators.maxLength(3)]],
  });

  muestraCampeonatos = computed(() => {
    const eq = (this.fg.controls.equipo.value || '') as string;
    return /^[ab]/i.test(eq.trim());
  });

  ngOnInit() {
    if (this.original) this.fg.patchValue(this.original);

    // Requerido condicional para "campeonatos"
    this.fg.controls.equipo.valueChanges.subscribe(() => {
      const ctrl = this.fg.controls.campeonatos;
      if (this.muestraCampeonatos()) ctrl.addValidators([Validators.required]);
      else {
        ctrl.removeValidators([Validators.required]);
        ctrl.setValue('');
      }
      ctrl.updateValueAndValidity({ emitEvent: false });
    });

    // Unicidad de código
    this.fg.controls.codigo.valueChanges.subscribe((v) => {
      const codigo = (v || '').toString().toUpperCase();
      const exists = this.store.existsCodigo(codigo, this.original?.codigo);
      const ctrl = this.fg.controls.codigo;
      const err = ctrl.errors || {};
      if (exists) ctrl.setErrors({ ...err, exists: true });
      else {
        delete err['exists'];
        ctrl.setErrors(Object.keys(err).length ? err : null);
      }
    });
  }

  forceUppercase(field: 'codigo') {
    const v = (this.fg.controls[field].value || '').toString().toUpperCase();
    if (v !== this.fg.controls[field].value)
      this.fg.controls[field].setValue(v, { emitEvent: false });
  }

  submit() {
    if (this.fg.invalid) return;
    this.saved.emit(this.fg.getRawValue() as Player);
  }
}
