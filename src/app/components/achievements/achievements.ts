import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Achievement {
  title: string;
  description: string;
  icon: string;
  color: string;
  stat?: string;
}

@Component({
  selector: 'app-achievements',
  imports: [CommonModule],
  templateUrl: './achievements.html',
  styleUrl: './achievements.css'
})
export class Achievements {
  achievements: Achievement[] = [
    {
      title: 'LeetCode Problem Solver',
      description: 'Solved 230+ Data Structures & Algorithms problems on LeetCode using Java',
      icon: 'fas fa-code',
      color: '#f59e0b',
      stat: '230+'
    },
    {
      title: 'HackerRank Certified',
      description: 'Earned 5+ HackerRank badges with 3-Star rating in Java programming',
      icon: 'fas fa-star',
      color: '#22c55e',
      stat: '5+'
    },
    {
      title: 'Technical Club Leader',
      description: 'Led a college Technical Club, organizing multiple technical events and competitions',
      icon: 'fas fa-users',
      color: '#22d3ee',
      stat: 'Lead'
    }
  ];
}
