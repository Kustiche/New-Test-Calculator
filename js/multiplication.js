import { valueFirstOperand, valueSecondOperand } from './getOperandValues.js';
import { render } from './render.js';
import { firstOperand, secondOperand } from './view.js';

export function multiplication() {
  const sum = valueFirstOperand * valueSecondOperand;

  render(sum);
}
