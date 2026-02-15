import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  techStack: string[];
  icon: string;
  gradient: string;
  status: string;
}

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  projects: Project[] = [
    {
      title: 'EBRD Investment Platform',
      subtitle: 'European Bank for Reconstruction and Development',
      description: 'Enterprise investment platform supporting investor land acquisition near the Suez Canal with real-time communication between investors and government authorities.',
      features: [
        'Real-time API communication between investors & government authorities',
        'Secure approval system for investment requests',
        'Role-based access & approval mechanisms',
        'Compliance with industrial land use regulations'
      ],
      techStack: ['Angular', 'TypeScript', '.NET Core', 'REST APIs', 'MS SQL Server', 'Azure DevOps'],
      icon: 'fas fa-landmark',
      gradient: 'linear-gradient(135deg, #0d86ee, #22d3ee)',
      status: 'Ongoing'
    },
    {
      title: 'TRANSFORA',
      subtitle: 'Enterprise Workflow & Business Process Automation',
      description: 'Enterprise platform designed to digitalize and automate business forms and workflows, reducing manual effort and process turnaround time.',
      features: [
        'Configurable workflow automation tools for business users',
        'Dynamic digital forms: creation, submission, validation & approval',
        'Multi-client & internal project integration',
        'Role-based access control & secure data handling'
      ],
      techStack: ['Angular', 'TypeScript', '.NET Core', 'REST APIs', 'MS SQL Server', 'Azure DevOps'],
      icon: 'fas fa-cogs',
      gradient: 'linear-gradient(135deg, #a78bfa, #6366f1)',
      status: 'ongoing'
    },
    {
      title: 'Patient Management System',
      subtitle: 'Healthcare Information Management',
      description: 'Comprehensive system to streamline and automate patient information management for healthcare providers with secure access controls.',
      features: [
        'Patient data management: personal info, medical history & contacts',
        'Appointment scheduling & management for patients',
        'Admin interface for managing data, appointments & user roles',
        'Role-based authentication & authorization for sensitive data'
      ],
      techStack: ['Angular', 'TypeScript', '.NET Core', 'REST APIs', 'MS SQL Server'],
      icon: 'fas fa-heartbeat',
      gradient: 'linear-gradient(135deg, #22c55e, #06b6d4)',
      status: 'Completed'
    }
  ];
  // 3D Tilt Effect
  onMouseMove(event: MouseEvent, card: HTMLElement): void {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    // Calculate rotation (-10deg to 10deg)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -5; // Inverted X axis
    const rotateY = ((x - centerX) / centerX) * 5;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.transition = 'transform 0.1s ease-out';
  }

  onMouseLeave(card: HTMLElement): void {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
    card.style.transition = 'transform 0.5s ease-out';
  }
}
