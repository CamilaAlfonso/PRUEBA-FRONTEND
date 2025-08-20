import { Injectable, signal } from '@angular/core';
import { Player } from '../../shared/models/player.model';

const KEY = 'players';

@Injectable({ providedIn: 'root' })
export class LocalStorageService {
  playersSig = signal<Player[]>(this.read());

  private read(): Player[] {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]');
    } catch {
      return [];
    }
  }
  private write(list: Player[]) {
    localStorage.setItem(KEY, JSON.stringify(list));
  }

  upsert(player: Player, originalCodigo?: string) {
    const list = this.playersSig().slice();
    const idx = originalCodigo
      ? list.findIndex((p) => p.codigo === originalCodigo)
      : list.findIndex((p) => p.codigo === player.codigo);

    if (idx > -1) list[idx] = player;
    else list.push(player);

    this.playersSig.set(list);
    this.write(list);
  }

  remove(codigo: string) {
    const list = this.playersSig().filter((p) => p.codigo !== codigo);
    this.playersSig.set(list);
    this.write(list);
  }

  existsCodigo(codigo: string, ignoreCodigo?: string) {
    return this.playersSig().some((p) => p.codigo === codigo && p.codigo !== ignoreCodigo);
  }
}
