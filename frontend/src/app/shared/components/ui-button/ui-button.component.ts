import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-ui-button',
  standalone: true,
  template: `
    <button
      [type]="type"
      class="btn"
      [class.btn--primary]="variant === 'primary'"
      [class.btn--secondary]="variant === 'secondary'"
      [disabled]="disabled"
    >
      <ng-content></ng-content>
    </button>
  `,
  styles: [`
    .btn {
      font-family: var(--font-body);
      font-size: 0.9375rem;
      font-weight: 600;
      letter-spacing: 0.02em;
      padding: 0.85rem 1.75rem;
      border-radius: var(--radius-sm);
      cursor: pointer;
      border: 1px solid transparent;
      transition: background-color var(--duration-fast) var(--ease-standard),
                  border-color var(--duration-fast) var(--ease-standard),
                  color var(--duration-fast) var(--ease-standard);
    }
    .btn:disabled {
      cursor: not-allowed;
      opacity: 0.6;
    }
    .btn--primary {
      background: var(--color-navy-900);
      color: var(--color-off-white);
      border-color: var(--color-navy-900);
    }
    .btn--primary:not(:disabled):hover {
      background: var(--color-navy-800);
    }
    .btn--secondary {
      background: transparent;
      color: var(--color-navy-900);
      border-color: var(--color-navy-900);
    }
    .btn--secondary:not(:disabled):hover {
      background: var(--color-navy-900);
      color: var(--color-off-white);
    }
  `],
})
export class UiButtonComponent {
  @Input() variant: 'primary' | 'secondary' = 'primary';
  @Input() type: 'button' | 'submit' = 'button';
  @Input() disabled = false;
}
