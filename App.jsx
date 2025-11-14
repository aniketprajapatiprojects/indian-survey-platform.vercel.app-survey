<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Indian Survey Platform</title>
    <!-- Load Tailwind CSS -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Load Google Font 'Inter' -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        /* Apply the Inter font family */
        body {
            font-family: 'Inter', sans-serif;
        }
        /* Simple transition for form steps */
        .form-step {
            transition: opacity 0.3s ease-in-out;
        }
    </style>
</head>
<body class="bg-gray-900 text-gray-800 min-h-screen flex flex-col items-center justify-center p-4">

    <!-- Main Page Title -->
    <h1 class="text-3xl md:text-4xl font-bold text-white mb-6 text-center">
        Indian Survey Platform
    </h1>

    <!-- Survey Card -->
    <div class="bg-white rounded-xl shadow-2xl p-6 md:p-10 w-full max-w-2xl">
        
        <!-- Card Header -->
        <h2 class="text-2xl font-semibold text-center text-gray-700 mb-6">
            Survey Form
        </h2>

        <!-- Progress Bar -->
        <div class="w-full mb-8">
            <!-- Step Labels -->
            <div class="flex justify-between mb-2 text-sm">
                <span id="step-label-1" class="font-semibold text-blue-600">Step 1</span>
                <span id="step-label-2" class="font-normal text-gray-400">Step 2</span>
                <span id="step-label-3" class="font-normal text-gray-400">Step 3</span>
            </div>
            <!-- Bar -->
            <div class="w-full bg-gray-200 rounded-full h-2.5">
                <div id="progress-bar" class="bg-blue-600 h-2.5 rounded-full transition-all duration-300" style="width: 33.33%"></div>
            </div>
        </div>

        <!-- Form -->
        <form id="survey-form">
            <!-- Step 1: Personal Details -->
            <div id="step-1" class="form-step space-y-5">
                <div>
                    <label for="fullName" class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                    <input type="text" id="fullName" name="fullName" class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter your full name" required>
                </div>
                <div>
                    <label for="email" class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                    <input type="email" id="email" name="email" class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="you@example.com" required>
                </div>
                <div>
                    <label for="phone" class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input type="tel" id="phone" name="phone" class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="9876543210" required>
                </div>
            </div>

            <!-- Step 2: Demographic Info -->
            <div id="step-2" class="form-step space-y-5 hidden">
                <div>
                    <label for="state" class="block text-sm font-medium text-gray-700 mb-1">State</label>
                    <select id="state" name="state" class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" required>
                        <option value="">Select your state</option>
                        <option value="Maharashtra">Maharashtra</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Karnataka">Karnataka</option>
                        <option value="Tamil Nadu">Tamil Nadu</option>
                        <option value="Uttar Pradesh">Uttar Pradesh</option>
                        <option value="West Bengal">West Bengal</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                    <div class="flex items-center space-x-6">
                        <label class="flex items-center space-x-2">
                            <input type="radio" name="gender" value="male" class="text-blue-600 focus:ring-blue-500" required>
                            <span class="text-sm text-gray-700">Male</span>
                        </label>
                        <label class="flex items-center space-x-2">
                            <input type="radio" name="gender" value="female" class="text-blue-600 focus:ring-blue-500">
                            <span class="text-sm text-gray-700">Female</span>
                        </label>
                        <label class="flex items-center space-x-2">
                            <input type="radio" name="gender" value="other" class="text-blue-600 focus:ring-blue-500">
                            <span class="text-sm text-gray-700">Other</span>
                        </label>
                    </div>
                </div>
                <div>
                    <label for="age" class="block text-sm font-medium text-gray-700 mb-1">Age</label>
                    <input type="number" id="age" name="age" class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Enter your age" required min="13">
                </div>
            </div>

            <!-- Step 3: Feedback -->
            <div id="step-3" class="form-step space-y-5 hidden">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">How satisfied are you with our service?</label>
                    <div class="flex flex-col space-y-2">
                        <label class="flex items-center space-x-2">
                            <input type="radio" name="satisfaction" value="very-satisfied" class="text-blue-600 focus:ring-blue-500" required>
                            <span class="text-sm text-gray-700">Very Satisfied</span>
                        </label>
                        <label class="flex items-center space-x-2">
                            <input type="radio" name="satisfaction" value="satisfied" class="text-blue-600 focus:ring-blue-500">
                            <span class="text-sm text-gray-700">Satisfied</span>
                        </label>
                        <label class="flex items-center space-x-2">
                            <input type="radio" name="satisfaction" value="neutral" class="text-blue-600 focus:ring-blue-500">
                            <span class="text-sm text-gray-700">Neutral</span>
                        </label>
                        <label class="flex items-center space-x-2">
                            <input type="radio" name="satisfaction" value="dissatisfied" class="text-blue-600 focus:ring-blue-500">
                            <span class="text-sm text-gray-700">Dissatisfied</span>
                        </label>
                    </div>
                </div>
                <div>
                    <label for="feedback" class="block text-sm font-medium text-gray-700 mb-1">Additional Feedback</label>
                    <textarea id="feedback" name="feedback" rows="4" class="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Tell us more..."></textarea>
                </div>
            </div>

            <!-- Success Message -->
            <div id="success-message" class="hidden text-center py-10">
                <svg class="w-16 h-16 text-green-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <h3 class="text-2xl font-semibold text-gray-800 mb-2">Thank You!</h3>
                <p class="text-gray-600">Your survey has been submitted successfully.</p>
            </div>

            <!-- Navigation Buttons -->
            <div id="button-group" class="flex justify-between mt-10">
                <button id="prev-btn" type="button" class="bg-gray-400 hover:bg-gray-500 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-200 hidden shadow">
                    Previous
                </button>
                <button id="next-btn" type="button" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-200 shadow-md ml-auto">
                    Next
                </button>
                <button id="submit-btn" type="button" class="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition-all duration-200 shadow-md hidden">
                    Submit
                </button>
            </div>
        </form>
    </div>

    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const totalSteps = 3;
            let currentStep = 1;

            // Get DOM Elements
            const progressBar = document.getElementById('progress-bar');
            const formSteps = [
                document.getElementById('step-1'),
                document.getElementById('step-2'),
                document.getElementById('step-3')
            ];
            const stepLabels = [
                document.getElementById('step-label-1'),
                document.getElementById('step-label-2'),
                document.getElementById('step-label-3')
            ];
            const prevBtn = document.getElementById('prev-btn');
            const nextBtn = document.getElementById('next-btn');
            const submitBtn = document.getElementById('submit-btn');
            const successMessage = document.getElementById('success-message');
            const buttonGroup = document.getElementById('button-group');
            const surveyForm = document.getElementById('survey-form');

            // --- FUNCTIONS ---

            // Function to update the form steps visibility
            function updateFormSteps() {
                formSteps.forEach((step, index) => {
                    if (index + 1 === currentStep) {
                        step.classList.remove('hidden');
                    } else {
                        step.classList.add('hidden');
                    }
                });
            }

            // Function to update the progress bar and labels
            function updateProgress() {
                // Update bar width
                const progressWidth = (currentStep / totalSteps) * 100;
                progressBar.style.width = `${progressWidth}%`;

                // Update label styles
                stepLabels.forEach((label, index) => {
                    if (index + 1 < currentStep) {
                        // Completed steps
                        label.classList.remove('text-gray-400', 'font-normal');
                        label.classList.add('text-blue-600', 'font-semibold');
                    } else if (index + 1 === currentStep) {
                        // Current step
                        label.classList.remove('text-gray-400', 'font-normal');
                        label.classList.add('text-blue-600', 'font-semibold');
                    } else {
                        // Future steps
                        label.classList.remove('text-blue-600', 'font-semibold');
                        label.classList.add('text-gray-400', 'font-normal');
                    }
                });
            }

            // Function to update button visibility
            function updateButtons() {
                // Show/Hide Previous Button
                if (currentStep === 1) {
                    prevBtn.classList.add('hidden');
                } else {
                    prevBtn.classList.remove('hidden');
                }

                // Show/Hide Next/Submit Button
                if (currentStep === totalSteps) {
                    nextBtn.classList.add('hidden');
                    submitBtn.classList.remove('hidden');
                } else {
                    nextBtn.classList.remove('hidden');
                    submitBtn.classList.add('hidden');
                }
            }
            
            // Function to validate the current step
            function validateStep(step) {
                let isValid = true;
                const currentStepEl = formSteps[step - 1];
                const inputs = currentStepEl.querySelectorAll('input[required], select[required], textarea[required]');

                inputs.forEach(input => {
                    // Clear previous errors
                    input.classList.remove('border-red-500', 'focus:ring-red-500');
                    input.classList.add('border-gray-300', 'focus:ring-blue-500');

                    let isInputValid = false;

                    if (input.type === 'radio') {
                        const radioGroup = document.getElementsByName(input.name);
                        isInputValid = Array.from(radioGroup).some(r => r.checked);
                    } else {
                        isInputValid = input.value.trim() !== '';
                    }

                    if (!isInputValid) {
                        isValid = false;
                        if (input.type !== 'radio') {
                             input.classList.add('border-red-500', 'focus:ring-red-500');
                             input.classList.remove('border-gray-300', 'focus:ring-blue-500');
                        }
                        // For radio buttons, it's harder to show a specific error,
                        // but the 'required' attribute will be caught by the browser if form was submitted.
                        // Here we just set isValid to false.
                    }
                });
                return isValid;
            }

            // --- EVENT LISTENERS ---

            // Next Button Click
            nextBtn.addEventListener('click', () => {
                if (!validateStep(currentStep)) {
                    // Create a simple shake animation for the button
                    nextBtn.classList.add('animate-shake');
                    setTimeout(() => nextBtn.classList.remove('animate-shake'), 300);
                    return; // Stop if validation fails
                }

                if (currentStep < totalSteps) {
                    currentStep++;
                    updateFormSteps();
                    updateProgress();
                    updateButtons();
                }
            });

            // Previous Button Click
            prevBtn.addEventListener('click', () => {
                if (currentStep > 1) {
                    currentStep--;
                    updateFormSteps();
                    updateProgress();
                    updateButtons();
                }
            });

            // Submit Button Click
            submitBtn.addEventListener('click', () => {
                 if (!validateStep(currentStep)) {
                    return; // Stop if validation fails
                }
                
                // Hide all form elements
                formSteps.forEach(step => step.classList.add('hidden'));
                buttonGroup.classList.add('hidden');
                document.querySelector('.w-full.mb-8').classList.add('hidden'); // Hide progress bar section
                surveyForm.querySelector('h2').classList.add('hidden'); // Hide "Survey Form" title

                // Show success message
                successMessage.classList.remove('hidden');

                // Here you would typically send the form data, e.g.:
                // const formData = new FormData(surveyForm);
                // fetch('/submit-survey', { method: 'POST', body: formData })
                //   .then(...)
                console.log('Form submitted (simulation)');
            });
            
            // Add a simple shake animation for validation
            const styleSheet = document.createElement("style");
            styleSheet.type = "text/css";
            styleSheet.innerText = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
                .animate-shake {
                    animation: shake 0.3s ease-in-out;
                }
            `;
            document.head.appendChild(styleSheet);
        });
    </script>

</body>
</html>
