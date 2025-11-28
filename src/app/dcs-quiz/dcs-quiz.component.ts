import { Component, computed, signal, WritableSignal } from '@angular/core';
import { DCS_QUESTIONS, QuizQuestion } from './dcs-quiz-data';

/**
 * Modelo interno para cada respuesta del usuario.
 */
interface UserAnswer {
  questionId: number;
  selectedIndex: number | null;
  evaluated: boolean;
}

@Component({
  selector: 'app-dcs-quiz',
  standalone: true,
  // Si quieres estilos separados, crea dcs-quiz.component.css y añádelo en styleUrls.
  templateUrl: './dcs-quiz.component.html',
  styleUrls: ['./dcs-quiz.component.css'],
})
export class DcsQuizComponent {
  questions: QuizQuestion[] = DCS_QUESTIONS;

  private answersState: WritableSignal<Record<number, UserAnswer>> = signal({});
  showAllExplanations = signal(false);

  score = computed(() => {
    let correct = 0;
    for (const q of this.questions) {
      const ans = this.answersState()[q.id];
      if (ans?.selectedIndex === q.correctIndex) {
        correct++;
      }
    }
    return { correct, total: this.questions.length };
  });

  answeredCount = computed(
    () =>
      Object.values(this.answersState()).filter(a => a.selectedIndex !== null)
        .length
  );

  selectOption(question: QuizQuestion, optionIndex: number): void {
    const current = { ...this.answersState() };
    const prev = current[question.id] || {
      questionId: question.id,
      selectedIndex: null,
      evaluated: false,
    };
    current[question.id] = {
      ...prev,
      selectedIndex: optionIndex,
    };
    this.answersState.set(current);
  }

  evaluateQuestion(question: QuizQuestion): void {
    const current = { ...this.answersState() };
    if (!current[question.id]) return;
    current[question.id] = {
      ...current[question.id],
      evaluated: true,
    };
    this.answersState.set(current);
  }

  evaluateAll(): void {
    const current = { ...this.answersState() };
    for (const q of this.questions) {
      if (current[q.id]) {
        current[q.id] = { ...current[q.id], evaluated: true };
      }
    }
    this.answersState.set(current);
  }

  toggleAllExplanations(): void {
    this.showAllExplanations.update(v => !v);
  }

  resetAll(): void {
    this.answersState.set({});
    this.showAllExplanations.set(false);
  }

  answerFor(question: QuizQuestion): UserAnswer | null {
    return this.answersState()[question.id] || null;
  }

  isSelected(question: QuizQuestion, i: number): boolean {
    return this.answerFor(question)?.selectedIndex === i;
  }

  isCorrect(question: QuizQuestion, i: number): boolean {
    return question.correctIndex === i;
  }

  showExplanation(question: QuizQuestion): boolean {
    const ans = this.answerFor(question);
    return this.showAllExplanations() || !!ans?.evaluated;
  }

  questionStatusClass(q: QuizQuestion): string {
    const ans = this.answerFor(q);
    if (!ans || ans.selectedIndex == null) return 'pending';
    return ans.selectedIndex === q.correctIndex ? 'correct' : 'incorrect';
  }

  progressPercent(): number {
    const total = this.questions.length || 1;
    return Math.round((this.answeredCount() / total) * 100);
  }
}