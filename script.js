// United DigiArt Vision - Document→Form Automation Demo

// Demo data templates
const demoDataSets = [
    {
        name: "Max Mustermann",
        address: "Musterstraße 123, 12345 Berlin",
        birthdate: "15.03.1985",
        docNumber: "C01X00T47",
        issueDate: "01.06.2020",
        expiryDate: "31.05.2030"
    },
    {
        name: "Anna Schmidt",
        address: "Hauptstraße 45, 80331 München",
        birthdate: "22.08.1992",
        docNumber: "D45Y12R89",
        issueDate: "15.09.2021",
        expiryDate: "14.09.2031"
    },
    {
        name: "Thomas Weber",
        address: "Bahnhofstraße 78, 20095 Hamburg",
        birthdate: "10.11.1978",
        docNumber: "E78Z34K56",
        issueDate: "20.03.2019",
        expiryDate: "19.03.2029"
    }
];

// State
let currentStep = 1;
let uploadedFile = null;
let extractedData = null;

// Elements
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const previewArea = document.getElementById('previewArea');
const previewImage = document.getElementById('previewImage');
const btnChangeImage = document.getElementById('btnChangeImage');
const btnAnalyze = document.getElementById('btnAnalyze');
const btnGenerate = document.getElementById('btnGenerate');
const btnFillForm = document.getElementById('btnFillForm');
const btnNextPage = document.getElementById('btnNextPage');
const btnPrevPage = document.getElementById('btnPrevPage');
const btnSubmitForm = document.getElementById('btnSubmitForm');
const btnRestart = document.getElementById('btnRestart');
const progressFill = document.getElementById('progressFill');

// Upload handlers
uploadArea.addEventListener('click', () => fileInput.click());

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('drag-over');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('drag-over');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('drag-over');
    const file = e.dataTransfer.files[0];
    handleFileUpload(file);
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    handleFileUpload(file);
});

btnChangeImage.addEventListener('click', () => {
    previewArea.classList.add('hidden');
    uploadArea.style.display = 'block';
    btnAnalyze.disabled = true;
    uploadedFile = null;
});

function handleFileUpload(file) {
    if (!file) return;

    if (!file.type.match('image.*') && file.type !== 'application/pdf') {
        alert('Bitte laden Sie ein Bild oder PDF hoch.');
        return;
    }

    uploadedFile = file;
    const reader = new FileReader();

    reader.onload = (e) => {
        previewImage.src = e.target.result;
        uploadArea.style.display = 'none';
        previewArea.classList.remove('hidden');
        btnAnalyze.disabled = false;
    };

    reader.readAsDataURL(file);
}

// Step 1 → Step 2: Analyze document
btnAnalyze.addEventListener('click', () => {
    goToStep(2);
    
    // Simulate OCR processing
    setTimeout(() => {
        // Pick random demo data
        extractedData = demoDataSets[Math.floor(Math.random() * demoDataSets.length)];
        
        document.getElementById('processing').classList.add('hidden');
        const extractedDataDiv = document.getElementById('extractedData');
        extractedDataDiv.classList.remove('hidden');

        // Display extracted data
        const dataGrid = document.getElementById('dataGrid');
        dataGrid.innerHTML = '';
        
        Object.entries(extractedData).forEach(([key, value]) => {
            const label = {
                name: 'Name',
                address: 'Adresse',
                birthdate: 'Geburtsdatum',
                docNumber: 'Dokumentennummer',
                issueDate: 'Ausstellungsdatum',
                expiryDate: 'Ablaufdatum'
            }[key];

            dataGrid.innerHTML += `
                <div class="data-item">
                    <div class="data-label">${label}</div>
                    <div class="data-value">${value}</div>
                </div>
            `;
        });
    }, 2500);
});

