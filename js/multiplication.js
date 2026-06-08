import { render } from './render.js';
import { firstOperand, secondOperand } from './view.js';

export function multiplication() {
  const valueFirstOperand = Number(firstOperand.value);
  const valueSecondOperand = Number(secondOperand.value);

  const sum = valueFirstOperand * valueSecondOperand;

  render(sum);
}
