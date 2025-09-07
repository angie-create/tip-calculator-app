// Pure utility functions
const formatCurrency = (amount) => `$${amount.toFixed(2)}`;

const sanitizeNumber = (value, min = 0, max = Infinity) => {
  const num = parseFloat(value);
  if (isNaN(num)) return 0;
  return Math.max(min, Math.min(max, num));
};

const calculateTip = (bill, tipPercent, people) => {
  if (bill <= 0 || people <= 0 || tipPercent <= 0) {
    return { tipAmount: 0, totalAmount: 0 };
  }
  
  const tipTotal = bill * (tipPercent / 100);
  const tipAmount = tipTotal / people;
  const totalAmount = (bill + tipTotal) / people;
  
  return { tipAmount, totalAmount };
};

// Validation rules object
const validationRules = {
  bill: (value) => {
    const num = parseFloat(value);
    return value === '' || (!isNaN(num) && num >= 0);
  },
  people: (value) => {
    const num = parseInt(value);
    return value === '' || (!isNaN(num) && num > 0);
  }
};

// Error messages object
const errorMessages = {
  bill: "Please enter a valid amount",
  people: "Can't be zero"
};

// Pure validation function
const validateField = (fieldName, value, rules = validationRules) => {
  if (!rules[fieldName]) return { isValid: true, message: '' };
  
  const isValid = rules[fieldName](value);
  const message = isValid ? '' : errorMessages[fieldName];
  
  return { isValid, message };
};

// Pure function to get tip percentage
const getTipPercent = (customValue, selectedRadio) => {
  const customTip = parseFloat(customValue);
  if (!isNaN(customTip) && customTip > 0) {
    return Math.min(customTip, 100);
  }
  
  return selectedRadio ? parseFloat(selectedRadio) : 0;
};

// Pure function to check if form has values
const hasFormValues = (bill, people, customTip, selectedTip) => {
  return !!(bill || people || customTip || selectedTip);
};

// DOM manipulation helpers
const showError = (element, message) => {
  element.textContent = message;
};

const clearError = (element) => {
  element.textContent = '';
};

const toggleErrorState = (input, hasError) => {
  input.classList.toggle('error', hasError);
};

const updateDisplay = (tipElement, totalElement, tipAmount, totalAmount) => {
  tipElement.textContent = formatCurrency(tipAmount);
  totalElement.textContent = formatCurrency(totalAmount);
};

const toggleResetButton = (button, isActive) => {
  button.classList.toggle('active', isActive);
};

// Main TipCalculator class - refactored for better separation of concerns
class TipCalculator {
  constructor() {
    this.elements = this.getElements();
    this.bindEvents();
    this.updateCalculation();
  }

  getElements() {
    return {
      billInput: document.getElementById('bill'),
      peopleInput: document.getElementById('people'),
      customTipInput: document.getElementById('tip-custom'),
      tipRadios: document.querySelectorAll('input[name="tip"]'),
      tipAmountDisplay: document.getElementById('tip-amount'),
      totalAmountDisplay: document.getElementById('total-amount'),
      resetButton: document.getElementById('reset-button'),
      billError: document.getElementById('bill-error'),
      peopleError: document.getElementById('people-error'),
      form: document.querySelector('.calculator__form')
    };
  }

  bindEvents() {
    const { billInput, peopleInput, customTipInput, tipRadios, resetButton, form } = this.elements;

    // Single event handler for all input changes
    const handleInputChange = () => this.handleChange();
    
    // Bind events using the DRY principle
    billInput.addEventListener('input', handleInputChange);
    billInput.addEventListener('blur', () => this.validateField('bill'));
    
    peopleInput.addEventListener('input', handleInputChange);
    peopleInput.addEventListener('blur', () => this.validateField('people'));
    
    customTipInput.addEventListener('input', () => this.handleCustomTip());
    customTipInput.addEventListener('focus', () => this.clearTipSelection());
    
    tipRadios.forEach(radio => {
      radio.addEventListener('change', () => this.handleTipSelection());
    });
    
    resetButton.addEventListener('click', () => this.reset());
    form.addEventListener('submit', (e) => e.preventDefault());
  }

  handleChange() {
    this.clearAllErrors();
    this.updateCalculation();
    this.updateResetButtonState();
  }

  handleTipSelection() {
    this.elements.customTipInput.value = '';
    this.updateCalculation();
    this.updateResetButtonState();
  }

  handleCustomTip() {
    this.clearTipSelection();
    this.updateCalculation();
    this.updateResetButtonState();
  }

  clearTipSelection() {
    this.elements.tipRadios.forEach(radio => {
      radio.checked = false;
    });
  }

  validateField(fieldName) {
    const input = this.elements[`${fieldName}Input`];
    const errorElement = this.elements[`${fieldName}Error`];
    
    const { isValid, message } = validateField(fieldName, input.value);
    
    if (isValid) {
      clearError(errorElement);
      toggleErrorState(input, false);
    } else {
      showError(errorElement, message);
      toggleErrorState(input, true);
    }
    
    return isValid;
  }

  clearAllErrors() {
    const { billError, peopleError, billInput, peopleInput } = this.elements;
    
    clearError(billError);
    clearError(peopleError);
    toggleErrorState(billInput, false);
    toggleErrorState(peopleInput, false);
  }

  getCurrentTipPercent() {
    const { customTipInput } = this.elements;
    const selectedRadio = document.querySelector('input[name="tip"]:checked');
    const selectedValue = selectedRadio ? selectedRadio.value : null;
    
    return getTipPercent(customTipInput.value, selectedValue);
  }

  updateCalculation() {
    const { billInput, peopleInput, tipAmountDisplay, totalAmountDisplay } = this.elements;
    
    const bill = parseFloat(billInput.value) || 0;
    const people = parseInt(peopleInput.value) || 0;
    const tipPercent = this.getCurrentTipPercent();
    
    const { tipAmount, totalAmount } = calculateTip(bill, tipPercent, people);
    
    updateDisplay(tipAmountDisplay, totalAmountDisplay, tipAmount, totalAmount);
  }

  updateResetButtonState() {
    const { billInput, peopleInput, customTipInput, resetButton } = this.elements;
    const selectedTip = document.querySelector('input[name="tip"]:checked');
    
    const hasValues = hasFormValues(
      billInput.value,
      peopleInput.value,
      customTipInput.value,
      selectedTip
    );
    
    toggleResetButton(resetButton, hasValues);
  }

  reset() {
    const { billInput, peopleInput, customTipInput } = this.elements;
    
    // Clear all inputs
    billInput.value = '';
    peopleInput.value = '';
    customTipInput.value = '';
    
    // Clear selections and errors
    this.clearTipSelection();
    this.clearAllErrors();
    
    // Update display and state
    this.updateCalculation();
    this.updateResetButtonState();
    
    // Focus management
    billInput.focus();
  }

  // Public API for validation
  isValid() {
    return this.validateField('bill') && this.validateField('people');
  }
}

// Initialize calculator when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new TipCalculator();
});