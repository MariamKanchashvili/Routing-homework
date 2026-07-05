import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Students } from './students/students';
import { About } from './about/about';
import { ErrorComponent } from './error-component/error-component';

export const routes: Routes = [
    {
        path:"",
        component:Home
    },
    {
        path:"students",
        component:Students
    },
    {
        path:"about",
        component:About
    },
    {
        path:"**",
        component:ErrorComponent
    }
];
