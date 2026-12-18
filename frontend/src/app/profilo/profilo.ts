import { Component, OnInit, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProfiloService, ProfiloUtente } from '../services/profilo-service';

@Component({
  imports: [FormsModule],
  selector: 'app-profilo',
  styleUrl: './profilo.css',
  templateUrl: './profilo.html',
})
export class Profilo implements OnInit {
  private readonly profiloService = inject(ProfiloService);

  profilo = signal<ProfiloUtente | null>(null);
  errore = signal<string | null>(null);
  nome = signal('');
  saluto = signal<string | null>(null);

  ngOnInit(): void {
    this.profiloService.getProfilo().subscribe({
      next: (dati) => this.profilo.set(dati),
      error: () => this.errore.set('Impossibile contattare il server Flask.'),
    });
  }

  inviaSaluto(): void {
    const valore = this.nome().trim();
    if (!valore) return;

    this.profiloService.getSaluto(valore).subscribe({
      next: (risposta) => {
        this.saluto.set(risposta.messaggio);
        this.errore.set(null);
      },
      error: () => this.errore.set('Errore nel recupero del saluto.'),
    });
  }
}
