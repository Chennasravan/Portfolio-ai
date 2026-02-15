import { Component, signal, ViewChild, ElementRef, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeminiService } from '../../services/gemini.service';

interface ChatMessage {
  role: 'user' | 'ai';
  content: string;
  timestamp: Date;
  typing?: boolean;
}

@Component({
  selector: 'app-chatbot',
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.html',
  styleUrl: './chatbot.css'
})
export class Chatbot implements AfterViewChecked {
  @ViewChild('chatBody') chatBody!: ElementRef;

  isOpen = signal(false);
  isTyping = signal(false);
  userInput = '';
  hasNewMessage = signal(true);

  messages: ChatMessage[] = [
    {
      role: 'ai',
      content: "Hi! 👋 I'm Sravan's AI assistant (powered by Gemini). Ask me anything about his skills, experience, or projects!",
      timestamp: new Date()
    }
  ];

  constructor(private geminiService: GeminiService) { }

  suggestedQuestions = [
    'What AI tools does Sravan use?',
    'Tell me about his experience',
    'What is vibe coding?',
    'What projects has he built?'
  ];

  /* Legacy knowledge base removed in favor of Gemini Service */

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  toggleChat(): void {
    this.isOpen.update(v => !v);
    this.hasNewMessage.set(false);

    if (!this.isOpen()) {
      this.messages = [
        {
          role: 'ai',
          content: "Hi! 👋 I'm Sravan's AI assistant (powered by Gemini). Ask me anything about his skills, experience, or projects!",
          timestamp: new Date()
        }
      ];
      this.userInput = '';
      this.isTyping.set(false);
    }
  }

  async sendMessage(): Promise<void> {
    if (!this.userInput.trim()) return;

    const userMsg = this.userInput.trim();
    this.messages.push({
      role: 'user',
      content: userMsg,
      timestamp: new Date()
    });

    this.userInput = '';
    this.isTyping.set(true);

    try {
      const response = await this.geminiService.generateResponse(userMsg);

      this.messages.push({
        role: 'ai',
        content: response,
        timestamp: new Date()
      });
    } catch (error) {
      this.messages.push({
        role: 'ai',
        content: "Oops! I encountered an error connecting to Gemini. Please try again later.",
        timestamp: new Date()
      });
    } finally {
      this.isTyping.set(false);
    }
  }

  askSuggested(question: string): void {
    this.userInput = question;
    this.sendMessage();
  }

  private scrollToBottom(): void {
    try {
      if (this.chatBody) {
        this.chatBody.nativeElement.scrollTop = this.chatBody.nativeElement.scrollHeight;
      }
    } catch (e) { }
  }

  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.sendMessage();
    }
  }
}
