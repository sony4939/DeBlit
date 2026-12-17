import React, { useState, useMemo, useRef } from 'react';
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileSignature,
  FileText,
  Globe,
  Info,
  Package,
  Pill,
  Plus,
  Printer,
  ShieldCheck,
  Trash2,
  Upload,
  User,
  Users,
  X
} from 'lucide-react';

// =============================================================================
// BILINGUAL DICTIONARY (EN / IT)
// =============================================================================
const TRANSLATIONS = {
  en: {
    brand: 'DeBlit',
    subtitle: 'Pharmacy MDS Platform',
    navDashboard: 'Dashboard',
    navPatients: 'Patients',
    btnNewOrg: 'New Patient Organiser',
    btnPharmacy: 'Pharmacy Profile',
    periodWeek: 'This Week',
    periodMonth: 'This Month',
    kpiRetention: 'Active Patients & Retention',
    kpiOrg: 'Organisers Prepared',
    kpiQuality: 'Quality & Safety',
    kpiEcon: 'Service Economics',
    renewalTitle: 'Organiser Renewal Alerts',
    renewalSub: 'Patients whose current blister pack finishes within 1–3 days.',
    btnRenew: 'Prepare Next',
    daysLeft: 'days left',
    step1: '1. Patient & Consent',
    step2: '2. Medicines & Receipt',
    step3: '3. 7×4 MDS Grid',
    step4: '4. Label & Sign-Off',
    btnBack: 'Back',
    modePatient: 'Patient Directly',
    modeGuardian: 'Guardian / Representative',
    lblPatientName: 'Patient Full Name *',
    lblCF: 'Codice Fiscale *',
    lblPhone: 'Phone Number',
    lblEmail: 'Email Address',
    lblAllergies: 'Allergies / Notes',
    lblDoctor: 'Treating Doctor',
    lblDoctorContact: 'Doctor Contact',
    lblGuardianName: 'Guardian Full Name',
    lblGuardianCF: 'Guardian Codice Fiscale',
    lblGuardianRole: 'Relationship / Role',
    lblGuardianPhone: 'Guardian Phone',
    lblGuardianEmail: 'Guardian Email',
    lblGuardianRef: 'ID / Authorisation Reference',
    btnSampleGuardian: 'Load Sample',
    privacyTitle: 'Privacy & Data Notice (GDPR Art. 13)',
    btnViewPrivacy: 'Show Details',
    btnHidePrivacy: 'Hide Details',
    consentLabel:
      'The user / representative has been informed of the Privacy & Data Notice and acknowledges how personal and health data are collected, used, and stored for the organiser service *',
    letterTitle: 'Letter of Assignment (Lettera d’Incarico)',
    btnOpenLetter: 'Open Letter of Assignment & Sign',
    letterOnFile: 'On File — No new signature required',
    letterReqNew: 'New signature required (new prescription / updated medicines)',
    optDigitalSign: 'Draw Signature (Tablet / Screen)',
    optUploadLetter: 'Upload Signed Paper Copy',
    lblSignCanvasHint: 'Sign inside the box below using your mouse or finger',
    btnClearSig: 'Clear',
    btnConfirmSig: 'Sign & Link Document',
    letterSigned: 'Signed & Linked',
    btnContinueStep2: 'Continue to Medicines',
    btnContinueStep3: 'Continue to 7×4 Grid',
    btnContinueStep4: 'Continue to Label & Sign-Off',
    uploadRxTitle: 'Scan / Upload Prescription (Ricetta)',
    uploadRxHint: 'Click to upload a prescription image or load a demo polypharmacy case',
    btnLoadDemoRx: 'Load Demo Prescription (5 Medicines)',
    customerTypeLabel: 'Customer Type',
    modeExistingCustomer: 'Existing Customer',
    modeNewCustomer: 'New Customer',
    selectExistingPrompt: 'Select Existing Patient',
    receiptTitle: 'Medicine Receipt, Custody & Storage Requirements',
    receiptSub: 'From the moment of receipt, the pharmacy assumes responsibility for correct storage and preservation.',
    lblReceiptDate: 'Receipt Date',
    lblRespStaff: 'Responsible Staff',
    lblStorage: 'Storage Requirement',
    lblCustody: 'Custody Status',
    gridTitle: '7×4 Multi-Dose Organiser Grid',
    gridHint: 'Drag and drop color-coded medicine pills between compartments to correct any placement mistake.',
    notDeblisteredHeader: 'Medicines NOT Deblistered (Kept in Original Packaging)',
    lblPacketsHanded: 'Packets handed over to patient / representative',
    handoverConfirm: 'I confirm organiser, usage instructions, original packages & leaflets were handed over.',
    btnPrint: 'Print Label',
    btnComplete: 'Sign & Complete Organiser',
    existingFound: 'Existing Patient Record Found',
    usePrevRx: 'Use Previous Prescription',
    uploadNewRx: 'Upload New Prescription',
    orgSavedTitle: 'Organiser Saved & Linked to Patient Record',
    btnBackDash: 'Back to Dashboard'
  },
  it: {
    brand: 'DeBlit',
    subtitle: 'Piattaforma MDS Farmacia',
    navDashboard: 'Dashboard',
    navPatients: 'Pazienti',
    btnNewOrg: 'Nuovo Organizzatore Paziente',
    btnPharmacy: 'Profilo Farmacia',
    periodWeek: 'Questa Settimana',
    periodMonth: 'Questo Mese',
    kpiRetention: 'Pazienti Attivi e Continuità',
    kpiOrg: 'Organizzatori Preparati',
    kpiQuality: 'Qualità e Sicurezza',
    kpiEcon: 'Economia del Servizio',
    renewalTitle: 'Avvisi Rinnovo Organizzatore',
    renewalSub: 'Pazienti il cui blister termina entro 1–3 giorni.',
    btnRenew: 'Prepara Successivo',
    daysLeft: 'gg rimasti',
    step1: '1. Paziente e Consenso',
    step2: '2. Farmaci e Presa in Carico',
    step3: '3. Griglia MDS 7×4',
    step4: '4. Etichetta e Firma',
    btnBack: 'Indietro',
    modePatient: 'Paziente Diretto',
    modeGuardian: 'Tutore / Rappresentante',
    lblPatientName: 'Nome e Cognome Paziente *',
    lblCF: 'Codice Fiscale *',
    lblPhone: 'Telefono',
    lblEmail: 'Email',
    lblAllergies: 'Allergie / Note',
    lblDoctor: 'Medico Curante',
    lblDoctorContact: 'Contatto Medico',
    lblGuardianName: 'Nome e Cognome Tutore',
    lblGuardianCF: 'Codice Fiscale Tutore',
    lblGuardianRole: 'Relazione / Ruolo',
    lblGuardianPhone: 'Telefono Tutore',
    lblGuardianEmail: 'Email Tutore',
    lblGuardianRef: 'Rif. Documento / Delega',
    btnSampleGuardian: 'Carica Esempio',
    privacyTitle: 'Informativa Privacy e Dati (GDPR Art. 13)',
    btnViewPrivacy: 'Mostra Dettagli',
    btnHidePrivacy: 'Nascondi Dettagli',
    consentLabel:
      'L’utente / rappresentante è stato informato dell’Informativa Privacy e accetta come i dati personali e sanitari vengono raccolti, usati e conservati per il servizio *',
    letterTitle: 'Lettera d’Incarico',
    btnOpenLetter: 'Apri Lettera d’Incarico e Firma',
    letterOnFile: 'In Archivio — Nuova firma non richiesta',
    letterReqNew: 'Nuova firma richiesta (nuova ricetta / nuovi farmaci)',
    optDigitalSign: 'Disegna Firma (Tablet / Schermo)',
    optUploadLetter: 'Carica Copia Cartacea Firmata',
    lblSignCanvasHint: 'Firma nel riquadro qui sotto con mouse o dito',
    btnClearSig: 'Cancella',
    btnConfirmSig: 'Firma e Collega Documento',
    letterSigned: 'Firmata e Collegata',
    btnContinueStep2: 'Continua ai Farmaci',
    btnContinueStep3: 'Continua alla Griglia 7×4',
    btnContinueStep4: 'Continua a Etichetta e Firma',
    uploadRxTitle: 'Scansiona / Carica Ricetta',
    uploadRxHint: 'Clicca per caricare una ricetta o usa il caso demo politerapia',
    btnLoadDemoRx: 'Carica Ricetta Demo (5 Farmaci)',
    customerTypeLabel: 'Tipo di Cliente',
    modeExistingCustomer: 'Cliente Esistente',
    modeNewCustomer: 'Nuovo Cliente',
    selectExistingPrompt: 'Seleziona Paziente Esistente',
    receiptTitle: 'Presa in Carico, Custodia e Conservazione',
    receiptSub: 'Dal momento del ritiro, la farmacia risponde della corretta conservazione e custodia.',
    lblReceiptDate: 'Data Ritiro',
    lblRespStaff: 'Operatore Responsabile',
    lblStorage: 'Condizioni di Conservazione',
    lblCustody: 'Stato Custodia',
    gridTitle: 'Griglia Organizzatore 7×4',
    gridHint: 'Trascina i farmaci colorati tra gli scomparti per correggere eventuali errori.',
    notDeblisteredHeader: 'Farmaci NON Sblisterati (Confezione Originale)',
    lblPacketsHanded: 'Confezioni consegnate al paziente / tutore',
    handoverConfirm: 'Confermo consegna organizzatore, istruzioni, confezioni originali e foglietti illustrativi.',
    btnPrint: 'Stampa Etichetta',
    btnComplete: 'Firma e Completa',
    existingFound: 'Scheda Paziente Esistente Trovata',
    usePrevRx: 'Usa Ricetta Precedente',
    uploadNewRx: 'Carica Nuova Ricetta',
    orgSavedTitle: 'Organizzatore Salvato e Collegato al Paziente',
    btnBackDash: 'Torna alla Dashboard'
  }
};

