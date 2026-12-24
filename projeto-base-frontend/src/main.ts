import {bootstrapApplication} from '@angular/platform-browser';
import {provideHttpClient} from '@angular/common/http';
import {Saudacao} from './app/saudacao/saudacao';

bootstrapApplication(Saudacao, {providers: [provideHttpClient()]}).catch(console.error);
