function showSection(sectionId) {
  const sections = document.querySelectorAll('.page-section');
  sections.forEach(sec => sec.style.display = 'none');
  document.getElementById(sectionId).style.display = 'block';
}

// डिफ़ॉल्ट डेटा या सेव किया हुआ डेटा लोड करें
let patients = JSON.parse(localStorage.getItem('hms_patients')) || [
  { name: 'Rahul Sharma', age: 32, disease: 'Fever', phone: '9876543210' },
  { name: 'Priya Verma', age: 28, disease: 'Dental Checkup', phone: '9123456780' }
];

let doctors = JSON.parse(localStorage.getItem('hms_doctors')) || [
  { name: 'Dr. A. K. Singh', spec: 'Cardiologist', fee: 500, time: '10 AM - 2 PM' },
  { name: 'Dr. Neha Gupta', spec: 'Pediatrician', fee: 400, time: '11 AM - 4 PM' },
  { name: 'Dr. R. K. Verma', spec: 'Orthopedic', fee: 600, time: '2 PM - 6 PM' }
];

let appointments = JSON.parse(localStorage.getItem('hms_appointments')) || [
  { patient: 'Amit Kumar', doctor: 'Dr. A. K. Singh', fee: 500, date: '2026-12-01' }
];

// डेटा सेव और स्क्रीन अपडेट करने का मुख्य फंक्शन
function saveAndRender() {
  localStorage.setItem('hms_patients', JSON.stringify(patients));
  localStorage.setItem('hms_doctors', JSON.stringify(doctors));
  localStorage.setItem('hms_appointments', JSON.stringify(appointments));
  renderData();
}

function renderData() {
  // 1. डैशबोर्ड के नंबर अपडेट करें
  document.getElementById('patient-count').textContent = patients.length;
  document.getElementById('doctor-count').textContent = doctors.length;
  document.getElementById('appointment-count').textContent = appointments.length;

  const totalRevenue = appointments.reduce((sum, item) => sum + Number(item.fee), 0);
  document.getElementById('revenue-count').textContent = '₹' + totalRevenue;

  // 2. मरीज़ों की लिस्ट दिखाएं (सर्च फ़िल्टर के साथ)
  const searchQuery = document.getElementById('searchPatient').value.toLowerCase();
  const pList = document.getElementById('patient-list');
  pList.innerHTML = '';

  patients.forEach((p, index) => {
    if (p.name.toLowerCase().includes(searchQuery)) {
      pList.innerHTML += `
        <div class="list-item">
          <div>
            <strong>${p.name}</strong> (Age: ${p.age})<br>
            <small>Disease: ${p.disease} | Mob: ${p.phone}</small>
          </div>
          <button class="del-btn" onclick="deletePatient(${index})">Delete</button>
        </div>
      `;
    }
  });

  // 3. डॉक्टरों की लिस्ट और अपॉइंटमेंट ड्रॉपडाउन अपडेट करें
  const dList = document.getElementById('doctor-list');
  const dSelect = document.getElementById('dSelect');
  dList.innerHTML = '';
  dSelect.innerHTML = '<option value="">-- Select Doctor & Fee --</option>';

  doctors.forEach((d, index) => {
    dList.innerHTML += `
      <div class="list-item">
        <div>
          <strong>${d.name}</strong> (${d.spec})<br>
          <small>Timing: ${d.time}</small><br>
          <span class="fee-badge">Fee: ₹${d.fee}</span>
        </div>
        <button class="del-btn" onclick="deleteDoctor(${index})">Delete</button>
      </div>
    `;

    dSelect.innerHTML += '<option value="' + index + '" >' +d.name + ' (' + d.spec + ') - ₹' + d.fee + '</option>';
  });

  // 4. अपॉइंटमेंट की लिस्ट दिखाएं
  const aList = document.getElementById('appointment-list');
  aList.innerHTML = '';

  appointments.forEach((a, index) => {
    aList.innerHTML += `
      <div class="list-item">
        <div>
          <strong>${a.patient}</strong> → ${a.doctor}<br>
          <small>Date: ${a.date}</small> | <span class="fee-badge">Paid: ₹${a.fee}</span>
        </div>
        <button class="del-btn" onclick="deleteAppointment(${index})">Delete</button>
      </div>
    `;
  });
}

// नया मरीज़ जोड़ें
function addPatient(event) {
  event.preventDefault();
  const name = document.getElementById('newPName').value;
  const age = document.getElementById('newPAge').value;
  const disease = document.getElementById('newPDisease').value;
  const phone = document.getElementById('newPPhone').value;

  patients.push({ name, age, disease, phone });
  saveAndRender();
  event.target.reset();
  alert('Patient Added!');
}

// नया डॉक्टर जोड़ें
function addDoctor(event) {
  event.preventDefault();
  const name = document.getElementById('newDName').value;
  const spec = document.getElementById('newDSpec').value;
  const fee = document.getElementById('newDFee').value;
  const time = document.getElementById('newDTime').value;

  doctors.push({ name, spec, fee: Number(fee), time });
  saveAndRender();
  event.target.reset();
  alert('Doctor Added!');
}

// नई अपॉइंटमेंट बुक करें
function addAppointment(event) {
  event.preventDefault();
  const patient = document.getElementById('pName').value;
  const docIndex = document.getElementById('dSelect').value;
  const date = document.getElementById('appDate').value;

  const selectedDoc = doctors[docIndex];
  if(!selectedDoc){
    alert('Pehle Doctors section me doctor add karen!');
    return;
  }
  appointments.push({
    patient,
    doctor: selectedDoc.name,
    fee: selectedDoc.fee,
    date
  });

  saveAndRender();
  event.target.reset();
  alert('Appointment Booked! Fee ₹${selectedDoc.fee} added.');
}

// डिलीट फंक्शन्स
function deletePatient(index) {
  patients.splice(index, 1);
  saveAndRender();
}

function deleteDoctor(index) {
  doctors.splice(index, 1);
  saveAndRender();
}

function deleteAppointment(index) {
  appointments.splice(index, 1);
  saveAndRender();
}

// ऐप शुरू होने पर डेटा लोड करें
renderData();