// =============================================================================
// CONSTANTS & DEMO DATA
// =============================================================================
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SLOTS = ['Breakfast', 'Lunch', 'Dinner', 'Bedtime'];

const MED_COLORS = [
  'bg-teal-100 text-teal-900 border-teal-300',
  'bg-indigo-100 text-indigo-900 border-indigo-300',
  'bg-rose-100 text-rose-900 border-rose-300',
  'bg-amber-100 text-amber-900 border-amber-300',
  'bg-sky-100 text-sky-900 border-sky-300'
];

const EXCLUDE_REASONS = [
  'Inhaler / Liquid',
  'Moisture-sensitive',
  'Sublingual / Effervescent',
  'Cytotoxic / Special handling',
  'Unstable / Titration'
];

const PHARMACY_INFO = {
  name: 'Farmacia Comunale Siena Centro',
  address: 'Via Banchi di Sopra 42, 53100 Siena (SI)',
  phone: '+39 0577 281940',
  director: 'Dr. Alessandro Conti (Ord. SI #1428)'
};

const SIMULATED_GUARDIAN = {
  name: 'Giulia Bianchi',
  codiceFiscale: 'BNCGLI80C45H501X',
  role: 'Daughter / Legally Authorised Representative',
  phone: '+39 340 882 1940',
  email: 'giulia.bianchi@example.it',
  ref: 'DEL-2026-0412'
};

const createDemoMeds = () => [
  {
    id: 'm1',
    name: 'Cardioaspirin',
    dosage: '100 mg',
    form: 'Tablet',
    prescribedQty: '30 tablets',
    dispensedQty: '30 tablets',
    deblister: true,
    excludeReason: '',
    instructions: '1 tablet daily after lunch.',
    defaultSlots: ['Lunch'],
    colorIdx: 0,
    lot: 'LOT-CA2026A',
    expiry: '2027-06-30',
    verified: true
  },
  {
    id: 'm2',
    name: 'Metformina',
    dosage: '500 mg',
    form: 'Film-coated Tablet',
    prescribedQty: '60 tablets',
    dispensedQty: '60 tablets',
    deblister: true,
    excludeReason: '',
    instructions: '1 tablet with breakfast and 1 with dinner.',
    defaultSlots: ['Breakfast', 'Dinner'],
    colorIdx: 1,
    lot: 'LOT-MF8812',
    expiry: '2027-11-15',
    verified: true
  },
  {
    id: 'm3',
    name: 'Ramipril',
    dosage: '5 mg',
    form: 'Capsule',
    prescribedQty: '28 capsules',
    dispensedQty: '28 capsules',
    deblister: true,
    excludeReason: '',
    instructions: '1 capsule every morning.',
    defaultSlots: ['Breakfast'],
    colorIdx: 2,
    lot: 'LOT-RM4409',
    expiry: '2028-01-20',
    verified: true
  },
  {
    id: 'm4',
    name: 'Atorvastatina',
    dosage: '20 mg',
    form: 'Tablet',
    prescribedQty: '30 tablets',
    dispensedQty: '30 tablets',
    deblister: true,
    excludeReason: '',
    instructions: '1 tablet at bedtime.',
    defaultSlots: ['Bedtime'],
    colorIdx: 3,
    lot: 'LOT-AT9931',
    expiry: '2027-08-10',
    verified: true
  },
  {
    id: 'm5',
    name: 'Salbutamolo Spray',
    dosage: '100 mcg',
    form: 'Pressurised Inhaler',
    prescribedQty: '1 inhaler',
    dispensedQty: '1 inhaler',
    deblister: false,
    excludeReason: 'Inhaler / Liquid',
    instructions: '2 puffs every 12 hours (or as needed for shortness of breath). Rinse mouth after use. Keep in original inhaler.',
    defaultSlots: [],
    colorIdx: 4,
    lot: 'LOT-SB7704',
    expiry: '2027-09-20',
    verified: true
  }
];

const INITIAL_PATIENTS = [
  {
    id: 'p1',
    name: 'Elena Conti',
    codiceFiscale: 'CNTLNE48M52I726K',
    phone: '+39 333 412 8891',
    email: 'elena.conti@example.it',
    allergies: 'Penicillin',
    doctorName: 'Dr. Matteo Ferrari',
    doctorContact: '+39 0577 441209',
    daysLeft: 1,
    hasGuardian: true,
    guardian: SIMULATED_GUARDIAN,
    history: [{ orgId: 'ORG-2026-1041', date: '2026-12-10', medsCount: 5, status: 'Active' }],
    comms: [{ date: '2026-12-08', subject: 'Regular intake confirmed; inhaler refill due', staff: 'Dr. Chiara Moretti' }]
  },
  {
    id: 'p2',
    name: 'Giuseppe Bellini',
    codiceFiscale: 'BLLGPP41A15I726R',
    phone: '+39 339 770 1123',
    email: 'g.bellini@example.it',
    allergies: 'None recorded',
    doctorName: 'Dr. Lucia Neri',
    doctorContact: '+39 0577 332810',
    daysLeft: 2,
    hasGuardian: false,
    history: [{ orgId: 'ORG-2026-1038', date: '2026-12-11', medsCount: 4, status: 'Active' }],
    comms: []
  },
  {
    id: 'p3',
    name: 'Anna Ferretti',
    codiceFiscale: 'FRRNNA55C48I726P',
    phone: '+39 347 908 2214',
    email: 'anna.ferretti@example.it',
    allergies: 'Sulfonamides',
    doctorName: 'Dr. Matteo Ferrari',
    doctorContact: '+39 0577 441209',
    daysLeft: 3,
    hasGuardian: false,
    history: [{ orgId: 'ORG-2026-1032', date: '2026-12-12', medsCount: 5, status: 'Active' }],
    comms: []
  }
];

const buildInitialGrid = (medList) => {
  const g = {};
  DAYS.forEach((d) => {
    g[d] = {};
    SLOTS.forEach((s) => {
      g[d][s] = medList
        .filter((m) => m.deblister && (m.defaultSlots || []).includes(s))
        .map((m) => m.id);
    });
  });
  return g;
};

