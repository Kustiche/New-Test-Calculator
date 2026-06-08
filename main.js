import { add } from './js/add.js';
import { form, operator, OPERATORS } from './js/view.js';

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const isOperatorAdd = operator.value === OPERATORS.ADD;

  if (isOperatorAdd) {
    add();
  }
});
