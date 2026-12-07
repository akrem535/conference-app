import { Routes } from '@angular/router';
import { ConferencePage } from './components/conference-page/conference-page';
import { Notifications } from './components/notifications/notifications';
import { UserProfile } from './components/user-profile/user-profile';
import { FriendsList } from './components/friends-list/friends-list';

export const routes: Routes = [
    {path: '', redirectTo: 'conflist', pathMatch: 'full'},
    {path:'conflist', component:ConferencePage},
    {path:'notif', component:Notifications},
    {path:'profile', component:UserProfile},
    {path:'frineds', component:FriendsList}
];