// =============================================================================
// MAIN APPLICATION
// =============================================================================
export default function App() {
  const [lang, setLang] = useState('en');
  const t = TRANSLATIONS[lang];

  const [view, setView] = useState('dashboard'); // 'dashboard' | 'pipeline' | 'patients' | 'patient_detail'
  const [period, setPeriod] = useState('month');
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [completedCount, setCompletedCount] = useState(0);

  // Drawers & Modals
  const [kpiDrawer, setKpiDrawer] = useState(null); // null | 'retention' | 'org' | 'quality' | 'econ'
  const [pharmacyOpen, setPharmacyOpen] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [letterModalOpen, setLetterModalOpen] = useState(false);

  // Pipeline State
  const [step, setStep] = useState(1);
  const [patientQuery, setPatientQuery] = useState('');
  const [isExistingMatch, setIsExistingMatch] = useState(false);
  const [rxChoice, setRxChoice] = useState(null); // 'previous' | 'new'
  const [uploadedRxUrl, setUploadedRxUrl] = useState(null);
  const [patientForm, setPatientForm] = useState({
    name: '',
    codiceFiscale: '',
    phone: '',
    email: '',
    allergies: 'None recorded',
    doctorName: '',
    doctorContact: '',
    hasGuardian: false,
    guardianName: '',
    guardianCF: '',
    guardianRole: '',
    guardianPhone: '',
    guardianEmail: '',
    guardianRef: '',
    consentGiven: false
  });

  // Letter of Assignment & Hand-Drawn Signature Canvas
  const [letterMethod, setLetterMethod] = useState('sign'); // 'sign' | 'upload'
  const [letterSigDataUrl, setLetterSigDataUrl] = useState(null);
  const [hasDrawnSig, setHasDrawnSig] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const canvasRef = useRef(null);
  const [letterFile, setLetterFile] = useState('');
  const [letterSigned, setLetterSigned] = useState(false);

  // Medications, Receipt & Grid
  const [meds, setMeds] = useState(createDemoMeds());
  const [grid, setGrid] = useState(() => buildInitialGrid(createDemoMeds()));
  const [dragInfo, setDragInfo] = useState(null);
  const [receipt, setReceipt] = useState({
    date: new Date().toISOString().slice(0, 10),
    rep: 'Dr. Chiara Moretti',
    storage: 'Room Temp (<25°C), Dry Place',
    custody: 'Under Pharmacy Custody'
  });

  // Step 4 Sign-Off
  const [orgId, setOrgId] = useState('ORG-2026-1052');
  const [packetsHanded, setPacketsHanded] = useState(1);
  const [handoverConfirmed, setHandoverConfirmed] = useState(false);
  const [pharmacistSig, setPharmacistSig] = useState('Dr. Chiara Moretti');
  const [orgCompleted, setOrgCompleted] = useState(false);

  // Doctor communication draft
  const [newComm, setNewComm] = useState('');

  // Dynamic KPI values
  const metrics = useMemo(() => {
    const mult = period === 'week' ? 0.25 : 1;
    return {
      activePatients: Math.round(64 * mult) + patients.length,
      retentionRate: '84%',
      orgPrepared: Math.round(148 * mult) + completedCount,
      avgPrepTime: '11.4 min',
      errorFree: '99.2%',
      nearMisses: Math.max(1, Math.round(4 * mult)),
      revenue: `€${(Math.round(148 * mult) + completedCount) * 15}`,
      margin: '42%'
    };
  }, [period, completedCount, patients.length]);

  const startNewOrganiser = () => {
    const demo = createDemoMeds();
    setStep(1);
    setPatientQuery('');
    setIsExistingMatch(false);
    setRxChoice(null);
    setUploadedRxUrl(null);
    setLetterSigned(false);
    setLetterSigDataUrl(null);
    setHasDrawnSig(false);
    setLetterFile('');
    setOrgCompleted(false);
    setHandoverConfirmed(false);
    setPacketsHanded(1);
    setOrgId(`ORG-2026-${1052 + completedCount}`);
    setMeds(demo);
    setGrid(buildInitialGrid(demo));
    setPatientForm({
      name: '',
      codiceFiscale: '',
      phone: '',
      email: '',
      allergies: 'None recorded',
      doctorName: 'Dr. Matteo Ferrari',
      doctorContact: '+39 0577 441209',
      hasGuardian: false,
      guardianName: '',
      guardianCF: '',
      guardianRole: '',
      guardianPhone: '',
      guardianEmail: '',
      guardianRef: '',
      consentGiven: false
    });
    setView('pipeline');
  };

  const startForExistingPatient = (patient) => {
    const demo = createDemoMeds();
    setStep(1);
    setPatientQuery(patient.name);
    setIsExistingMatch(true);
    setRxChoice('previous');
    setUploadedRxUrl(null);
    setLetterSigned(false);
    setLetterSigDataUrl(null);
    setHasDrawnSig(false);
    setOrgCompleted(false);
    setHandoverConfirmed(false);
    setOrgId(`ORG-2026-${1052 + completedCount}`);
    setMeds(demo);
    setGrid(buildInitialGrid(demo));
    setPatientForm({
      name: patient.name,
      codiceFiscale: patient.codiceFiscale,
      phone: patient.phone || '',
      email: patient.email || '',
      allergies: patient.allergies || 'None recorded',
      doctorName: patient.doctorName || '',
      doctorContact: patient.doctorContact || '',
      hasGuardian: !!patient.hasGuardian,
      guardianName: patient.guardian?.name || SIMULATED_GUARDIAN.name,
      guardianCF: patient.guardian?.codiceFiscale || SIMULATED_GUARDIAN.codiceFiscale,
      guardianRole: patient.guardian?.role || SIMULATED_GUARDIAN.role,
      guardianPhone: patient.guardian?.phone || SIMULATED_GUARDIAN.phone,
      guardianEmail: patient.guardian?.email || SIMULATED_GUARDIAN.email,
      guardianRef: patient.guardian?.ref || SIMULATED_GUARDIAN.ref,
      consentGiven: false
    });
    setView('pipeline');
  };

  const handleLoadDemoRx = () => {
    const demo = createDemoMeds();
    setMeds(demo);
    setGrid(buildInitialGrid(demo));
    if (!isExistingMatch) {
      setPatientForm({
        name: 'Marco Rossi',
        codiceFiscale: 'RSSMRC52D18I726W',
        phone: '+39 335 612 7740',
        email: 'marco.rossi@example.it',
        allergies: 'None recorded',
        doctorName: 'Dr. Matteo Ferrari',
        doctorContact: '+39 0577 441209',
        hasGuardian: true,
        guardianName: SIMULATED_GUARDIAN.name,
        guardianCF: SIMULATED_GUARDIAN.codiceFiscale,
        guardianRole: SIMULATED_GUARDIAN.role,
        guardianPhone: SIMULATED_GUARDIAN.phone,
        guardianEmail: SIMULATED_GUARDIAN.email,
        guardianRef: SIMULATED_GUARDIAN.ref,
        consentGiven: true
      });
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedRxUrl(URL.createObjectURL(file));
    handleLoadDemoRx();
  };

  // Hand-drawn signature canvas handlers (mouse + touch)
  const getCanvasPos = (e, canvas) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: (clientX - rect.left) * (canvas.width / rect.width),
      y: (clientY - rect.top) * (canvas.height / rect.height)
    };
  };

  const startDrawingSig = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const pos = getCanvasPos(e, canvas);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    setIsDrawing(true);
    setHasDrawnSig(true);
  };

  const drawSig = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const pos = getCanvasPos(e, canvas);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
  };

  const stopDrawingSig = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    if (canvasRef.current) {
      setLetterSigDataUrl(canvasRef.current.toDataURL('image/png'));
    }
  };

  const clearSignatureCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawnSig(false);
    setLetterSigDataUrl(null);
  };

  // Drag & Drop handlers for 7×4 MDS grid
  const handleDropCell = (targetDay, targetSlot) => {
    if (!dragInfo) return;
    const { medId, fromDay, fromSlot } = dragInfo;
    if (fromDay === targetDay && fromSlot === targetSlot) {
      setDragInfo(null);
      return;
    }
    setGrid((prev) => {
      const next = { ...prev };
      next[fromDay] = {
        ...next[fromDay],
        [fromSlot]: next[fromDay][fromSlot].filter((id) => id !== medId)
      };
      const targetList = next[targetDay][targetSlot];
      next[targetDay] = {
        ...next[targetDay],
        [targetSlot]: targetList.includes(medId) ? targetList : [...targetList, medId]
      };
      return next;
    });
    setDragInfo(null);
  };

  const handleRemoveFromCell = (day, slot, medId) => {
    setGrid((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [slot]: prev[day][slot].filter((id) => id !== medId)
      }
    }));
  };

  const handleCompleteOrganiser = () => {
    setCompletedCount((c) => c + 1);
    setOrgCompleted(true);
    setPatients((prev) => {
      const exists = prev.find((p) => p.codiceFiscale === patientForm.codiceFiscale);
      const entry = { orgId, date: receipt.date, medsCount: meds.length, status: 'Completed' };
      if (exists) {
        return prev.map((p) =>
          p.id === exists.id ? { ...p, daysLeft: 7, history: [entry, ...(p.history || [])] } : p
        );
      }
      return [
        {
          id: `p${Date.now()}`,
          name: patientForm.name || 'New Patient',
          codiceFiscale: patientForm.codiceFiscale || 'N/A',
          phone: patientForm.phone,
          email: patientForm.email,
          allergies: patientForm.allergies,
          doctorName: patientForm.doctorName,
          doctorContact: patientForm.doctorContact,
          daysLeft: 7,
          hasGuardian: patientForm.hasGuardian,
          guardian: patientForm.hasGuardian
            ? {
                name: patientForm.guardianName,
                codiceFiscale: patientForm.guardianCF,
                role: patientForm.guardianRole,
                phone: patientForm.guardianPhone,
                email: patientForm.guardianEmail,
                ref: patientForm.guardianRef
              }
            : null,
          history: [entry],
          comms: []
        },
        ...prev
      ];
    });
  };

  const activePatient = patients.find((p) => p.id === selectedPatientId) || patients[0];
  const excludedMeds = meds.filter((m) => !m.deblister);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* TOP BAR */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <button
            onClick={() => setView('dashboard')}
            className="flex items-center gap-2.5 text-left cursor-pointer"
          >
            <div className="w-8 h-8 rounded-lg bg-[#0D9488] text-white flex items-center justify-center font-bold text-sm">
              D
            </div>
            <div>
              <div className="text-sm font-bold leading-none text-slate-900">{t.brand}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">{t.subtitle}</div>
            </div>
          </button>

          <nav className="hidden sm:flex items-center gap-1">
            <button
              onClick={() => setView('dashboard')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                view === 'dashboard' ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {t.navDashboard}
            </button>
            <button
              onClick={() => setView('patients')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                view === 'patients' || view === 'patient_detail'
                  ? 'bg-slate-100 text-slate-900'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {t.navPatients}
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setLang((l) => (l === 'en' ? 'it' : 'en'))}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#0D9488]" />
            {lang.toUpperCase()}
          </button>
          <button
            onClick={() => setPharmacyOpen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            <Building2 className="w-3.5 h-3.5 text-slate-500" />
            <span className="hidden md:inline">{t.btnPharmacy}</span>
          </button>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* DASHBOARD VIEW                                                        */}
      {/* ===================================================================== */}
      {view === 'dashboard' && (
        <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl p-1">
              <button
                onClick={() => setPeriod('week')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  period === 'week' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                {t.periodWeek}
              </button>
              <button
                onClick={() => setPeriod('month')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                  period === 'month' ? 'bg-slate-900 text-white' : 'text-slate-600'
                }`}
              >
                {t.periodMonth}
              </button>
            </div>

            <button
              onClick={startNewOrganiser}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-sm font-semibold shadow-sm cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {t.btnNewOrg}
            </button>
          </div>

          {/* Executive KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { id: 'retention', label: t.kpiRetention, value: metrics.activePatients, sub: `${metrics.retentionRate} repeat`, icon: Users },
              { id: 'org', label: t.kpiOrg, value: metrics.orgPrepared, sub: `Avg ${metrics.avgPrepTime}`, icon: Package },
              { id: 'quality', label: t.kpiQuality, value: metrics.errorFree, sub: `${metrics.nearMisses} near misses caught`, icon: ShieldCheck },
              { id: 'econ', label: t.kpiEcon, value: metrics.revenue, sub: `${metrics.margin} margin`, icon: Activity }
            ].map((k) => {
              const Icon = k.icon;
              return (
                <button
                  key={k.id}
                  onClick={() => setKpiDrawer(k.id)}
                  className="bg-white border border-slate-200 rounded-2xl p-5 text-left hover:border-[#0D9488] transition cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-slate-500">{k.label}</span>
                    <Icon className="w-4 h-4 text-[#0D9488]" />
                  </div>
                  <div className="text-2xl font-bold text-slate-900">{k.value}</div>
                  <div className="text-xs text-slate-500 mt-1 flex items-center justify-between">
                    <span>{k.sub}</span>
                    <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition text-[#0D9488]" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Renewal Alerts */}
          <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-600" />
                  {t.renewalTitle}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">{t.renewalSub}</p>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                {patients.filter((p) => p.daysLeft <= 3).length} due
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {patients
                .filter((p) => p.daysLeft <= 3)
                .map((p) => (
                  <div key={p.id} className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <button
                        onClick={() => {
                          setSelectedPatientId(p.id);
                          setView('patient_detail');
                        }}
                        className="text-sm font-semibold text-slate-900 hover:text-[#0D9488] hover:underline cursor-pointer"
                      >
                        {p.name}
                      </button>
                      <div className="text-xs text-slate-500 font-mono">{p.codiceFiscale}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          p.daysLeft <= 1
                            ? 'bg-rose-50 text-rose-700 border border-rose-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {p.daysLeft} {t.daysLeft}
                      </span>
                      <button
                        onClick={() => startForExistingPatient(p)}
                        className="px-3.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                      >
                        {t.btnRenew}
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          </section>
        </main>
      )}

      {/* ===================================================================== */}
      {/* PATIENTS ARCHIVE                                                      */}
      {/* ===================================================================== */}
      {view === 'patients' && (
        <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h1 className="text-lg font-bold text-slate-900">{t.navPatients}</h1>
            <button
              onClick={startNewOrganiser}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D9488] text-white text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {t.btnNewOrg}
            </button>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl divide-y divide-slate-100">
            {patients.map((p) => (
              <div key={p.id} className="px-5 py-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <button
                    onClick={() => {
                      setSelectedPatientId(p.id);
                      setView('patient_detail');
                    }}
                    className="text-sm font-semibold text-slate-900 hover:text-[#0D9488] hover:underline cursor-pointer"
                  >
                    {p.name}
                  </button>
                  <div className="text-xs text-slate-500 font-mono">
                    {p.codiceFiscale} • {p.phone}
                  </div>
                </div>
                <button
                  onClick={() => startForExistingPatient(p)}
                  className="px-3.5 py-1.5 rounded-lg border border-slate-200 hover:border-[#0D9488] text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  {t.btnRenew}
                </button>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* ===================================================================== */}
      {/* PATIENT PROFILE & DOCTOR COMMUNICATIONS                               */}
      {/* ===================================================================== */}
      {view === 'patient_detail' && activePatient && (
        <main className="max-w-5xl mx-auto p-4 sm:p-6 space-y-5">
          <button
            onClick={() => setView('patients')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {t.btnBack}
          </button>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold text-slate-900">{activePatient.name}</h1>
                <p className="text-xs font-mono text-slate-500">{activePatient.codiceFiscale}</p>
              </div>
              <button
                onClick={() => startForExistingPatient(activePatient)}
                className="px-4 py-2 rounded-xl bg-[#0D9488] text-white text-xs font-semibold cursor-pointer"
              >
                {t.btnRenew}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-slate-100 text-xs">
              <div>
                <span className="text-slate-400 block">Contact</span>
                <strong>{activePatient.phone}</strong>
                <div>{activePatient.email}</div>
              </div>
              <div>
                <span className="text-slate-400 block">Allergies</span>
                <strong>{activePatient.allergies}</strong>
              </div>
              <div>
                <span className="text-slate-400 block">Treating Doctor</span>
                <strong>{activePatient.doctorName}</strong>
                <div>{activePatient.doctorContact}</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="text-sm font-bold text-slate-900">Doctor Communications Log</h2>
            <div className="flex gap-2">
              <input
                value={newComm}
                onChange={(e) => setNewComm(e.target.value)}
                placeholder="Log intake regularity note, issue, or prescription renewal request..."
                className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-xs"
              />
              <button
                onClick={() => {
                  if (!newComm.trim()) return;
                  setPatients((prev) =>
                    prev.map((p) =>
                      p.id === activePatient.id
                        ? {
                            ...p,
                            comms: [
                              { date: new Date().toISOString().slice(0, 10), subject: newComm, staff: receipt.rep },
                              ...(p.comms || [])
                            ]
                          }
                        : p
                    )
                  );
                  setNewComm('');
                }}
                className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold cursor-pointer"
              >
                Save Note
              </button>
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {(activePatient.comms || []).map((c, idx) => (
                <div key={idx} className="py-2.5 flex justify-between gap-2">
                  <div>
                    <div className="font-medium text-slate-800">{c.subject}</div>
                    <div className="text-slate-400">{c.staff}</div>
                  </div>
                  <span className="font-mono text-slate-500">{c.date}</span>
                </div>
              ))}
            </div>
          </div>
        </main>
      )}

      {/* ===================================================================== */}
      {/* UNIFIED 4-STEP PIPELINE                                               */}
      {/* ===================================================================== */}
      {view === 'pipeline' && (
        <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-5">
          {/* Top Back-Trace Bar & Stepper */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              onClick={() => (step === 1 ? setView('dashboard') : setStep((s) => s - 1))}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              {t.btnBack}
            </button>

            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { n: 1, label: t.step1 },
                { n: 2, label: t.step2 },
                { n: 3, label: t.step3 },
                { n: 4, label: t.step4 }
              ].map((s) => (
                <button
                  key={s.n}
                  onClick={() => setStep(s.n)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${
                    step === s.n
                      ? 'bg-[#0D9488] text-white'
                      : step > s.n
                      ? 'bg-teal-50 text-teal-800 border border-teal-200'
                      : 'bg-white text-slate-500 border border-slate-200'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* STEP 1: PATIENT, GUARDIAN, PRIVACY & LETTER OF ASSIGNMENT */}
          {step === 1 && (
            <div className="space-y-5">
              {/* Smart Patient Identification: Type Name or CF -> Auto-Suggest or Create New */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">
                      {lang === 'en' ? 'Identify Patient' : 'Identifica Paziente'}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {lang === 'en'
                        ? 'Start typing a name or Codice Fiscale. Select an existing match or add them as new.'
                        : 'Inizia a scrivere nome o Codice Fiscale. Seleziona una corrispondenza o aggiungi come nuovo.'}
                    </p>
                  </div>
                  {isExistingMatch && (
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {t.existingFound}
                    </span>
                  )}
                </div>

                <div className="relative">
                  <input
                    value={patientQuery}
                    onChange={(e) => {
                      const val = e.target.value;
                      setPatientQuery(val);
                      setIsExistingMatch(false);
                      setPatientForm((prev) => ({ ...prev, name: val }));
                    }}
                    placeholder={
                      lang === 'en'
                        ? 'Type patient name or Codice Fiscale (e.g., Elena, Giuseppe, Marco)...'
                        : 'Scrivi nome paziente o Codice Fiscale (es. Elena, Giuseppe, Marco)...'
                    }
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-[#0D9488]"
                  />

                  {patientQuery.trim().length > 0 && !isExistingMatch && (
                    <div className="mt-2 bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden divide-y divide-slate-100">
                      {patients
                        .filter(
                          (p) =>
                            p.name.toLowerCase().includes(patientQuery.toLowerCase()) ||
                            p.codiceFiscale.toLowerCase().includes(patientQuery.toLowerCase())
                        )
                        .map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => startForExistingPatient(p)}
                            className="w-full px-4 py-2.5 text-left hover:bg-teal-50/50 flex items-center justify-between gap-2 cursor-pointer"
                          >
                            <div>
                              <div className="text-sm font-semibold text-slate-900">{p.name}</div>
                              <div className="text-[11px] font-mono text-slate-500">{p.codiceFiscale}</div>
                            </div>
                            <span className="text-[11px] font-semibold text-[#0D9488]">
                              {lang === 'en' ? 'Select Existing' : 'Seleziona Esistente'}
                            </span>
                          </button>
                        ))}

                      <button
                        type="button"
                        onClick={() => {
                          setIsExistingMatch(false);
                          setRxChoice('new');
                          setPatientForm((prev) => ({ ...prev, name: patientQuery.trim() }));
                        }}
                        className="w-full px-4 py-2.5 text-left bg-slate-50 hover:bg-slate-100 flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="text-xs font-semibold text-slate-800">
                          {lang === 'en'
                            ? `Add "${patientQuery.trim()}" as a new patient`
                            : `Aggiungi "${patientQuery.trim()}" come nuovo paziente`}
                        </div>
                        <Plus className="w-4 h-4 text-[#0D9488]" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Once an existing patient is chosen, subtly ask Previous vs New Rx */}
                {isExistingMatch && (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                    <span className="text-xs font-semibold text-slate-700">
                      {lang === 'en' ? 'Prescription Source:' : 'Origine Ricetta:'}
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => setRxChoice('previous')}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                          rxChoice === 'previous'
                            ? 'bg-[#0D9488] text-white border-[#0D9488]'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {t.usePrevRx}
                      </button>
                      <button
                        type="button"
                        onClick={() => setRxChoice('new')}
                        className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                          rxChoice === 'new'
                            ? 'bg-[#0D9488] text-white border-[#0D9488]'
                            : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {t.uploadNewRx}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Prescription Upload (Shown when New Prescription is selected) */}
              {rxChoice !== 'previous' && (
                <div className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center">
                      <Upload className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{t.uploadRxTitle}</div>
                      <div className="text-xs text-slate-500">{t.uploadRxHint}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <label className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold cursor-pointer">
                      <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                      Choose File
                    </label>
                    <button
                      type="button"
                      onClick={handleLoadDemoRx}
                      className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                    >
                      {t.btnLoadDemoRx}
                    </button>
                  </div>
                </div>
              )}

              {/* Patient & Guardian Form */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                    <User className="w-4 h-4 text-[#0D9488]" />
                    Patient Details
                  </h3>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setPatientForm((prev) => ({ ...prev, hasGuardian: false }))}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        !patientForm.hasGuardian
                          ? 'bg-[#0D9488] text-white border-[#0D9488]'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      {t.modePatient}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setPatientForm((prev) => ({
                          ...prev,
                          hasGuardian: true,
                          guardianName: prev.guardianName || SIMULATED_GUARDIAN.name,
                          guardianCF: prev.guardianCF || SIMULATED_GUARDIAN.codiceFiscale,
                          guardianRole: prev.guardianRole || SIMULATED_GUARDIAN.role,
                          guardianPhone: prev.guardianPhone || SIMULATED_GUARDIAN.phone,
                          guardianEmail: prev.guardianEmail || SIMULATED_GUARDIAN.email,
                          guardianRef: prev.guardianRef || SIMULATED_GUARDIAN.ref
                        }))
                      }
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                        patientForm.hasGuardian
                          ? 'bg-[#0D9488] text-white border-[#0D9488]'
                          : 'bg-white text-slate-600 border-slate-200'
                      }`}
                    >
                      {t.modeGuardian}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.lblPatientName}</label>
                    <input
                      value={patientForm.name}
                      onChange={(e) => setPatientForm({ ...patientForm, name: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.lblCF}</label>
                    <input
                      value={patientForm.codiceFiscale}
                      onChange={(e) => setPatientForm({ ...patientForm, codiceFiscale: e.target.value.toUpperCase() })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 font-mono uppercase"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.lblPhone}</label>
                    <input
                      value={patientForm.phone}
                      onChange={(e) => setPatientForm({ ...patientForm, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.lblEmail}</label>
                    <input
                      value={patientForm.email}
                      onChange={(e) => setPatientForm({ ...patientForm, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.lblDoctor}</label>
                    <input
                      value={patientForm.doctorName}
                      onChange={(e) => setPatientForm({ ...patientForm, doctorName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.lblDoctorContact}</label>
                    <input
                      value={patientForm.doctorContact}
                      onChange={(e) => setPatientForm({ ...patientForm, doctorContact: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>
                </div>

                {patientForm.hasGuardian && (
                  <div className="space-y-3 bg-indigo-50/40 p-4 rounded-xl border border-indigo-100">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          setPatientForm((prev) => ({
                            ...prev,
                            guardianName: SIMULATED_GUARDIAN.name,
                            guardianCF: SIMULATED_GUARDIAN.codiceFiscale,
                            guardianRole: SIMULATED_GUARDIAN.role,
                            guardianPhone: SIMULATED_GUARDIAN.phone,
                            guardianEmail: SIMULATED_GUARDIAN.email,
                            guardianRef: SIMULATED_GUARDIAN.ref
                          }))
                        }
                        className="text-[11px] font-semibold text-indigo-700 hover:underline cursor-pointer"
                      >
                        {t.btnSampleGuardian}
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.lblGuardianName}</label>
                        <input
                          value={patientForm.guardianName}
                          onChange={(e) => setPatientForm({ ...patientForm, guardianName: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.lblGuardianCF}</label>
                        <input
                          value={patientForm.guardianCF}
                          onChange={(e) => setPatientForm({ ...patientForm, guardianCF: e.target.value.toUpperCase() })}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono uppercase"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.lblGuardianRole}</label>
                        <input
                          value={patientForm.guardianRole}
                          onChange={(e) => setPatientForm({ ...patientForm, guardianRole: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.lblGuardianPhone}</label>
                        <input
                          value={patientForm.guardianPhone}
                          onChange={(e) => setPatientForm({ ...patientForm, guardianPhone: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.lblGuardianEmail}</label>
                        <input
                          value={patientForm.guardianEmail}
                          onChange={(e) => setPatientForm({ ...patientForm, guardianEmail: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-600 mb-1">{t.lblGuardianRef}</label>
                        <input
                          value={patientForm.guardianRef}
                          onChange={(e) => setPatientForm({ ...patientForm, guardianRef: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-mono"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Privacy & Data Notice + Formal Letter of Assignment */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#0D9488]" />
                    {t.privacyTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setPrivacyModalOpen((v) => !v)}
                    className="text-xs font-semibold text-[#0D9488] hover:underline cursor-pointer"
                  >
                    {privacyModalOpen ? t.btnHidePrivacy : t.btnViewPrivacy}
                  </button>
                </div>

                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={patientForm.consentGiven}
                    onChange={(e) => setPatientForm({ ...patientForm, consentGiven: e.target.checked })}
                    className="mt-0.5 w-4 h-4 accent-[#0D9488]"
                  />
                  <span className="text-xs text-slate-700 leading-relaxed">{t.consentLabel}</span>
                </label>

                {privacyModalOpen && (
                  <div className="p-3.5 rounded-xl bg-teal-50/40 border border-teal-200/70 text-[11px] text-slate-700 space-y-1.5">
                    <div><strong>Data Controller:</strong> {PHARMACY_INFO.name} ({PHARMACY_INFO.address})</div>
                    <div><strong>Purpose:</strong> Personalised MDS organiser preparation, traceability under Decreto 239/2026, and doctor communications.</div>
                    <div><strong>Retention:</strong> Retained per statutory pharmacy & health record obligations.</div>
                    <div><strong>Rights:</strong> Access, rectification, erasure, or withdrawal under GDPR Art. 15–22.</div>
                  </div>
                )}

                <div className="text-[11px] text-slate-500 flex flex-wrap gap-x-4 gap-y-1 pt-1">
                  <span>Recorded Date: <strong>{receipt.date}</strong></span>
                  <span>Responsible Employee: <strong>{receipt.rep}</strong></span>
                </div>

                <div className="border-t border-slate-100 pt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-slate-900 flex items-center gap-2">
                      <FileSignature className="w-4 h-4 text-[#0D9488]" />
                      {t.letterTitle}
                    </div>
                    <span
                      className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${
                        rxChoice === 'previous' || letterSigned
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {rxChoice === 'previous' ? t.letterOnFile : letterSigned ? t.letterSigned : t.letterReqNew}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setLetterModalOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold shadow-xs cursor-pointer"
                  >
                    <FileSignature className="w-4 h-4" />
                    {t.btnOpenLetter}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
                >
                  {t.btnContinueStep2}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: MEDICINES, DEBLISTERING ELIGIBILITY & RECEIPT */}
          {step === 2 && (
            <div className="space-y-5">
              {uploadedRxUrl && (
                <div className="bg-white border border-slate-200 rounded-2xl p-4">
                  <div className="text-xs font-semibold text-slate-600 mb-2">Uploaded Prescription Preview</div>
                  <img src={uploadedRxUrl} alt="Prescription" className="max-h-52 rounded-lg border border-slate-200" />
                </div>
              )}

              <div className="space-y-3">
                {meds.map((m, idx) => (
                  <div
                    key={m.id}
                    className={`p-4 rounded-2xl border space-y-3 ${
                      m.deblister ? 'bg-white border-slate-200' : 'bg-amber-50/60 border-amber-200'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${MED_COLORS[m.colorIdx % MED_COLORS.length]}`}>
                          {m.name} {m.dosage}
                        </span>
                        <span className="text-xs text-slate-500">{m.form}</span>
                      </div>

                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-semibold text-slate-600">{t.lblDeblister}</span>
                        <button
                          type="button"
                          onClick={() =>
                            setMeds((prev) =>
                              prev.map((item, i) => (i === idx ? { ...item, deblister: true } : item))
                            )
                          }
                          className={`px-2.5 py-1 rounded-lg font-semibold border cursor-pointer ${
                            m.deblister ? 'bg-[#0D9488] text-white border-[#0D9488]' : 'bg-white text-slate-600'
                          }`}
                        >
                          {t.lblYes}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setMeds((prev) =>
                              prev.map((item, i) =>
                                i === idx
                                  ? { ...item, deblister: false, excludeReason: item.excludeReason || EXCLUDE_REASONS[0] }
                                  : item
                              )
                            )
                          }
                          className={`px-2.5 py-1 rounded-lg font-semibold border cursor-pointer ${
                            !m.deblister ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-slate-600'
                          }`}
                        >
                          {t.lblNo}
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 text-xs">
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">Prescribed Qty</label>
                        <input
                          value={m.prescribedQty}
                          onChange={(e) =>
                            setMeds((prev) => prev.map((it, i) => (i === idx ? { ...it, prescribedQty: e.target.value } : it)))
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">Dispensed Qty</label>
                        <input
                          value={m.dispensedQty}
                          onChange={(e) =>
                            setMeds((prev) => prev.map((it, i) => (i === idx ? { ...it, dispensedQty: e.target.value } : it)))
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">Batch / Lot</label>
                        <input
                          value={m.lot}
                          onChange={(e) =>
                            setMeds((prev) => prev.map((it, i) => (i === idx ? { ...it, lot: e.target.value } : it)))
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-semibold text-slate-500 mb-1">Use-By / Expiry</label>
                        <input
                          type="date"
                          value={m.expiry}
                          onChange={(e) =>
                            setMeds((prev) => prev.map((it, i) => (i === idx ? { ...it, expiry: e.target.value } : it)))
                          }
                          className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white"
                        />
                      </div>
                    </div>

                    {!m.deblister && (
                      <div className="pt-2 border-t border-amber-200/70 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div>
                          <label className="block text-[10px] font-semibold text-amber-900 mb-1">{t.lblExcludeReason}</label>
                          <select
                            value={m.excludeReason}
                            onChange={(e) =>
                              setMeds((prev) =>
                                prev.map((item, i) => (i === idx ? { ...item, excludeReason: e.target.value } : item))
                              )
                            }
                            className="w-full px-2.5 py-1.5 rounded-lg border border-amber-300 bg-white text-amber-900 text-xs"
                          >
                            {EXCLUDE_REASONS.map((r) => (
                              <option key={r}>{r}</option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] font-semibold text-amber-900 mb-1">{t.lblTakeInstructions}</label>
                          <input
                            value={m.instructions || ''}
                            onChange={(e) =>
                              setMeds((prev) =>
                                prev.map((item, i) => (i === idx ? { ...item, instructions: e.target.value } : item))
                              )
                            }
                            placeholder="e.g., 2 puffs every 12 hours"
                            className="w-full px-2.5 py-1.5 rounded-lg border border-amber-300 bg-white text-slate-800 text-xs"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Medicine Receipt, Custody & Storage */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">{t.receiptTitle}</h3>
                  <p className="text-xs text-slate-500">{t.receiptSub}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-1">{t.lblReceiptDate}</label>
                    <input
                      type="date"
                      value={receipt.date}
                      onChange={(e) => setReceipt({ ...receipt, date: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-1">{t.lblRespStaff}</label>
                    <input
                      value={receipt.rep}
                      onChange={(e) => setReceipt({ ...receipt, rep: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-1">{t.lblStorage}</label>
                    <select
                      value={receipt.storage}
                      onChange={(e) => setReceipt({ ...receipt, storage: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white"
                    >
                      <option>Room Temp (&lt;25°C), Dry Place</option>
                      <option>Refrigerated (2–8°C)</option>
                      <option>Protect from Light</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-semibold text-slate-500 mb-1">{t.lblCustody}</label>
                    <input
                      value={receipt.custody}
                      onChange={(e) => setReceipt({ ...receipt, custody: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold cursor-pointer"
                >
                  {t.btnBack}
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold cursor-pointer"
                >
                  {t.btnContinueStep3}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: COLOR-CODED DRAG & DROP 7×4 MDS GRID */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-2xl p-4">
                <h2 className="text-sm font-bold text-slate-900">{t.gridTitle}</h2>
                <p className="text-xs text-slate-500">{t.gridHint}</p>
              </div>

              <div className="overflow-x-auto bg-white border border-slate-200 rounded-2xl">
                <table className="w-full text-xs border-collapse min-w-[760px]">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="p-2.5 text-left font-semibold text-slate-600 w-20">Day</th>
                      {SLOTS.map((slot) => (
                        <th key={slot} className="p-2.5 text-left font-semibold text-slate-600">
                          {slot}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {DAYS.map((day) => (
                      <tr key={day}>
                        <td className="p-2.5 font-bold text-slate-800 bg-slate-50/50">{day}</td>
                        {SLOTS.map((slot) => (
                          <td
                            key={slot}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={() => handleDropCell(day, slot)}
                            className="p-2 align-top min-h-[56px] border-l border-slate-100 hover:bg-teal-50/30 transition"
                          >
                            <div className="flex flex-wrap gap-1">
                              {(grid[day]?.[slot] || []).map((medId) => {
                                const med = meds.find((m) => m.id === medId);
                                if (!med) return null;
                                return (
                                  <div
                                    key={`${day}-${slot}-${medId}`}
                                    draggable
                                    onDragStart={() => setDragInfo({ medId, fromDay: day, fromSlot: slot })}
                                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border cursor-grab active:cursor-grabbing ${MED_COLORS[med.colorIdx % MED_COLORS.length]}`}
                                  >
                                    <span>{med.name}</span>
                                    <button
                                      type="button"
                                      onClick={() => handleRemoveFromCell(day, slot, medId)}
                                      className="hover:opacity-70 cursor-pointer"
                                    >
                                      ×
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold cursor-pointer"
                >
                  {t.btnBack}
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold cursor-pointer"
                >
                  {t.btnContinueStep4}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: COMPLETE PRINTABLE BLISTER LABEL & SIGN-OFF */}
          {step === 4 && (
            <div className="space-y-5">
              {orgCompleted && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-emerald-900 text-sm font-semibold">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    {t.orgSavedTitle} ({orgId})
                  </div>
                  <button
                    onClick={() => setView('dashboard')}
                    className="px-4 py-1.5 rounded-lg bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                  >
                    {t.btnBackDash}
                  </button>
                </div>
              )}

              {/* PRINTABLE BLISTER LABEL */}
              <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 space-y-4">
                <div className="flex flex-wrap justify-between gap-3 border-b-2 border-slate-900 pb-3">
                  <div>
                    <div className="text-base font-bold text-slate-900">{PHARMACY_INFO.name}</div>
                    <div className="text-xs text-slate-600">{PHARMACY_INFO.address} • {PHARMACY_INFO.phone}</div>
                    <div className="text-[11px] text-slate-500">Director: {PHARMACY_INFO.director}</div>
                  </div>
                  <div className="text-right font-mono">
                    <div className="text-xs text-slate-500">ORGANISER ID</div>
                    <div className="text-base font-bold text-slate-900">{orgId}</div>
                    <div className="text-[11px] text-slate-600">Prep: {receipt.date}</div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <div>
                    <span className="text-[10px] uppercase font-semibold text-slate-400 block">Patient</span>
                    <strong>{patientForm.name || '—'}</strong> ({patientForm.codiceFiscale || '—'})
                    <div>Storage: <strong>{receipt.storage}</strong></div>
                  </div>
                  {patientForm.hasGuardian && (
                    <div>
                      <span className="text-[10px] uppercase font-semibold text-slate-400 block">Guardian / Representative</span>
                      <strong>{patientForm.guardianName}</strong> ({patientForm.guardianRole})
                      <div>{patientForm.guardianPhone}</div>
                    </div>
                  )}
                </div>

                {/* Included Medicines Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-300">
                        <th className="p-2 text-left">Medicine</th>
                        <th className="p-2 text-left">Dosage</th>
                        <th className="p-2 text-left">Batch / Lot</th>
                        <th className="p-2 text-left">Use-By Date</th>
                        <th className="p-2 text-left">Daily Slots</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200">
                      {meds
                        .filter((m) => m.deblister)
                        .map((m) => (
                          <tr key={m.id}>
                            <td className="p-2 font-semibold">{m.name}</td>
                            <td className="p-2">{m.dosage}</td>
                            <td className="p-2 font-mono">{m.lot}</td>
                            <td className="p-2 font-mono">{m.expiry}</td>
                            <td className="p-2">{(m.defaultSlots || []).join(', ') || 'See grid'}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>

                {/* Medicines NOT Deblistered (Detailed with Instructions on Label) */}
                {excludedMeds.length > 0 && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-300 text-xs space-y-2">
                    <div className="font-bold text-amber-950">{t.notDeblisteredHeader}</div>
                    {excludedMeds.map((em) => (
                      <div key={em.id} className="bg-white/80 rounded-lg p-2.5 border border-amber-200 space-y-1 text-amber-950">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span>
                            <strong>{em.name}</strong> — {em.dosage} ({em.form})
                          </span>
                          <span className="font-mono text-[11px] text-amber-800">
                            Lot: {em.lot || 'N/A'} • Exp: {em.expiry || 'N/A'}
                          </span>
                        </div>
                        <div className="text-[11px] text-amber-800">
                          <strong>Reason:</strong> {em.excludeReason}
                        </div>
                        <div className="text-[11px] text-slate-800">
                          <strong>How to take:</strong> {em.instructions || 'Take as prescribed on the original package.'}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Handover & Pharmacist Sign-Off */}
                <div className="pt-3 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-2">
                    <label className="block font-semibold text-slate-700">{t.lblPacketsHanded}</label>
                    <input
                      type="number"
                      min="1"
                      value={packetsHanded}
                      onChange={(e) => setPacketsHanded(Number(e.target.value) || 1)}
                      className="w-24 px-3 py-1.5 rounded-lg border border-slate-300"
                    />
                    <label className="flex items-start gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={handoverConfirmed}
                        onChange={(e) => setHandoverConfirmed(e.target.checked)}
                        className="mt-0.5 accent-[#0D9488]"
                      />
                      <span className="text-slate-600">{t.handoverConfirm}</span>
                    </label>
                  </div>
                  <div className="space-y-2">
                    <label className="block font-semibold text-slate-700">Responsible Pharmacist Digital Signature</label>
                    <input
                      value={pharmacistSig}
                      onChange={(e) => setPharmacistSig(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 font-serif italic"
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-between gap-3">
                <button
                  onClick={() => setStep(3)}
                  className="px-4 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold cursor-pointer"
                >
                  {t.btnBack}
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-xs font-semibold cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    {t.btnPrint}
                  </button>
                  <button
                    onClick={handleCompleteOrganiser}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Check className="w-4 h-4" />
                    {t.btnComplete}
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      )}

      {/* ===================================================================== */}
      {/* SINGLE-KPI BREAKDOWN DRAWER                                           */}
      {/* ===================================================================== */}
      {kpiDrawer && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 flex justify-end">
          <div className="bg-white w-full max-w-sm h-full p-6 shadow-2xl flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-sm font-bold text-slate-900">
                  {kpiDrawer === 'retention' && t.kpiRetention}
                  {kpiDrawer === 'org' && t.kpiOrg}
                  {kpiDrawer === 'quality' && t.kpiQuality}
                  {kpiDrawer === 'econ' && t.kpiEcon}
                </h3>
                <button onClick={() => setKpiDrawer(null)} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-3 text-xs text-slate-700">
                {kpiDrawer === 'retention' && (
                  <>
                    <div className="p-3 bg-slate-50 rounded-xl flex justify-between"><span>Active Patients</span><strong>{metrics.activePatients}</strong></div>
                    <div className="p-3 bg-slate-50 rounded-xl flex justify-between"><span>Repeat Customer Rate</span><strong>{metrics.retentionRate}</strong></div>
                  </>
                )}
                {kpiDrawer === 'org' && (
                  <>
                    <div className="p-3 bg-slate-50 rounded-xl flex justify-between"><span>Organisers Prepared</span><strong>{metrics.orgPrepared}</strong></div>
                    <div className="p-3 bg-slate-50 rounded-xl flex justify-between"><span>Avg Preparation Time</span><strong>{metrics.avgPrepTime}</strong></div>
                  </>
                )}
                {kpiDrawer === 'quality' && (
                  <>
                    <div className="p-3 bg-slate-50 rounded-xl flex justify-between"><span>Error-Free Rate</span><strong>{metrics.errorFree}</strong></div>
                    <div className="p-3 bg-slate-50 rounded-xl flex justify-between"><span>Near Misses Caught</span><strong>{metrics.nearMisses}</strong></div>
                  </>
                )}
                {kpiDrawer === 'econ' && (
                  <>
                    <div className="p-3 bg-slate-50 rounded-xl flex justify-between"><span>Service Revenue</span><strong>{metrics.revenue}</strong></div>
                    <div className="p-3 bg-slate-50 rounded-xl flex justify-between"><span>Estimated Gross Margin</span><strong>{metrics.margin}</strong></div>
                  </>
                )}
              </div>
            </div>
            <button onClick={() => setKpiDrawer(null)} className="w-full py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold cursor-pointer">
              Close
            </button>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* PHARMACY PROFILE DRAWER                                               */}
      {/* ===================================================================== */}
      {pharmacyOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/35 flex justify-end">
          <div className="bg-white w-full max-w-sm h-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900">{t.btnPharmacy}</h3>
              <button onClick={() => setPharmacyOpen(false)} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 text-xs text-slate-700">
              <div className="p-3 bg-slate-50 rounded-xl">
                <div className="text-[10px] text-slate-400 uppercase font-semibold">Pharmacy</div>
                <div className="font-bold text-slate-900">{PHARMACY_INFO.name}</div>
                <div>{PHARMACY_INFO.address}</div>
                <div>{PHARMACY_INFO.phone}</div>
              </div>
              <div className="p-3 bg-teal-50/60 border border-teal-200 rounded-xl">
                <div className="text-[10px] text-teal-700 uppercase font-semibold">Responsible Personnel</div>
                <div className="font-bold text-slate-900">{PHARMACY_INFO.director}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* FORMAL LETTER OF ASSIGNMENT (LETTERA D'INCARICO) MODAL                */}
      {/* ===================================================================== */}
      {letterModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-5 shadow-2xl border border-slate-200 my-8 text-xs">
            <div className="flex items-start justify-between border-b-2 border-slate-900 pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">LETTERA D’INCARICO / LETTER OF ASSIGNMENT</h3>
                <p className="text-[11px] text-slate-500">Prepared in compliance with Decreto 20261014_239</p>
              </div>
              <button onClick={() => setLetterModalOpen(false)} className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-2 border-b border-slate-200">
                <div>
                  <span className="text-[10px] uppercase font-semibold text-slate-400 block">Pharmacy</span>
                  <strong>{PHARMACY_INFO.name}</strong>
                  <div>{PHARMACY_INFO.address}</div>
                  <div>Dir: {PHARMACY_INFO.director}</div>
                </div>
                <div>
                  <span className="text-[10px] uppercase font-semibold text-slate-400 block">
                    {patientForm.hasGuardian ? 'Authorised Representative / Guardian' : 'Patient'}
                  </span>
                  <strong>{patientForm.hasGuardian ? patientForm.guardianName : patientForm.name || '—'}</strong>
                  <div className="font-mono">
                    {patientForm.hasGuardian ? patientForm.guardianCF : patientForm.codiceFiscale || '—'}
                  </div>
                  {patientForm.hasGuardian && (
                    <div className="text-[11px] text-indigo-700">
                      On behalf of patient: <strong>{patientForm.name}</strong> ({patientForm.codiceFiscale})
                    </div>
                  )}
                </div>
              </div>

              <p>
                I hereby authorise <strong>{PHARMACY_INFO.name}</strong> to receive my dispensed medications, assume custody
                and proper storage responsibility under <strong>Decreto 20261014_239</strong>, and prepare the personalised
                Multi-Dose System (MDS) organiser according to the verified prescription dated <strong>{receipt.date}</strong>.
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setLetterMethod('sign')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    letterMethod === 'sign' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600'
                  }`}
                >
                  {t.optDigitalSign}
                </button>
                <button
                  type="button"
                  onClick={() => setLetterMethod('upload')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer ${
                    letterMethod === 'upload' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600'
                  }`}
                >
                  {t.optUploadLetter}
                </button>
              </div>

              {letterMethod === 'sign' ? (
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span>{t.lblSignCanvasHint}</span>
                    <button
                      type="button"
                      onClick={clearSignatureCanvas}
                      className="inline-flex items-center gap-1 text-rose-600 hover:underline font-semibold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      {t.btnClearSig}
                    </button>
                  </div>
                  <canvas
                    ref={canvasRef}
                    width={580}
                    height={160}
                    onMouseDown={startDrawingSig}
                    onMouseMove={drawSig}
                    onMouseUp={stopDrawingSig}
                    onMouseLeave={stopDrawingSig}
                    onTouchStart={startDrawingSig}
                    onTouchMove={drawSig}
                    onTouchEnd={stopDrawingSig}
                    className="w-full h-40 bg-white border-2 border-dashed border-slate-300 rounded-xl cursor-crosshair touch-none"
                  />
                  <div className="flex justify-end">
                    <button
                      type="button"
                      disabled={!hasDrawnSig}
                      onClick={() => {
                        setLetterSigned(true);
                        setLetterModalOpen(false);
                      }}
                      className="px-5 py-2.5 rounded-lg bg-[#0D9488] disabled:bg-slate-200 text-white text-xs font-semibold cursor-pointer"
                    >
                      {t.btnConfirmSig}
                    </button>
                  </div>
                </div>
              ) : (
                <label className="flex items-center justify-center gap-2 px-4 py-4 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-xs font-semibold cursor-pointer">
                  <Upload className="w-4 h-4 text-[#0D9488]" />
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f) {
                        setLetterFile(f.name);
                        setLetterSigned(true);
                        setLetterModalOpen(false);
                      }
                    }}
                  />
                  {letterFile || t.optUploadLetter}
                </label>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}