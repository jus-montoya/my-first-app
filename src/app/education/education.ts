import { Component, input } from '@angular/core';

@Component({
  selector: 'app-education',
  templateUrl: './education.html',
  styleUrl: './education.css'
})
export class Education {
  school = input.required<string>();
  program = input.required<string>();
  years = input.required<string>();
}