// Step 2 → Step 3: Generate AI response
btnGenerate.addEventListener('click', () => {
    goToStep(3);

    // Simulate AI processing
    setTimeout(() => {
        document.getElementById('processing-ai').classList.add('hidden');
        const aiResponse = document.getElementById('aiResponse');
        aiResponse.classList.remove('hidden');

        const responseBox = document.getElementById('responseBox');
        responseBox.innerHTML = `
            <p><strong>Dokumentenvalidierung erfolgreich.</strong></p>
            <p>Das hochgeladene Dokument wurde analysiert und alle relevanten Daten wurden erfolgreich extrahiert. 
            Die Identität wurde verifiziert und das Dokument ist gültig bis zum ${extractedData.expiryDate}.</p>
            <p>Die extrahierten Daten werden nun automatisch in das Antragsformular übertragen.</p>
        `;
    }, 2000);
});

// Step 3 → Step 4: Fill form
btnFillForm.addEventListener('click', () => {
    goToStep(4);

    // Auto-fill form with animation
    setTimeout(() => {
        typeIntoField('name', extractedData.name, 0);
    }, 300);
    setTimeout(() => {
        typeIntoField('address', extractedData.address, 0);
    }, 900);
    setTimeout(() => {
        typeIntoField('birthdate', extractedData.birthdate, 0);
    }, 1500);
});

function typeIntoField(fieldId, text, index) {
    const field = document.getElementById(fieldId);
    if (index < text.length) {
        field.value += text.charAt(index);
        setTimeout(() => typeIntoField(fieldId, text, index + 1), 30);
    }
}

// Form navigation
btnNextPage.addEventListener('click', () => {
    document.getElementById('formPage1').classList.remove('active');
    document.getElementById('formPage2').classList.add('active');

    // Fill second page
    setTimeout(() => {
        typeIntoField('docNumber', extractedData.docNumber, 0);
    }, 300);
    setTimeout(() => {
        typeIntoField('issueDate', extractedData.issueDate, 0);
    }, 700);
    setTimeout(() => {
        typeIntoField('expiryDate', extractedData.expiryDate, 0);
    }, 1100);
});

btnPrevPage.addEventListener('click', () => {
    document.getElementById('formPage2').classList.remove('active');
    document.getElementById('formPage1').classList.add('active');
});

// Step 4 → Step 5: Submit
btnSubmitForm.addEventListener('click', () => {
    goToStep(5);

    // Display summary
    const summary = document.getElementById('summary');
    summary.innerHTML = '';
    
    Object.entries(extractedData).forEach(([key, value]) => {
        const label = {
            name: 'Name',
            address: 'Adresse',
            birthdate: 'Geburtsdatum',
            docNumber: 'Dokumentennummer',
            issueDate: 'Ausstellungsdatum',
            expiryDate: 'Ablaufdatum'
        }[key];

        summary.innerHTML += `
            <div class="summary-item">
                <span class="summary-label">${label}:</span>
                <span class="summary-value">${value}</span>
            </div>
        `;
    });
});

// Restart
btnRestart.addEventListener('click', () => {
    // Reset form fields
    document.getElementById('name').value = '';
    document.getElementById('address').value = '';
    document.getElementById('birthdate').value = '';
    document.getElementById('docNumber').value = '';
    document.getElementById('issueDate').value = '';
    document.getElementById('expiryDate').value = '';
    
    // Reset form pages
    document.getElementById('formPage2').classList.remove('active');
    document.getElementById('formPage1').classList.add('active');

    // Reset upload
    previewArea.classList.add('hidden');
    uploadArea.style.display = 'block';
    btnAnalyze.disabled = true;
    uploadedFile = null;
    fileInput.value = '';

    // Reset processing states
    document.getElementById('processing').classList.remove('hidden');
    document.getElementById('extractedData').classList.add('hidden');
    document.getElementById('processing-ai').classList.remove('hidden');
    document.getElementById('aiResponse').classList.add('hidden');

    goToStep(1);
});

// Step navigation
function goToStep(step) {
    currentStep = step;
    
    // Hide all steps
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    
    // Show current step
    const steps = ['step-upload', 'step-ocr', 'step-ai', 'step-form', 'step-confirm'];
    document.getElementById(steps[step - 1]).classList.add('active');

    // Update progress bar
    const progress = (step / 5) * 100;
    progressFill.style.width = progress + '%';

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Initialize
goToStep(1);
