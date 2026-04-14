import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AddmikeComponent } from './addmike/addmike.component';
import { MikeListComponent } from './mike-list/mike-list.component';
import { MikeEditComponent } from './mike-edit/mike-edit.component';
import { InvalidPathComponent } from './invalid-path/invalid-path.component';
import { MikeViewComponent } from './mike-view/mike-view.component';

export const routes: Routes = [
    {
        path:'',
        title: 'Home',
        pathMatch: 'full',
        component: HomeComponent
    },
    {
        path: 'mikes',
        title: 'Mikes List',
        component: MikeListComponent
    },
    {
        path: 'addMike',
        title: 'Add Mike',
        component: AddmikeComponent
    },
    {
        path: 'viewMike',
        title: 'View Mike (enter ID)',
        component: MikeViewComponent
    },
    {
        path: 'viewMike/:id',
        title: 'View Mike',
        component: MikeViewComponent
    },
    {
        path: 'editMike/:id',
        title: 'Edit Mike',
        component: MikeEditComponent
    },
    {
        path: 'invalid',
        title: 'Not valid',
        component: InvalidPathComponent
    },
    {
        path: '**',
        redirectTo: 'invalid',
        pathMatch: 'full'
    }
];
