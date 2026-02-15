import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  contactMethods = [
    {
      icon: 'fas fa-envelope',
      label: 'Email',
      value: 'sravanchenna09@gmail.com',
      link: 'mailto:sravanchenna09@gmail.com',
      color: '#ef4444'
    },
    {
      icon: 'fas fa-phone',
      label: 'Phone',
      value: '+91 8106977296',
      link: 'tel:+918106977296',
      color: '#22c55e'
    },
    {
      icon: 'fab fa-linkedin-in',
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      link: 'https://linkedin.com/in/sravanchenna',
      color: '#0077b5'
    }
  ];

  socialLinks = [
    { icon: 'fab fa-github', link: 'https://github.com/sravanchenna', label: 'GitHub' },
    { icon: 'fab fa-linkedin-in', link: 'https://linkedin.com/in/sravanchenna', label: 'LinkedIn' },
    { icon: 'fab fa-hackerrank', link: 'https://hackerrank.com/sravanchenna', label: 'HackerRank' }
  ];
}
