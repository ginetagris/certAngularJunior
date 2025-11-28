import { Component, computed, signal, WritableSignal, effect } from '@angular/core';
import { QUESTIONS, QuizQuestion } from './quiz-data';

interface UserAnswer {
  questionId: number;
  selectedIndex: number | null;
  isEvaluated: boolean;
}

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [],
  templateUrl: './quiz.component.html',
  styleUrls: ['./quiz.component.css']
})
export class QuizComponent {
  // Cargar preguntas (cuando completes los 50 en quiz-data)
  questions = QUESTIONS;

  // Estado: respuestas del usuario
  private answersSignal: WritableSignal<Record<number, UserAnswer>> = signal({});

  // Mostrar explicaciones global
  showAllExplanations = signal(false);

  // Computar puntuación
  score = computed(() => {
    let correct = 0;
    for (const q of this.questions) {
      const ans = this.answersSignal()[q.id];
      if (ans?.selectedIndex === q.correctIndex) correct++;
    }
    return { correct, total: this.questions.length };
  });

  // Efecto para logging (opcional)
  logEffect = effect(() => {
    const s = this.score();
    // console.log(`Score: ${s.correct}/${s.total}`);
  });

  selectAnswer(question: QuizQuestion, index: number) {
    const current = { ...this.answersSignal() };
    const prev = current[question.id] || {
      questionId: question.id,
      selectedIndex: null,
      isEvaluated: false
    };
    current[question.id] = {
      ...prev,
      selectedIndex: index
    };
    this.answersSignal.set(current);
  }

  evaluateQuestion(question: QuizQuestion) {
    const current = { ...this.answersSignal() };
    if (!current[question.id]) return;
    current[question.id] = {
      ...current[question.id],
      isEvaluated: true
    };
    this.answersSignal.set(current);
  }

  evaluateAll() {
    const current = { ...this.answersSignal() };
    for (const q of this.questions) {
      if (current[q.id]) {
        current[q.id] = { ...current[q.id], isEvaluated: true };
      }
    }
    this.answersSignal.set(current);
  }

  toggleAllExplanations() {
    this.showAllExplanations.update(v => !v);
  }

  resetAll() {
    this.answersSignal.set({});
    this.showAllExplanations.set(false);
  }

  // Helpers en template
  getAnswer(question: QuizQuestion): UserAnswer | null {
    return this.answersSignal()[question.id] || null;
  }

  isSelected(question: QuizQuestion, index: number): boolean {
    const ans = this.getAnswer(question);
    return ans?.selectedIndex === index;
  }

  isCorrect(question: QuizQuestion, index: number): boolean {
    return question.correctIndex === index;
  }

  showExplanation(question: QuizQuestion): boolean {
    const global = this.showAllExplanations();
    const ans = this.getAnswer(question);
    return global || !!ans?.isEvaluated;
  }

  questionStatusClass(question: QuizQuestion): string {
    const ans = this.getAnswer(question);
    if (!ans || ans.selectedIndex == null) return 'pending';
    if (ans.selectedIndex === question.correctIndex) return 'correct';
    return 'incorrect';
  }

  progressPercent(): number {
    const answered = Object.values(this.answersSignal()).filter(a => a.selectedIndex != null).length;
    if (!this.questions.length) return 0;
    return Math.round(answered * 100 / this.questions.length);
  }
}