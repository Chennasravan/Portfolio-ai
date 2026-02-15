import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  current: boolean;
  description: string[];
  techStack: string[];
}

@Component({
  selector: 'app-experience',
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.css'
})
export class Experience {
  experiences: ExperienceItem[] = [
    {
      role: 'Associate Software Engineer',
      company: 'Agility E Services Pvt. Ltd.',
      period: 'July 2024 — Present',
      current: true,
      description: [
        'Contributing to the development of an enterprise investment platform for the European Bank for Reconstruction and Development (EBRD)',
        'Developed and maintained RESTful APIs using .NET / .NET Core, implementing business logic, validations, and secure data handling',
        'Built responsive UI components using Angular and TypeScript, improving usability and cross-device compatibility',
        'Designed and optimized MS SQL Server tables, queries, and stored procedures for efficient data retrieval',
        'Resolved production and UAT issues through debugging and root cause analysis, improving system stability',
        'Integrated internal and third-party APIs to enhance system interoperability',
        'Worked with Azure DevOps CI/CD pipelines to manage builds and deployments across Dev, QA, UAT, and Production',
        'Followed best practices in Git, code reviews, and collaborated closely with cross-functional teams in Agile sprints'
      ],
      techStack: ['Angular', 'TypeScript', '.NET Core', 'C#', 'MS SQL Server', 'Azure DevOps', 'REST APIs', 'Entity Framework']
    }
  ];
}
