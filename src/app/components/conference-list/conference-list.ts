import { Component, Output, EventEmitter, inject, signal, computed } from '@angular/core';
import { UpperCasePipe, DatePipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Conference } from '../../models/conference';
import { ConferenceService } from '../../services/conference.service';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-conference-list',
  imports: [UpperCasePipe, DatePipe, NgClass, FormsModule],
  templateUrl: './conference-list.html',
  styleUrl: './conference-list.css'
})
export class ConferenceList {
  private conferenceService = inject(ConferenceService);
  private bookingService = inject(BookingService);

  searchText = signal('');
  selectedConference: Conference | null = null;

  @Output() conferenceSelected = new EventEmitter<Conference>();

  readonly filteredConferences = computed(() => {
    const search = this.searchText().toLowerCase().trim();
    return this.conferenceService.conferences().filter(c =>
      c.title.toLowerCase().includes(search)
    );
  });

  selectConference(conf: Conference): void {
    this.selectedConference = conf;
    this.conferenceSelected.emit(conf);
  }

  register(conf: Conference): void {
    this.bookingService.book(conf.id);
  }

  isBooked(id: number): boolean {
    return this.bookingService.isBooked(id);
  }

  onSearchChange(value: string): void {
    this.searchText.set(value);
  }
}
