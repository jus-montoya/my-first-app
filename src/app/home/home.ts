import { Proficiency } from '../proficiency';
import { ProfileCard } from '../profile-card/profile-card';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Skills } from '../skills/skills';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { Education } from '../education/education';

@Component({
  imports: [RouterOutlet, ProfileCard, Header, Skills, Footer, Education],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  fullName = 'Justine S. Montoya';
  location = 'Bamban, Tarlac';
  email = 'jus@gmail.com';
  phone = '0999 999 9999';

  profile = 'I am a student interested in web development. I enjoy learning new technologies and building useful applications.';

  skills = [
    'HTML and CSS',
    'JavaScript',
    'TypeScript',
    'Angular',
    'Web Accessibility Basics'
  ];

  proficiencies: Proficiency[] = [
    { tool: 'Visual Studio Code', level: 'Advanced' },
    { tool: 'Git and GitHub', level: 'Intermediate' },
    { tool: 'Node.js and npm', level: 'Intermediate' },
    { tool: 'Angular CLI', level: 'Beginner' }
  ];

  message = 'Click any skill above to select it.';

  school = 'Holy Angel University';
  program = 'Bachelor of Science in Information Technology - with Area of Specialization in Web Development';
  educationYears = '2024 - Present';

  // Runs when the Skills component emits a skillSelected event.
  onSkillSelected(skill: string) {
    this.message = `You selected: ${skill}`;
  }
}
