import { add } from './js/add.js';
import { division } from './js/division.js';
import { getOperandValues } from './js/getOperandValues.js';
import { multiplication } from './js/multiplication.js';
import { subtraction } from './js/subtraction.js';
import { form, operator, OPERATORS } from './js/view.js';

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const operatorValues = operator.value;

  getOperandValues();

  switch (operatorValues) {
    case OPERATORS.ADD:
      add();
      break;
    case OPERATORS.MINUS:
      subtraction();
      break;
    case OPERATORS.MULTIPLICATION:
      multiplication();
      break;
    case OPERATORS.DIVISION:
      division();
      break;
  }
});
