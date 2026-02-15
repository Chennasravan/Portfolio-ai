import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
  icon: string;
}

@Component({
  selector: 'app-education',
  imports: [CommonModule],
  templateUrl: './education.html',
  styleUrl: './education.css'
})
export class Education {
  educationList: EducationItem[] = [
    {
      degree: 'Bachelors of Technology',
      field: 'Computer Science and Engineering',
      institution: 'JNTUH University College Of Engineering Sultanpur',
      location: 'Sangareddy',
      period: '2021 — 2024',
      grade: 'CGPA: 7.6',
      icon: 'fas fa-graduation-cap'
    },
    {
      degree: 'Diploma',
      field: 'Computer Engineering',
      institution: 'Govt Polytechnic Warangal',
      location: 'Warangal',
      period: '2018 — 2021',
      grade: 'CGPA: 9.4',
      icon: 'fas fa-award'
    },
    {
      degree: '10th / SSC',
      field: 'Secondary School Certificate',
      institution: 'Fusion E/M High School',
      location: 'Warangal',
      period: '2017 — 2018',
      grade: 'CGPA: 9.2',
      icon: 'fas fa-school'
    }
  ];
}
