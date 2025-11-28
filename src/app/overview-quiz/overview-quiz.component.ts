import { Component, computed, signal, WritableSignal } from '@angular/core';
import { OVERVIEW_QUESTIONS, QuizQuestion } from './overview-quiz-data';

interface UserAnswer {
  questionId: number;
  selectedIndex: number | null;
  evaluated: boolean;
}

@Component({
  selector: 'app-overview-quiz',
  standalone: true,
  imports: [],
  templateUrl: './overview-quiz.component.html',
  styleUrls: ['./overview-quiz.component.css']
})
export class OverviewQuizComponent {
  questions = OVERVIEW_QUESTIONS;
  answers: WritableSignal<Record<number, UserAnswer>> = signal({});
  showAll = signal(false);

  score = computed(() => {
    let correct = 0;
    for (const q of this.questions) {
      const ans = this.answers()[q.id];
      if (ans?.selectedIndex === q.correctIndex) correct++;
    }
    return { correct, total: this.questions.length };
  });

  answeredCount = computed(() => Object.values(this.answers()).filter(a => a.selectedIndex != null).length);

  select(q: QuizQuestion, idx: number) {
    const copy = { ...this.answers() };
    const prev = copy[q.id] || { questionId: q.id, selectedIndex: null, evaluated: false };
    copy[q.id] = { ...prev, selectedIndex: idx };
    this.answers.set(copy);
  }

  evaluateOne(q: QuizQuestion) {
    const copy = { ...this.answers() };
    if (!copy[q.id]) return;
    copy[q.id].evaluated = true;
    this.answers.set(copy);
  }

  evaluateAll() {
    const copy = { ...this.answers() };
    for (const q of this.questions) {
      if (copy[q.id]) copy[q.id].evaluated = true;
    }
    this.answers.set(copy);
  }

  toggleExplanations() {
    this.showAll.update(v => !v);
  }

  reset() {
    this.answers.set({});
    this.showAll.set(false);
  }

  answerFor(q: QuizQuestion): UserAnswer | null {
    return this.answers()[q.id] || null;
  }

  isSelected(q: QuizQuestion, idx: number): boolean {
    return this.answerFor(q)?.selectedIndex === idx;
  }

  isCorrect(q: QuizQuestion, idx: number): boolean {
    return q.correctIndex === idx;
  }

  showExplanation(q: QuizQuestion): boolean {
    const ans = this.answerFor(q);
    return this.showAll() || !!ans?.evaluated;
  }

  statusClass(q: QuizQuestion): string {
    const ans = this.answerFor(q);
    if (!ans || ans.selectedIndex == null) return 'pending';
    if (ans.selectedIndex === q.correctIndex) return 'correct';
    return 'incorrect';
  }

  progressPercent(): number {
    return this.questions.length
      ? Math.round((this.answeredCount() / this.questions.length) * 100)
      : 0;
  }
}