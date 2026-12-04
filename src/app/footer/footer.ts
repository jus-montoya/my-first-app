import { Proficiency } from './../proficiency';
import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-footer',
  styleUrl: './footer.css',
  templateUrl: './footer.html',
})
export class Footer {
  fullName = input.required<string>();
  proficiencies = input.required<Proficiency[]>();

  year = new Date().getFullYear();
}
