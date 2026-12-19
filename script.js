const printButton = document.querySelector('#print-pdf');
printButton.hidden = false;
printButton.addEventListener('click', () => window.print());

const week = {
  lessons: [6, 8, 5, 10, 7, 4, 2],
  payments: [14000, 8000, 11500, 6000, 17500, 9000, 4000]
};
const controls = document.querySelectorAll('.switch button');
const bars = document.querySelectorAll('.bars span');
const metric = document.querySelector('#metric');

function showWeek(view) {
  const amounts = week[view];
  const maximum = Math.max(...amounts);
  const total = amounts.reduce((sum, amount) => sum + amount, 0);
  metric.textContent = view === 'lessons' ? `${total} занятия` : `${total.toLocaleString('ru-RU')} ₽`;
  controls.forEach(button => button.setAttribute('aria-pressed', button.dataset.view === view));
  bars.forEach((bar, index) => {
    const amount = amounts[index];
    bar.style.setProperty('--height', `${amount / maximum * 100}%`);
    bar.classList.toggle('peak', amount === maximum);
    bar.title = view === 'lessons' ? `Занятий за день — ${amount}` : `${amount.toLocaleString('ru-RU')} ₽`;
  });
}

controls.forEach(button => button.addEventListener('click', () => showWeek(button.dataset.view)));
showWeek('lessons');
