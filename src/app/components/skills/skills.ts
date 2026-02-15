import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillNetwork } from '../skill-network/skill-network';

interface SkillCategory {
  title: string;
  icon: string;
  color: string;
  skills: Skill[];
}

interface Skill {
  name: string;
  icon: string;
}

@Component({
  selector: 'app-skills',
  imports: [CommonModule, SkillNetwork],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {
  categories: SkillCategory[] = [
    {
      title: 'Backend',
      icon: 'fas fa-server',
      color: '#a78bfa',
      skills: [
        { name: 'C#', icon: 'fas fa-code' },
        { name: '.NET Core', icon: 'fas fa-cube' },
        { name: 'Entity Framework', icon: 'fas fa-database' },
        { name: 'REST APIs', icon: 'fas fa-plug' },
        { name: 'LINQ', icon: 'fas fa-filter' }
      ]
    },
    {
      title: 'Frontend',
      icon: 'fas fa-palette',
      color: '#22d3ee',
      skills: [
        { name: 'Angular', icon: 'fab fa-angular' },
        { name: 'TypeScript', icon: 'fas fa-code' },
        { name: 'JavaScript', icon: 'fab fa-js-square' },
        { name: 'HTML5', icon: 'fab fa-html5' },
        { name: 'CSS3', icon: 'fab fa-css3-alt' }
      ]
    },
    {
      title: 'Databases',
      icon: 'fas fa-database',
      color: '#f59e0b',
      skills: [
        { name: 'MS SQL Server', icon: 'fas fa-database' },
        { name: 'MySQL', icon: 'fas fa-database' },
        { name: 'PostgreSQL', icon: 'fas fa-database' },
        { name: 'Stored Procedures', icon: 'fas fa-cog' },
        { name: 'Query Optimization', icon: 'fas fa-tachometer-alt' }
      ]
    },
    {
      title: 'DevOps & Tools',
      icon: 'fas fa-tools',
      color: '#22c55e',
      skills: [
        { name: 'Azure DevOps', icon: 'fab fa-microsoft' },
        { name: 'CI/CD Pipelines', icon: 'fas fa-infinity' },
        { name: 'Git & GitHub', icon: 'fab fa-git-alt' },
        { name: 'Multi-Env Deploy', icon: 'fas fa-cloud-upload-alt' },
        { name: 'VS Code', icon: 'fas fa-laptop-code' }
      ]
    },
    {
      title: 'Concepts',
      icon: 'fas fa-brain',
      color: '#ef4444',
      skills: [
        { name: 'Data Structures', icon: 'fas fa-project-diagram' },
        { name: 'Agile / Scrum', icon: 'fas fa-users' },
        { name: 'Debugging', icon: 'fas fa-bug' },
        { name: 'Code Reviews', icon: 'fas fa-search' },
        { name: 'Problem Solving', icon: 'fas fa-puzzle-piece' }
      ]
    },
    {
      title: 'AI & Vibe Coding',
      icon: 'fas fa-wand-magic-sparkles',
      color: '#ec4899',
      skills: [
        { name: 'Claude Code', icon: 'fas fa-robot' },
        { name: 'Cursor', icon: 'fas fa-bolt' },
        { name: 'Antigravity', icon: 'fas fa-rocket' },
        { name: 'OpenAI Codex', icon: 'fas fa-brain' },
        { name: 'AI-Assisted Dev', icon: 'fas fa-wand-magic-sparkles' }
      ]
    }
  ];
}
