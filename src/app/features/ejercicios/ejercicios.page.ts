import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  standalone: true,
  selector: 'app-ejercicios-page',
  imports: [CommonModule, ReactiveFormsModule, MatInputModule, MatButtonModule],
  template: `
    <h1>Ejercicios</h1>

    <!-- 1) Par / Impar (número máx 4 unidades) -->
    <h2>Par o impar</h2>
    <form [formGroup]="numForm" (ngSubmit)="agregarNumero()">
      <mat-form-field
        ><mat-label>Número (máx 4 dígitos)</mat-label>
        <input matInput formControlName="n" maxlength="4" />
      </mat-form-field>
      <button mat-raised-button color="primary" [disabled]="numForm.invalid">Agregar</button>
    </form>
    <p *ngIf="pares().length || impares().length">
      Pares: {{ pares().join(', ') }} | Impares: {{ impares().join(', ') }}
    </p>

    <!-- 2) Anagramas -->
    <h2>Anagramas</h2>
    <form [formGroup]="anaForm" (ngSubmit)="checkAnagrama()">
      <mat-form-field
        ><mat-label>Cadena 1</mat-label><input matInput formControlName="a"
      /></mat-form-field>
      <mat-form-field
        ><mat-label>Cadena 2</mat-label><input matInput formControlName="b"
      /></mat-form-field>
      <button mat-raised-button color="primary" [disabled]="anaForm.invalid">Comprobar</button>
    </form>
    <p *ngIf="anagrama() !== null">{{ anagrama() ? 'Son anagramas' : 'No son anagramas' }}</p>

    <!-- 3) Moneda más pesada con 2 pesadas -->
    <h2>Moneda más pesada</h2>
    <p>Monedas: M1..M9. Selecciona cuál es la pesada para simular:</p>
    <form [formGroup]="coinForm" (ngSubmit)="resolverMoneda()">
      <mat-form-field
        ><mat-label>Moneda pesada</mat-label>
        <input matInput formControlName="heavy" placeholder="M1..M9" />
      </mat-form-field>
      <button mat-raised-button color="primary" [disabled]="coinForm.invalid">Resolver</button>
    </form>
    <p *ngIf="resultadoMoneda()">{{ resultadoMoneda() }}</p>
  `,
})
export class EjerciciosPage {
  fb = new FormBuilder();

  // 1) Par/Impar
  numForm = this.fb.group({ n: ['', [Validators.required, Validators.pattern(/^-?\d{1,4}$/)]] });
  lista = signal<number[]>([]);
  pares = computed(() => this.lista().filter((x) => x % 2 === 0));
  impares = computed(() => this.lista().filter((x) => Math.abs(x % 2) === 1));
  agregarNumero() {
    const v = parseInt(this.numForm.controls.n.value || '0', 10);
    this.lista.update((arr) => [...arr, v]);
    this.numForm.reset();
  }

  // 2) Anagramas
  anaForm = this.fb.group({ a: ['', Validators.required], b: ['', Validators.required] });
  anagrama = signal<boolean | null>(null);
  checkAnagrama() {
    const norm = (s: string) => s.toLowerCase().replace(/\s+/g, '').split('').sort().join('');
    const { a, b } = this.anaForm.getRawValue();
    this.anagrama.set(norm(a || '') === norm(b || ''));
  }

  // 3) Moneda más pesada con 2 pesadas (divide en 3 grupos de 3)
  coinForm = this.fb.group({
    heavy: ['M1', [Validators.required, Validators.pattern(/^M[1-9]$/)]],
  });
  resultadoMoneda = signal<string>('');

  resolverMoneda() {
    const labels = ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9'];
    const heavy = this.coinForm.controls.heavy.value!;
    const idx = labels.indexOf(heavy);

    // Función pesar: compara sumas “ficticias” (todas pesan 1 excepto la pesada=2)
    const peso = (i: number) => (i === idx ? 2 : 1);
    const pesar = (g: number[]) => g.reduce((s, i) => s + peso(i), 0);

    const A = [0, 1, 2],
      B = [3, 4, 5],
      C = [6, 7, 8];

    // 1ra pesada: A vs B
    const p1 = pesar(A) - pesar(B);
    let candidatos: number[];
    if (p1 === 0)
      candidatos = C; // está en C
    else candidatos = p1 > 0 ? A : B; // más pesado del lado que gane

    // 2da pesada: comparamos dos de los candidatos
    const [x, y, z] = candidatos;
    const p2 = peso(x) - peso(y);
    const hallado = p2 === 0 ? z : p2 > 0 ? x : y;

    this.resultadoMoneda.set(`La moneda más pesada es ${labels[hallado]} (usando solo 2 pesadas).`);
  }
}
