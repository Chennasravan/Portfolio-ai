import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SkillNode {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  categoryColor: string;
  label: string;
  category: 'frontend' | 'backend' | 'cloud' | 'tools' | 'core';
}

interface Connection {
  source: string;
  target: string;
}

@Component({
  selector: 'app-skill-network',
  imports: [CommonModule],
  templateUrl: './skill-network.html',
  styleUrl: './skill-network.css'
})
export class SkillNetwork implements AfterViewInit, OnDestroy {
  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  private ctx!: CanvasRenderingContext2D;
  private animationFrameId: number = 0;
  private nodes: SkillNode[] = [];
  private connections: Connection[] = [];
  private width = 0;
  private height = 0;
  private mouseX = 0;
  private mouseY = 0;
  private isHovering = false;

  // Configuration
  private readonly NODE_SPEED = 0.5;
  private readonly CONNECTION_DISTANCE = 200;
  private readonly MOUSE_RADIUS = 150;

  ngAfterViewInit(): void {
    this.initCanvas();
    this.createSkills();
    this.animate();

    // Safety check for layout stability
    setTimeout(() => {
      this.initCanvas();
      this.createSkills();
    }, 100);
  }

  ngOnDestroy(): void {
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }
  }

  @HostListener('window:resize')
  onResize(): void {
    this.initCanvas();
  }

  private hoveredNodeId: string | null = null;

  onMouseMove(event: MouseEvent): void {
    const rect = this.canvasRef.nativeElement.getBoundingClientRect();
    this.mouseX = event.clientX - rect.left;
    this.mouseY = event.clientY - rect.top;
    this.isHovering = true;

    // Find closest node for highlighting
    let closestDist = Infinity;
    let closestId: string | null = null;

    this.nodes.forEach(node => {
      const dx = node.x - this.mouseX;
      const dy = node.y - this.mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 50 && dist < closestDist) { // 50px hover radius
        closestDist = dist;
        closestId = node.id;
      }
    });

    this.hoveredNodeId = closestId;
  }

  onMouseLeave(): void {
    this.isHovering = false;
    this.hoveredNodeId = null;
  }

  private initCanvas(): void {
    const canvas = this.canvasRef.nativeElement;
    const parent = canvas.parentElement;
    if (parent) {
      this.width = parent.clientWidth;
      this.height = parent.clientHeight || 600;
      canvas.width = this.width;
      canvas.height = this.height;
    }
    this.ctx = canvas.getContext('2d')!;
  }

  private createSkills(): void {
    // Define Skills
    const skillsData: any[] = [
      // Frontend
      { id: 'angular', label: 'Angular', category: 'frontend', color: '#dd0031' },
      { id: 'ts', label: 'TypeScript', category: 'frontend', color: '#3178c6' },
      { id: 'js', label: 'JavaScript', category: 'frontend', color: '#f7df1e' },
      { id: 'html', label: 'HTML5', category: 'frontend', color: '#e34f26' },
      { id: 'css', label: 'CSS3', category: 'frontend', color: '#1572b6' },
      { id: 'rxjs', label: 'RxJS', category: 'frontend', color: '#b7178c' },

      // Backend
      { id: 'dotnet', label: '.NET Core', category: 'backend', color: '#512bd4' },
      { id: 'csharp', label: 'C#', category: 'backend', color: '#239120' },
      { id: 'ef', label: 'Entity Framework', category: 'backend', color: '#68217a' },
      { id: 'sql', label: 'SQL Server', category: 'backend', color: '#cc2927' },
      { id: 'api', label: 'REST APIs', category: 'backend', color: '#009688' },

      // Cloud/DevOps
      { id: 'azure', label: 'Azure', category: 'cloud', color: '#0078d4' },
      { id: 'git', label: 'Git', category: 'tools', color: '#f05032' },
      { id: 'devops', label: 'CI/CD', category: 'cloud', color: '#0078d7' },

      // Concepts
      { id: 'dsa', label: 'DSA', category: 'core', color: '#ffffff' },
      { id: 'system', label: 'System Design', category: 'core', color: '#a78bfa' },
      { id: 'ai', label: 'AI Tools', category: 'tools', color: '#22d3ee' }
    ];

    // Define Connections
    this.connections = [
      { source: 'angular', target: 'ts' },
      { source: 'angular', target: 'rxjs' },
      { source: 'angular', target: 'html' },
      { source: 'ts', target: 'js' },
      { source: 'html', target: 'css' },

      { source: 'dotnet', target: 'csharp' },
      { source: 'dotnet', target: 'ef' },
      { source: 'dotnet', target: 'sql' },
      { source: 'dotnet', target: 'api' },
      { source: 'dotnet', target: 'azure' },

      { source: 'dotnet', target: 'angular' },
      { source: 'api', target: 'angular' },

      { source: 'git', target: 'devops' },
      { source: 'azure', target: 'devops' },

      { source: 'dsa', target: 'csharp' },
      { source: 'dsa', target: 'ts' },
      { source: 'system', target: 'api' },
      { source: 'system', target: 'sql' },
      { source: 'ai', target: 'ts' },
      { source: 'ai', target: 'csharp' }
    ];

    // Initialize Nodes
    this.nodes = skillsData.map(s => {
      let catColor = '#ffffff';
      switch (s.category) {
        case 'frontend': catColor = '#22d3ee'; break; // Cyan
        case 'backend': catColor = '#a78bfa'; break;  // Purple
        case 'cloud': catColor = '#22c55e'; break;    // Green
        case 'tools': catColor = '#f472b6'; break;    // Pink
        case 'core': catColor = '#e2e8f0'; break;     // Gray
      }

      return {
        ...s,
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * this.NODE_SPEED,
        vy: (Math.random() - 0.5) * this.NODE_SPEED,
        radius: s.category === 'core' ? 6 : (s.category === 'tools' ? 4 : 5),
        categoryColor: catColor,
        category: s.category as any
      };
    });
  }

  private animate(): void {
    this.updateModules();
    this.draw();
    this.animationFrameId = requestAnimationFrame(() => this.animate());
  }

  private updateModules(): void {
    this.nodes.forEach(node => {
      // Move
      node.x += node.vx;
      node.y += node.vy;

      // Bounce off walls
      if (node.x < 0 || node.x > this.width) node.vx *= -1;
      if (node.y < 0 || node.y > this.height) node.vy *= -1;

      // Mouse Interaction
      if (this.isHovering) {
        const dx = node.x - this.mouseX;
        const dy = node.y - this.mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < this.MOUSE_RADIUS) {
          const force = (this.MOUSE_RADIUS - dist) / this.MOUSE_RADIUS;
          const angle = Math.atan2(dy, dx);

          node.x += Math.cos(angle) * force * 2;
          node.y += Math.sin(angle) * force * 2;
        }
      }
    });
  }

  private draw(): void {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // Draw Connections
    this.ctx.lineWidth = 1;
    this.connections.forEach(conn => {
      const source = this.nodes.find(n => n.id === conn.source);
      const target = this.nodes.find(n => n.id === conn.target);

      if (source && target) {
        const dx = source.x - target.x;
        const dy = source.y - target.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < this.CONNECTION_DISTANCE) {
          let opacity = 1 - (dist / this.CONNECTION_DISTANCE);
          let strokeColor = `rgba(148, 163, 184, ${opacity * 0.5})`;

          // Interaction Highlighting
          if (this.hoveredNodeId) {
            const isConnected = conn.source === this.hoveredNodeId || conn.target === this.hoveredNodeId;
            if (isConnected) {
              strokeColor = `rgba(255, 255, 255, 0.8)`; // Bright white for connected
              this.ctx.lineWidth = 2; // Thicker highlight
            } else {
              strokeColor = `rgba(148, 163, 184, 0.1)`; // Dim unrelated
              this.ctx.lineWidth = 1;
            }
          }

          this.ctx.strokeStyle = strokeColor;
          this.ctx.beginPath();
          this.ctx.moveTo(source.x, source.y);
          this.ctx.lineTo(target.x, target.y);
          this.ctx.stroke();
          this.ctx.lineWidth = 1; // Reset width
        }
      }
    });

    // Draw Nodes
    this.nodes.forEach(node => {
      let alpha = 1;

      if (this.hoveredNodeId) {
        // Dim if not the hovered node AND not connected to it
        const isHovered = node.id === this.hoveredNodeId;
        const isConnected = this.connections.some(c =>
          (c.source === this.hoveredNodeId && c.target === node.id) ||
          (c.target === this.hoveredNodeId && c.source === node.id)
        );

        if (!isHovered && !isConnected) {
          alpha = 0.2; // Dim unrelated nodes
        }
      }

      this.ctx.globalAlpha = alpha;

      // Glow (only for highlighted or normal state)
      if (alpha > 0.5) {
        this.ctx.shadowBlur = 10;
        this.ctx.shadowColor = node.color;
      } else {
        this.ctx.shadowBlur = 0;
      }

      // Category Ring
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.radius + (node.id === this.hoveredNodeId ? 6 : 4), 0, Math.PI * 2);
      this.ctx.strokeStyle = node.categoryColor;
      this.ctx.lineWidth = node.id === this.hoveredNodeId ? 2.5 : 1.5;
      this.ctx.stroke();

      // Node Body
      this.ctx.beginPath();
      this.ctx.arc(node.x, node.y, node.radius + (node.id === this.hoveredNodeId ? 2 : 0), 0, Math.PI * 2);
      this.ctx.fillStyle = node.color;
      this.ctx.fill();

      // Label (Always visible but dimmed if needed)
      const textColor = getComputedStyle(document.documentElement).getPropertyValue('--text-primary').trim();
      this.ctx.fillStyle = textColor || '#ffffff';
      this.ctx.font = (node.id === this.hoveredNodeId ? 'bold 14px' : '12px') + ' Inter';
      this.ctx.textAlign = 'center';
      this.ctx.fillText(node.label, node.x, node.y + node.radius + 15);

      this.ctx.shadowBlur = 0;
      this.ctx.globalAlpha = 1; // Reset
    });
  }
}
