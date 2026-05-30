const form = document.querySelector('form');
const dayInput = document.getElementById('day');
const monthInput = document.getElementById('month');
const yearInput = document.getElementById('year');

const yearResult = document.querySelector('.year-count');
const monthResult = document.querySelector('.month-count');
const dayResult = document.querySelector('.day-count');

const validateInput = (input, max, id) => {
  const wrapper = input.closest('.input-wrapper');
  const errorMsg = document.getElementById(`${id}-error`);
  
  if (!input.value) {
    wrapper.classList.add('error');
    errorMsg.textContent = 'This field is required';
    return false;
  }
  
  const val = parseInt(input.value);
  if (isNaN(val) || val < 1 || val > max) {
    wrapper.classList.add('error');
    errorMsg.textContent = `Must be a valid ${id}`;
    return false;
  }
  
  wrapper.classList.remove('error');
  errorMsg.textContent = '';
  return true;
};

const animateValue = (element, start, end, duration) => {
  if (start === end) return;
  const range = end - start;
  let current = start;
  const increment = end > start ? 1 : -1;
  const stepTime = Math.abs(Math.floor(duration / range));
  
  const timer = setInterval(() => {
    current += increment;
    element.textContent = current;
    if (current === end) {
      clearInterval(timer);
    }
  }, stepTime);
};

form.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const isDayValid = validateInput(dayInput, 31, 'day');
  const isMonthValid = validateInput(monthInput, 12, 'month');
  
  const currentYear = new Date().getFullYear();
  const yearWrapper = yearInput.closest('.input-wrapper');
  const yearError = document.getElementById('year-error');
  let isYearValid = true;
  
  if (!yearInput.value) {
    yearWrapper.classList.add('error');
    yearError.textContent = 'This field is required';
    isYearValid = false;
  } else if (parseInt(yearInput.value) > currentYear) {
    yearWrapper.classList.add('error');
    yearError.textContent = 'Must be in the past';
    isYearValid = false;
  } else {
    yearWrapper.classList.remove('error');
    yearError.textContent = '';
  }

  if (isDayValid && isMonthValid && isYearValid) {
    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value) - 1; // 0-indexed
    const year = parseInt(yearInput.value);
    
    // Check for valid dates like Feb 30
    const date = new Date(year, month, day);
    if (date.getDate() !== day || date.getMonth() !== month) {
      dayInput.closest('.input-wrapper').classList.add('error');
      document.getElementById('day-error').textContent = 'Must be a valid date';
      return;
    }
    
    calculateAge(date);
  }
});

function calculateAge(birthDate) {
  const today = new Date();
  
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();
  
  if (months < 0 || (months === 0 && days < 0)) {
    years--;
    months += 12;
  }
  
  if (days < 0) {
    months--;
    const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += previousMonth.getDate();
  }
  
  animateValue(yearResult, 0, years, 1000);
  animateValue(monthResult, 0, months, 1000);
  animateValue(dayResult, 0, days, 1000);
}
