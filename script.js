// ============================================
// PRODUCT DATA
// ============================================
// Array of jewelry products with details for recommendation
const products = [
  {
    name: "Classic Diamond Ring",
    occasion: "Engagement",
    style: "Classic",
    metal: "Gold",
    budget: "Above ₹1L",
    gem: "Diamond",
    price: "₹1,25,000",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop&auto=format",
    reason: "Timeless elegance for a traditional engagement"
  },
  {
    name: "Modern Solitaire Ring",
    occasion: "Engagement",
    style: "Minimal",
    metal: "Platinum",
    budget: "₹50k – ₹1L",
    gem: "Diamond",
    price: "₹78,000",
    image: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=400&h=400&fit=crop&auto=format",
    reason: "Clean design that suits modern preferences"
  },
  {
    name: "Rose Gold Pendant",
    occasion: "Gift",
    style: "Modern",
    metal: "Rose Gold",
    budget: "Below ₹50k",
    gem: "Gemstone",
    price: "₹32,000",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop&auto=format",
    reason: "A thoughtful and elegant gift choice"
  },
  {
    name: "Daily Wear Gold Ring",
    occasion: "Self Purchase",
    style: "Minimal",
    metal: "Gold",
    budget: "Below ₹50k",
    gem: "Sapphire",
    price: "₹28,000",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop&auto=format",
    reason: "Comfortable elegance for everyday wear"
  },
  {
    name: "Platinum Statement Ring",
    occasion: "Engagement",
    style: "Modern",
    metal: "Platinum",
    budget: "Above ₹1L",
    gem: "Diamond",
    price: "₹1,40,000",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&auto=format",
    reason: "A bold premium statement piece"
  },
  {
    name: "Rose Gold Minimalist Ring",
    occasion: "Self Purchase",
    style: "Minimal",
    metal: "Rose Gold",
    budget: "Below ₹50k",
    gem: "Emerald",
    price: "₹24,000",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&auto=format",
    reason: "Elegant minimalist design for everyday sophistication"
  },
  {
    name: "Platinum Minimal Band",
    occasion: "Self Purchase",
    style: "Minimal",
    metal: "Platinum",
    budget: "₹50k – ₹1L",
    gem: "Ruby",
    price: "₹85,000",
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop&auto=format",
    reason: "Premium minimalist platinum for the discerning buyer"
  }
];

// ============================================
// QUIZ QUESTIONS
// ============================================
const questions = [
  { 
    q: "What are you shopping for?", 
    key: "occasion", 
    options: ["Engagement", "Gift", "Self Purchase"] 
  },
  { 
    q: "Which style do you prefer?", 
    key: "style", 
    options: ["Classic", "Modern", "Minimal"] 
  },
  { 
    q: "Preferred metal?", 
    key: "metal", 
    options: ["Gold", "Rose Gold", "Platinum"] 
  },
  { 
    q: "Your budget range?", 
    key: "budget", 
    options: ["Below ₹50k", "₹50k – ₹1L", "Above ₹1L"] 
  },
  { 
    q: "Gemstone preference?", 
    key: "gem", 
    options: ["Diamond", "Sapphire", "Emerald", "Ruby", "Gemstone"] 
  },
  { 
    q: "When do you need it?", 
    key: "timeline", 
    options: ["Immediately", "In 1–2 weeks", "Just exploring"] 
  }
];

// ============================================
// QUIZ STATE
// ============================================
let currentQuestionIndex = 0;
let userAnswers = {};

// ============================================
// QUIZ FUNCTIONS
// ============================================
function startQuiz() {
  document.querySelector(".hero").classList.add("hidden");
  document.getElementById("quiz").classList.remove("hidden");
  loadQuestion();
}

function loadQuestion() {
  const currentQuestion = questions[currentQuestionIndex];
  document.getElementById("question").innerText = currentQuestion.q;

  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";

  currentQuestion.options.forEach(option => {
    const optionDiv = document.createElement("div");
    optionDiv.className = "option";
    
    // Show images only for occasion, style, and metal questions
    if (currentQuestion.key === "occasion" || currentQuestion.key === "style" || currentQuestion.key === "metal") {
      optionDiv.innerHTML = `
        <img src="${getOptionImage(currentQuestion.key, option)}" alt="${option}">
        <p>${option}</p>
      `;
    } else {
      // Plain text only for budget, gem, and timeline questions
      optionDiv.innerHTML = `
        <p>${option}</p>
      `;
    }

    optionDiv.onclick = () => {
      userAnswers[currentQuestion.key] = option;
      nextQuestion();
    };

    optionsContainer.appendChild(optionDiv);
  });

  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;
  document.getElementById("progressBar").style.width = progressPercentage + "%";
}

function skipQuestion() {
  nextQuestion();
}

function nextQuestion() {
  currentQuestionIndex++;
  
  if (currentQuestionIndex < questions.length) {
    loadQuestion();
  } else {
    showLoadingScreen();
  }
}

function showLoadingScreen() {
  document.getElementById("quiz").classList.add("hidden");
  document.getElementById("loading").classList.remove("hidden");

  setTimeout(() => {
    document.getElementById("loading").classList.add("hidden");
    displayResults();
  }, 2000);
}

function displayResults() {
  document.getElementById("results").classList.remove("hidden");

  let matchedProducts = products.filter(product =>
    (!userAnswers.occasion || product.occasion === userAnswers.occasion) &&
    (!userAnswers.style || product.style === userAnswers.style) &&
    (!userAnswers.metal || product.metal === userAnswers.metal) &&
    (!userAnswers.budget || product.budget === userAnswers.budget) &&
    (!userAnswers.gem || product.gem === userAnswers.gem)
  );

  if (matchedProducts.length < 3) {
    matchedProducts = products.slice(0, 5);
  }

  const container = document.querySelector(".products");
  container.innerHTML = "";

  matchedProducts.slice(0, 5).forEach(product => {
    const productDiv = document.createElement("div");
    productDiv.className = "product";
    productDiv.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>${product.metal} • ${product.style} • ${product.price}</p>
      <small>✨ ${product.reason}</small>
      <div class="actions">
        <button class="primary" onclick="alert('Viewing ${product.name}')">View Product</button>
        <button class="secondary" onclick="alert('Customizing ${product.name}')">Customize</button>
        <button onclick="alert('Booking consultation for ${product.name}')">Book Consultation</button>
      </div>
    `;
    container.appendChild(productDiv);
  });
}

function getOptionImage(type, option) {
  const imageMap = {
    occasion: {
      "Engagement": "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&auto=format",
      "Gift": "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?w=400&h=400&fit=crop&auto=format",
      "Self Purchase": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop&auto=format"
    },
    style: {
      "Classic": "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&auto=format",
      "Modern": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop&auto=format",
      "Minimal": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop&auto=format"
    },
    metal: {
      "Gold": "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=400&fit=crop&auto=format",
      "Rose Gold": "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&h=400&fit=crop&auto=format",
      "Platinum": "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=400&fit=crop&auto=format"
    },
    budget: {},
    gem: {},
    timeline: {}
  };

  return imageMap[type]?.[option] || "";
}