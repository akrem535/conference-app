import { Injectable, signal, computed, inject } from '@angular/core';
import { ConferenceService } from './conference.service';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private conferenceService = inject(ConferenceService);

  private _bookedIds = signal<Set<number>>(new Set());

  readonly bookedIds = this._bookedIds.asReadonly();

  readonly bookingCount = computed(() => this._bookedIds().size);

  book(id: number): void {
    const conf = this.conferenceService.conferences().find(c => c.id === id);
    if (!conf || conf.nbParticipants >= conf.maxParticipants) return;
    if (this._bookedIds().has(id)) return;

    this.conferenceService.incrementParticipants(id);
    this._bookedIds.update(set => new Set([...set, id]));
  }

  isBooked(id: number): boolean {
    return this._bookedIds().has(id);
  }
}
