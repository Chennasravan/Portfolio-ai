import { Component, OnInit, OnDestroy, signal, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

interface AiTool {
  name: string;
  icon: string;
  description: string;
  useCase: string;
  gradient: string;
  stats: string;
}

@Component({
  selector: 'app-ai-tools',
  imports: [CommonModule],
  templateUrl: './ai-tools.html',
  styleUrl: './ai-tools.css'
})
export class AiTools implements OnInit, OnDestroy {
  currentPrompt = signal('');
  currentResponse = signal('');
  isGenerating = signal(false);

  private promptInterval: any;
  private charIndex = 0;
  private currentDemoIndex = 0;

  constructor(private cdr: ChangeDetectorRef) { }

  tools: AiTool[] = [
    {
      name: 'Claude Code',
      icon: 'fas fa-brain',
      description: 'AI pair programming assistant for complex logic, debugging, and full-stack development.',
      useCase: 'Used for writing business logic, debugging production issues, and code reviews with AI-powered analysis.',
      gradient: 'linear-gradient(135deg, #d97706, #f59e0b)',
      stats: 'Complex Logic & Debugging'
    },
    {
      name: 'Cursor',
      icon: 'fas fa-bolt',
      description: 'AI-first code editor with intelligent autocomplete and in-line code generation.',
      useCase: 'Primary code editor with AI tab-complete, inline edits, and multi-file context awareness.',
      gradient: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
      stats: 'AI-First Editor'
    },
    {
      name: 'Antigravity',
      icon: 'fas fa-rocket',
      description: "Google DeepMind's advanced AI coding assistant for enterprise-grade development.",
      useCase: 'Building full components, writing tests, and scaffolding entire project structures with AI guidance.',
      gradient: 'linear-gradient(135deg, #0d86ee, #22d3ee)',
      stats: 'Enterprise Projects'
    },
    {
      name: 'OpenAI Codex',
      icon: 'fas fa-microchip',
      description: 'AI-powered code generation engine for rapid prototyping and automation.',
      useCase: 'Automating repetitive code patterns, generating SQL queries, and creating API endpoints.',
      gradient: 'linear-gradient(135deg, #059669, #22c55e)',
      stats: 'Code Generation'
    }
  ];

  demos = [
    { prompt: '> Generate an Angular component for user dashboard...', response: '✓ Created DashboardComponent with 3 widgets, charts, and responsive grid layout' },
    { prompt: '> Debug the authentication middleware issue...', response: '✓ Found: Token expiry not checked before refresh. Fixed with pre-validation guard.' },
    { prompt: '> Optimize the SQL query for reports...', response: '✓ Added indexed columns, replaced subquery with CTE. Query time: 3.2s → 0.18s' },
    { prompt: '> Create REST API for patient management...', response: '✓ Generated CRUD endpoints with validation, DTOs, and role-based authorization' }
  ];

  ngOnInit(): void {
    this.startDemo();
  }

  ngOnDestroy(): void {
    if (this.promptInterval) {
      clearInterval(this.promptInterval);
    }
  }

  private startDemo(): void {
    this.typeNextDemo();
  }

  private typeNextDemo(): void {
    const demo = this.demos[this.currentDemoIndex];
    this.currentPrompt.set('');
    this.currentResponse.set('');
    this.isGenerating.set(false);
    this.charIndex = 0;

    // Type prompt
    const promptTimer = setInterval(() => {
      if (this.charIndex < demo.prompt.length) {
        this.currentPrompt.update(val => val + demo.prompt[this.charIndex]);
        this.charIndex++;
        this.cdr.detectChanges(); // Force check
      } else {
        clearInterval(promptTimer);
        this.isGenerating.set(true);
        this.cdr.detectChanges();

        // Show response after a delay
        setTimeout(() => {
          this.currentResponse.set(demo.response);
          this.isGenerating.set(false);
          this.cdr.detectChanges();

          // Move to next demo
          setTimeout(() => {
            this.currentDemoIndex = (this.currentDemoIndex + 1) % this.demos.length;
            this.typeNextDemo();
            this.cdr.detectChanges();
          }, 3000);
        }, 1500);
      }
    }, 40);
  }
}
