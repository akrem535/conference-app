import { Component } from '@angular/core';
import { ConferenceList } from '../conference-list/conference-list';
import { ConferenceDetails } from '../conference-details/conference-details';
import { Conference } from '../../models/conference';

@Component({
  selector: 'app-conference-page',
  imports: [ConferenceList, ConferenceDetails],
  templateUrl: './conference-page.html',
  styleUrl: './conference-page.css'
})
export class ConferencePage {
  selectedConference: Conference | null = null;

  onConferenceSelected(conf: Conference): void {
    this.selectedConference = conf;
  }
}
