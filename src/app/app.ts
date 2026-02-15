import { Component, AfterViewInit, HostListener, signal } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { About } from './components/about/about';
import { Experience } from './components/experience/experience';
import { Projects } from './components/projects/projects';
import { Skills } from './components/skills/skills';
import { Education } from './components/education/education';
import { Achievements } from './components/achievements/achievements';
import { Contact } from './components/contact/contact';
import { Footer } from './components/footer/footer';
import { AiTools } from './components/ai-tools/ai-tools';
import { Chatbot } from './components/chatbot/chatbot';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Hero,
    About,
    Experience,
    Projects,
    Skills,
    Education,
    Achievements,
    Contact,
    Footer,
    AiTools,
    Chatbot
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements AfterViewInit {
  scrollProgress = signal(0);

  @HostListener('window:scroll')
  onScroll(): void {
    const totalScroll = document.documentElement.scrollTop;
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;

    if (windowHeight === 0) {
      this.scrollProgress.set(0);
    } else {
      const scroll = `${totalScroll / windowHeight}`;
      this.scrollProgress.set(Number(scroll) * 100);
    }
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  ngAfterViewInit(): void {
    this.initScrollAnimations();
  }

  private initScrollAnimations(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right').forEach((el) => {
      observer.observe(el);
    });
  }
}
