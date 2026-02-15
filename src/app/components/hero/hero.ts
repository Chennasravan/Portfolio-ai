import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.css'
})
export class Hero implements OnInit, OnDestroy {
  roles: string[] = [
    'Software Engineer',
    'Angular Developer',
    '.NET Core Developer',
    'Full Stack Developer',
    'AI-Powered Vibe Coder'
  ];

  currentRole = signal('');
  private roleIndex = 0;
  private charIndex = 0;
  private isDeleting = false;
  private timer: any;

  ngOnInit(): void {
    this.typeRole();
  }

  ngOnDestroy(): void {
    if (this.timer) clearTimeout(this.timer);
  }

  private typeRole(): void {
    const currentFullRole = this.roles[this.roleIndex];

    if (this.isDeleting) {
      this.currentRole.set(currentFullRole.substring(0, this.charIndex - 1));
      this.charIndex--;
    } else {
      this.currentRole.set(currentFullRole.substring(0, this.charIndex + 1));
      this.charIndex++;
    }

    let delay = this.isDeleting ? 40 : 80;

    if (!this.isDeleting && this.charIndex === currentFullRole.length) {
      delay = 2000; // Pause at full text
      this.isDeleting = true;
    } else if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.roleIndex = (this.roleIndex + 1) % this.roles.length;
      delay = 400;
    }

    this.timer = setTimeout(() => this.typeRole(), delay);
  }
}
