import { Injectable, signal, computed } from '@angular/core';
import { Conference } from '../models/conference';

@Injectable({ providedIn: 'root' })
export class ConferenceService {
  private _conferences = signal<Conference[]>([
    {
      id: 1,
      title: 'Les nouveautés d\'Angular 21',
      description: 'Découvrez les dernières fonctionnalités du framework.',
      date: new Date('2026-12-10'),
      place: 'Esprit, Salle A1',
      maxParticipants: 100,
      nbParticipants: 40
    },
    {
      id: 2,
      title: 'Introduction à l\'IA générative',
      description: 'Concepts, outils et cas d\'usage.',
      date: new Date('2026-12-15'),
      place: 'Esprit, Amphi 2',
      maxParticipants: 50,
      nbParticipants: 45
    },
    {
      id: 3,
      title: 'DevOps et CI/CD',
      description: 'Automatiser le déploiement de vos applications.',
      date: new Date('2027-01-05'),
      place: 'Esprit, Salle B3',
      maxParticipants: 30,
      nbParticipants: 30
    },
    {
      id: 4,
      title: 'Cybersécurité pour développeurs',
      description: 'Les bonnes pratiques pour sécuriser vos applications.',
      date: new Date('2027-01-20'),
      place: 'Esprit, Salle C1',
      maxParticipants: 80,
      nbParticipants: 20
    }
  ]);

  readonly conferences = this._conferences.asReadonly();

  incrementParticipants(id: number): void {
    this._conferences.update(list =>
      list.map(c =>
        c.id === id && c.nbParticipants < c.maxParticipants
          ? { ...c, nbParticipants: c.nbParticipants + 1 }
          : c
      )
    );
  }
}
