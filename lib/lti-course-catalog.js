// PulmoLearn LTI course catalog
// Mechanical Ventilation updated from finalized Unit 1–3 HTML packages.
// Respiratory Pharmacology updated to the 12-lesson 2027 RTE edition.
// Alternative Sites added: 12 lessons across three units and 24 competency guide links.
// 206 assignable lessons across 14 course groups.

export const ltiCourses = [
  {
    "key": "foundations",
    "label": "Foundations of Respiratory Care",
    "description": "Orientation, safety, infection control, clinical environment, and foundational RT practice.",
    "lessons": [
      {
        "id": "foundations_1_1",
        "title": "Professional Communication & Conflict Resolution",
        "category": "Foundations of Respiratory Care",
        "description": "Professional email communication, respectful patient-centered language, conflict resolution, and teamwork skills for respiratory therapy students.",
        "url": "https://www.pulmolearn.com/foundations/Foundations_1_1_Professional_Communication_Conflict_Resolution.html",
        "time": "35–45 min",
        "level": "Beginner",
        "number": "1.1",
        "displayTitle": "1.1 Professional Communication & Conflict Resolution"
      },
      {
        "id": "foundations_1_2",
        "title": "Medical Math, Units & Dosage Calculations",
        "category": "Foundations of Respiratory Care",
        "description": "Metric conversions, dimensional analysis, dosage calculations, temperature conversions, and ideal body weight calculations.",
        "url": "https://www.pulmolearn.com/foundations/Foundations_1_2_Medical_Math_Units_Dosage_Calculations.html",
        "time": "35–45 min",
        "level": "Beginner",
        "number": "1.2",
        "displayTitle": "1.2 Medical Math, Units & Dosage Calculations"
      },
      {
        "id": "foundations_1_3",
        "title": "Follow the Oxygen: Oxygenation, Gas Exchange & Oxygen Transport",
        "category": "Foundations of Respiratory Care",
        "description": "Trace oxygen from inspired gas to tissue extraction while calculating and interpreting PiO₂, PAO₂, A-a gradient, P/F ratio, CaO₂, DO₂, venous oxygen, and oxygen-extraction relationships.",
        "url": "https://www.pulmolearn.com/foundations/Foundations_1_3_Oxygenation_Gas_Exchange_Calculations.html",
        "time": "35–45 min",
        "level": "Beginner",
        "number": "1.3",
        "displayTitle": "1.3 Follow the Oxygen: Oxygenation, Gas Exchange & Oxygen Transport"
      },
      {
        "id": "foundations_1_4",
        "title": "Pulmonary Function Testing Basics",
        "category": "Foundations of Respiratory Care",
        "description": "Evaluate PFT quality and repeatability, interpret spirometry and flow-volume loops, distinguish obstructive and restrictive patterns, confirm restriction with TLC, and interpret DLCO and bronchodilator response.",
        "url": "https://www.pulmolearn.com/foundations/Foundations_1_4_Introduction_to_Pulmonary_Function_Testing.html",
        "time": "35–45 min",
        "level": "Beginner",
        "number": "1.4",
        "displayTitle": "1.4 Pulmonary Function Testing Basics"
      },
      {
        "id": "foundations_2_1",
        "title": "Oximetry & Capnography",
        "category": "Foundations of Respiratory Care",
        "description": "Pulse oximetry, co-oximetry, capnography, ETCO₂ patterns, airway placement, and monitoring trends.",
        "url": "https://www.pulmolearn.com/foundations/Foundations_2_1_Oximetry_Capnography.html",
        "time": "35–45 min",
        "level": "Beginner",
        "number": "2.1",
        "displayTitle": "2.1 Oximetry & Capnography"
      },
      {
        "id": "foundations_2_2",
        "title": "Interpreting Clinical & Laboratory Data",
        "category": "Foundations of Respiratory Care",
        "description": "Lab values related to anemia, infection, fluid status, cardiac causes of dyspnea, bleeding risk, and respiratory assessment.",
        "url": "https://www.pulmolearn.com/foundations/Foundations_2_2_Interpreting_Clinical_Laboratory_Data.html",
        "time": "35–45 min",
        "level": "Beginner / Intermediate",
        "number": "2.2",
        "displayTitle": "2.2 Interpreting Clinical & Laboratory Data"
      },
      {
        "id": "foundations_2_3",
        "title": "ABG Interpretation",
        "category": "Foundations of Respiratory Care",
        "description": "A structured ABG interpretation pathway for acid-base balance, ventilation, oxygenation, compensation, and severity.",
        "url": "https://www.pulmolearn.com/foundations/Foundations_2_3_ABG_Interpretation.html",
        "time": "35–45 min",
        "level": "Beginner / Intermediate",
        "number": "2.3",
        "displayTitle": "2.3 ABG Interpretation"
      },
      {
        "id": "foundations_2_4",
        "title": "Integrated Clinical Decision Making",
        "category": "Foundations of Respiratory Care",
        "description": "Integrate monitoring trends, laboratory data, ABGs, imaging, medications, and focused assessment to identify the immediate problem, choose the best first action, define reassessment targets, and determine when escalation is required.",
        "url": "https://www.pulmolearn.com/foundations/Foundations_2_4_Integrated_Respiratory_Decision_Making.html",
        "time": "35–45 min",
        "level": "Intermediate",
        "number": "2.4",
        "displayTitle": "2.4 Integrated Clinical Decision Making"
      },
      {
        "id": "foundations_3_1",
        "title": "Flexible Bronchoscopy: Procedure, Sedation & Airway Assessment",
        "category": "Foundations of Respiratory Care",
        "description": "Bronchoscopy preparation, conscious sedation monitoring, diagnostic sampling, therapeutic interventions, and airway assessment.",
        "url": "https://www.pulmolearn.com/foundations/Foundations_3_1_Flexible_Bronchoscopy.html",
        "time": "35–45 min",
        "level": "Intermediate",
        "number": "3.1",
        "displayTitle": "3.1 Flexible Bronchoscopy: Procedure, Sedation & Airway Assessment"
      },
      {
        "id": "foundations_3_2",
        "title": "ECG Interpretation & Cardiac Rhythm Analysis",
        "category": "Foundations of Respiratory Care",
        "description": "Normal and life-threatening rhythms, heart rate calculation, rhythm interpretation, and escalation priorities.",
        "url": "https://www.pulmolearn.com/foundations/Foundations_3_2_ECG_Interpretation_Cardiac_Rhythm_Analysis.html",
        "time": "35–45 min",
        "level": "Intermediate",
        "number": "3.2",
        "displayTitle": "3.2 ECG Interpretation & Cardiac Rhythm Analysis"
      },
      {
        "id": "foundations_3_3",
        "title": "Anion Gap, Bicarbonate Gap & Mixed Acid-Base Disorders",
        "category": "Foundations of Respiratory Care",
        "description": "Anion gap, bicarbonate gap, metabolic acidosis causes, and identification of hidden mixed acid-base disorders.",
        "url": "https://www.pulmolearn.com/foundations/Foundations_3_3_Anion_Gap_Mixed_Acid_Base_Disorders.html",
        "time": "35–45 min",
        "level": "Advanced",
        "number": "3.3",
        "displayTitle": "3.3 Anion Gap, Bicarbonate Gap & Mixed Acid-Base Disorders"
      },
      {
        "id": "foundations_3_4",
        "title": "Nutrition, Ethics & Electronic Medical Records",
        "category": "Foundations of Respiratory Care",
        "description": "Nutritional support, professional ethics, documentation, EMR use, and patient advocacy.",
        "url": "https://www.pulmolearn.com/foundations/Foundations_3_4_Nutrition_Ethics_Electronic_Medical_Records.html",
        "time": "35–45 min",
        "level": "Intermediate",
        "number": "3.4",
        "displayTitle": "3.4 Nutrition, Ethics & Electronic Medical Records"
      }
    ]
  },
  {
    "key": "foundations-activities",
    "label": "Foundations of Respiratory Care — Practice Activities",
    "description": "Interactive AHRC 152 practice activities for respiratory math, oxygen transport, PFT interpretation, monitoring, clinical clues, ABGs, chest radiography, bronchoscopy, ECG interpretation, acid-base reasoning, nutrition, ethics, and EHR safety.",
    "lessons": [
      {
        "id": "foundations_activity_1_2",
        "title": "Respiratory Math Safety Practice",
        "category": "Foundations of Respiratory Care · Practice Activity",
        "description": "Guided respiratory math practice covering metric and weight conversions, respiratory calculations, temperature conversions, medication math, dimensional reasoning, and answer-plausibility safety checks.",
        "url": "https://www.pulmolearn.com/foundations/activities/1-2-respiratory-math-safety-practice.html",
        "time": "20–30 min",
        "level": "Practice",
        "number": "1.2",
        "displayTitle": "1.2 Respiratory Math Safety Practice"
      },
      {
        "id": "foundations_activity_1_3",
        "title": "Follow the Oxygen",
        "category": "Foundations of Respiratory Care · Practice Activity",
        "description": "Follow oxygen from inspired gas through alveolar oxygenation, arterial content, tissue delivery, venous return, and extraction while calculating values and interpreting what abnormalities indicate along the pathway.",
        "url": "https://www.pulmolearn.com/foundations/activities/1-3-follow-the-oxygen.html",
        "time": "25–35 min",
        "level": "Practice",
        "number": "1.3",
        "displayTitle": "1.3 Follow the Oxygen"
      },
      {
        "id": "foundations_activity_1_4",
        "title": "PFT Interpretation Practice",
        "category": "Foundations of Respiratory Care · Practice Activity",
        "description": "Practice quality-first pulmonary function interpretation using FEV₁/FVC, FVC, TLC, RV, flow-volume loops, DLCO, and clinical context.",
        "url": "https://www.pulmolearn.com/foundations/activities/1-4-PFT-interpretation-practice.html",
        "time": "25–35 min",
        "level": "Practice",
        "number": "1.4",
        "displayTitle": "1.4 PFT Interpretation Practice"
      },
      {
        "id": "foundations_activity_2_1",
        "title": "Monitor Detective: Oximetry & Capnography",
        "category": "Foundations of Respiratory Care · Practice Activity",
        "description": "Practice oxygenation versus ventilation, SpO₂ validation, co-oximetry limitations, ETCO₂ interpretation, waveform recognition, and airway or monitoring problems.",
        "url": "https://www.pulmolearn.com/foundations/activities/2-1-monitor-detective-oximetry-capnography.html",
        "time": "25–35 min",
        "level": "Practice",
        "number": "2.1",
        "displayTitle": "2.1 Monitor Detective: Oximetry & Capnography"
      },
      {
        "id": "foundations_activity_2_2",
        "title": "Gathering Clinical Clues",
        "category": "Foundations of Respiratory Care · Practice Activity",
        "description": "Integrate assessment findings, breath sounds, CBC and chemistry values, microbiology, imaging, and trends while avoiding one-clue reasoning.",
        "url": "https://www.pulmolearn.com/foundations/activities/2-2-gathering-clinical-clues.html",
        "time": "25–35 min",
        "level": "Practice",
        "number": "2.2",
        "displayTitle": "2.2 Gathering Clinical Clues"
      },
      {
        "id": "foundations_activity_2_3",
        "title": "ABG Interpretation Practice",
        "category": "Foundations of Respiratory Care · Practice Activity",
        "description": "Practice a structured ABG pathway for acid-base status, ventilation, compensation, chronicity, oxygenation, validity checks, and clinical decisions.",
        "url": "https://www.pulmolearn.com/foundations/activities/2-3-ABG-interpretation-practice.html",
        "time": "30–40 min",
        "level": "Practice",
        "number": "2.3",
        "displayTitle": "2.3 ABG Interpretation Practice"
      },
      {
        "id": "foundations_activity_2_4",
        "title": "Chest X-Ray Interpretation Practice",
        "category": "Foundations of Respiratory Care · Practice Activity",
        "description": "Use a quality-first chest radiograph routine to evaluate airway, bones, cardiac silhouette, diaphragm, pleura, lung fields, and devices, then correlate imaging with the patient.",
        "url": "https://www.pulmolearn.com/foundations/activities/2-4-chest-xray-interpretation-practice.html",
        "time": "30–40 min",
        "level": "Practice",
        "number": "2.4",
        "displayTitle": "2.4 Chest X-Ray Interpretation Practice"
      },
      {
        "id": "foundations_activity_3_1",
        "title": "Bronchoscopy: Prepare, Monitor & Respond",
        "category": "Foundations of Respiratory Care · Practice Activity",
        "description": "Practice bronchoscopy indications, airway-risk preparation, sedation monitoring, sampling, therapeutic techniques, complication recognition, specimen safety, and recovery.",
        "url": "https://www.pulmolearn.com/foundations/activities/3-1-bronchoscopy-procedure-practice.html",
        "time": "30–40 min",
        "level": "Practice",
        "number": "3.1",
        "displayTitle": "3.1 Bronchoscopy: Prepare, Monitor & Respond"
      },
      {
        "id": "foundations_activity_3_2",
        "title": "ECG Interpretation: Read the Rhythm, Treat the Patient",
        "category": "Foundations of Respiratory Care · Practice Activity",
        "description": "Practice ECG intervals, rhythm analysis, rate calculations, sinus and atrial rhythms, ventricular and arrest rhythms, reversible causes, and patient-centered response.",
        "url": "https://www.pulmolearn.com/foundations/activities/3-2-ECG-interpretation-practice.html",
        "time": "30–40 min",
        "level": "Practice",
        "number": "3.2",
        "displayTitle": "3.2 ECG Interpretation: Read the Rhythm, Treat the Patient"
      },
      {
        "id": "foundations_activity_3_3",
        "title": "Acid-Base Detective Lab",
        "category": "Foundations of Respiratory Care · Practice Activity",
        "description": "Practice anion gap, bicarbonate gap, AGMA/NAGMA mechanisms, lactate and base excess, Winter’s formula, mixed disorders, and clinical reassessment.",
        "url": "https://www.pulmolearn.com/foundations/activities/3-3-acid-base-detective-lab.html",
        "time": "35–45 min",
        "level": "Practice",
        "number": "3.3",
        "displayTitle": "3.3 Acid-Base Detective Lab"
      },
      {
        "id": "foundations_activity_3_4",
        "title": "Care Beyond the Breathing Treatment",
        "category": "Foundations of Respiratory Care · Practice Activity",
        "description": "Apply cardiopulmonary nutrition, ethical decision-making, informed refusal, privacy, patient verification, EHR safety, objective documentation, scope, and interdisciplinary care.",
        "url": "https://www.pulmolearn.com/foundations/activities/3-4-nutrition-ethics-electronic-medical-records.html",
        "time": "30–40 min",
        "level": "Practice",
        "number": "3.4",
        "displayTitle": "3.4 Care Beyond the Breathing Treatment"
      }
    ]
  },
  {
    "key": "physiology",
    "label": "Respiratory Physiology",
    "description": "Ventilation, diffusion, oxygen transport, pulmonary blood flow, mechanics, and gas exchange.",
    "lessons": [
      {
        "id": "rp-1-1",
        "title": "Airway Defense & Conditioning",
        "category": "Respiratory Physiology",
        "description": "How the respiratory system protects, cleans, warms, and humidifies inspired air before it reaches the alveoli.",
        "url": "https://www.pulmolearn.com/physiology/RP_1_1_Airway_Defense_Conditioning.html",
        "time": "30–45 min",
        "level": "Beginner",
        "number": "1.1",
        "displayTitle": "1.1 Airway Defense & Conditioning"
      },
      {
        "id": "rp-1-2",
        "title": "Basic Respiratory Anatomy",
        "category": "Respiratory Physiology",
        "description": "Respiratory anatomy needed before learning mechanics, gas exchange, lung volumes, and disease patterns.",
        "url": "https://www.pulmolearn.com/physiology/RP_1_2_Basic_Respiratory_Anatomy.html",
        "time": "30–45 min",
        "level": "Beginner",
        "number": "1.2",
        "displayTitle": "1.2 Basic Respiratory Anatomy"
      },
      {
        "id": "rp-1-3",
        "title": "Mechanics of Ventilation",
        "category": "Respiratory Physiology",
        "description": "Pressure gradients, respiratory muscles, chest volume, neural signals, and how air moves in and out of the lungs.",
        "url": "https://www.pulmolearn.com/physiology/RP_1_3_Mechanics_of_Ventilation.html",
        "time": "35–45 min",
        "level": "Beginner",
        "number": "1.3",
        "displayTitle": "1.3 Mechanics of Ventilation"
      },
      {
        "id": "rp-1-4",
        "title": "Lung Volumes and Capacities",
        "category": "Respiratory Physiology",
        "description": "Basic lung volumes and capacities, spirogram interpretation, volume relationships, and clinical meaning.",
        "url": "https://www.pulmolearn.com/physiology/RP_1_4_Lung_Volumes_and_Capacities.html",
        "time": "35–45 min",
        "level": "Beginner",
        "number": "1.4",
        "displayTitle": "1.4 Lung Volumes and Capacities"
      },
      {
        "id": "rp-2-1",
        "title": "Acid-Base Physiology & Kidney Compensation",
        "category": "Respiratory Physiology",
        "description": "CO₂-bicarbonate balance, respiratory acid-base control, renal compensation, and acid-base physiology.",
        "url": "https://www.pulmolearn.com/physiology/RP_2_1_Acid_Base_Physiology_Kidney_Compensation.html",
        "time": "60–75 min",
        "level": "Intermediate",
        "number": "2.1",
        "displayTitle": "2.1 Acid-Base Physiology & Kidney Compensation"
      },
      {
        "id": "rp-2-2",
        "title": "Neural Control of Ventilation, Respiratory Drives & V/Q Ratio",
        "category": "Respiratory Physiology",
        "description": "Central and peripheral chemoreceptors, CO₂ and O₂ drives, ventilatory control, and V/Q relationships.",
        "url": "https://www.pulmolearn.com/physiology/RP_2_2_Neural_Control_Ventilation_VQ_Ratio.html",
        "time": "65–80 min",
        "level": "Intermediate",
        "number": "2.2",
        "displayTitle": "2.2 Neural Control of Ventilation, Respiratory Drives & V/Q Ratio"
      },
      {
        "id": "rp-2-3",
        "title": "Physiologic Oxygenation, Oxygen Transport & Hypoxemia Mechanisms",
        "category": "Respiratory Physiology",
        "description": "Trace oxygen from inspired gas to tissues while distinguishing pressure, saturation, content, and delivery; interpret hemoglobin affinity; calculate PAO₂, A-a gradient, CaO₂, and DO₂; and identify mechanisms of impaired oxygenation.",
        "url": "https://www.pulmolearn.com/physiology/RP_2_3_Assessment_Treatment_Hypoxia_VQ_Calculations.html",
        "time": "65–80 min",
        "level": "Intermediate",
        "number": "2.3",
        "displayTitle": "2.3 Physiologic Oxygenation, Oxygen Transport & Hypoxemia Mechanisms"
      },
      {
        "id": "rp-2-4",
        "title": "Sleep-Disordered Breathing, Sleep Studies & Clinical Interpretation",
        "category": "Respiratory Physiology",
        "description": "Sleep apnea patterns, sleep event types, waveform interpretation, AHI classification, and clinical sleep study concepts.",
        "url": "https://www.pulmolearn.com/physiology/RP_2_4_Sleep_Disordered_Breathing_Sleep_Studies.html",
        "time": "60–75 min",
        "level": "Intermediate",
        "number": "2.4",
        "displayTitle": "2.4 Sleep-Disordered Breathing, Sleep Studies & Clinical Interpretation"
      },
      {
        "id": "rp-3-1",
        "title": "Cardiovascular System & Cardiac Electrophysiology",
        "category": "Respiratory Physiology",
        "description": "Cardiac pump function, electrophysiology, ECG foundations, and cardiopulmonary monitoring concepts.",
        "url": "https://www.pulmolearn.com/physiology/RP_3_1_Cardiovascular_System_Cardiac_Electrophysiology.html",
        "time": "70–85 min",
        "level": "Intermediate",
        "number": "3.1",
        "displayTitle": "3.1 Cardiovascular System & Cardiac Electrophysiology"
      },
      {
        "id": "rp-3-2",
        "title": "Cardiac Pathology & Hemodynamics",
        "category": "Respiratory Physiology",
        "description": "Ischemia, infarction, valve disease, hemodynamics, Swan-Ganz catheter concepts, and cardiopulmonary consequences.",
        "url": "https://www.pulmolearn.com/physiology/RP_3_2_Cardiac_Pathology_Hemodynamics.html",
        "time": "70–80 min",
        "level": "Intermediate",
        "number": "3.2",
        "displayTitle": "3.2 Cardiac Pathology & Hemodynamics"
      },
      {
        "id": "rp-3-3",
        "title": "Fluid Movement, Volume Regulation & Pulmonary Edema",
        "category": "Respiratory Physiology",
        "description": "Explain fluid movement and volume regulation, distinguish pressure, protein, barrier, and drainage causes of edema, and connect pulmonary fluid accumulation to compliance, diffusion, V/Q matching, venous return, and circulation.",
        "url": "https://www.pulmolearn.com/physiology/RP_3_3_Fluid_Volume_Overload.html",
        "time": "45–55 min",
        "level": "Foundational",
        "number": "3.3",
        "displayTitle": "3.3 Fluid Movement, Volume Regulation & Pulmonary Edema"
      },
      {
        "id": "rp-3-4",
        "title": "Neonatal Transition, Fetal Circulation & APGAR Physiology",
        "category": "Respiratory Physiology",
        "description": "Trace the transition from placental to pulmonary gas exchange, fetal-to-neonatal circulation and resistance changes, and use APGAR findings alongside ventilation, heart rate, perfusion, tone, and clinical response.",
        "url": "https://www.pulmolearn.com/physiology/RP_3_4_Newborn_Assessment_APGAR_Scoring.html",
        "time": "55–65 min",
        "level": "Foundational",
        "number": "3.4",
        "displayTitle": "3.4 Neonatal Transition, Fetal Circulation & APGAR Physiology"
      }
    ]
  },
  {
    "key": "physiology-activities",
    "label": "Respiratory Physiology — Practice Activities",
    "description": "Interactive AHRC 155 practice activities aligned to the Respiratory Physiology weekly competencies, quizzes, and unit competency exams.",
    "lessons": [
      {
        "id": "rp_activity_1_1",
        "title": "Airway Defense & Conditioning Practice",
        "category": "Respiratory Physiology · Practice Activity",
        "description": "Practice airway defense, conditioning, warming, humidification, and protective-function concepts through an interactive Respiratory Physiology activity.",
        "url": "https://www.pulmolearn.com/physiology/activities/1-1-airway-defense-conditioning.html",
        "time": "20–30 min",
        "level": "Practice",
        "number": "1.1",
        "displayTitle": "1.1 Airway Defense & Conditioning Practice"
      },
      {
        "id": "rp_activity_1_2",
        "title": "Basic Respiratory Anatomy Practice",
        "category": "Respiratory Physiology · Practice Activity",
        "description": "Practice conducting-versus-respiratory-zone anatomy, gas pathways, ideal body weight and dead-space relationships, alveolar gas exchange, and diffusion concepts.",
        "url": "https://www.pulmolearn.com/physiology/activities/1-2-basic-respiratory-anatomy.html",
        "time": "25–35 min",
        "level": "Practice",
        "number": "1.2",
        "displayTitle": "1.2 Basic Respiratory Anatomy Practice"
      },
      {
        "id": "rp_activity_1_3",
        "title": "Mechanics of Ventilation Practice",
        "category": "Respiratory Physiology · Practice Activity",
        "description": "Practice pressure-volume relationships, Boyle’s law, compliance, resistance, surfactant, work of breathing, and time constants.",
        "url": "https://www.pulmolearn.com/physiology/activities/1-3-mechanics-of-ventilation-practice.html",
        "time": "25–35 min",
        "level": "Practice",
        "number": "1.3",
        "displayTitle": "1.3 Mechanics of Ventilation Practice"
      },
      {
        "id": "rp_activity_1_4",
        "title": "Effective Ventilation & Pulmonary Function Practice",
        "category": "Respiratory Physiology · Practice Activity",
        "description": "Practice minute ventilation, alveolar ventilation, dead-space ventilation, lung volumes, spirometry, pulmonary-function interpretation, and related calculations.",
        "url": "https://www.pulmolearn.com/physiology/activities/1-4-pulmonary-function-practice.html",
        "time": "25–35 min",
        "level": "Practice",
        "number": "1.4",
        "displayTitle": "1.4 Effective Ventilation & Pulmonary Function Practice"
      },
      {
        "id": "rp_activity_2_1",
        "title": "Acid-Base Physiology Practice",
        "category": "Respiratory Physiology · Practice Activity",
        "description": "Practice CO₂ transport, bicarbonate buffering, respiratory and renal acid-base control, compensation, Winter’s formula, and integrated ABG reasoning.",
        "url": "https://www.pulmolearn.com/physiology/activities/2-1-acid-base-physiology-practice.html",
        "time": "30–40 min",
        "level": "Practice",
        "number": "2.1",
        "displayTitle": "2.1 Acid-Base Physiology Practice"
      },
      {
        "id": "rp_activity_2_2",
        "title": "Neural Control & V/Q Physiology Practice",
        "category": "Respiratory Physiology · Practice Activity",
        "description": "Practice central and peripheral ventilatory control, chemoreceptor responses, hypoxic pulmonary vasoconstriction, and ventilation-perfusion relationships.",
        "url": "https://www.pulmolearn.com/physiology/activities/2-2-neural-control-vq-physiology-practice.html",
        "time": "30–40 min",
        "level": "Practice",
        "number": "2.2",
        "displayTitle": "2.2 Neural Control & V/Q Physiology Practice"
      },
      {
        "id": "rp_activity_2_3",
        "title": "Physiologic Oxygenation Practice",
        "category": "Respiratory Physiology · Practice Activity",
        "description": "Practice oxyhemoglobin affinity, P50 and CADET, alveolar oxygen, A–a gradient, CaO₂, DO₂, P/F ratio, and mechanisms of hypoxemia.",
        "url": "https://www.pulmolearn.com/physiology/activities/2-3-physiologic-oxygenation-practice.html",
        "time": "35–45 min",
        "level": "Practice",
        "number": "2.3",
        "displayTitle": "2.3 Physiologic Oxygenation Practice"
      },
      {
        "id": "rp_activity_2_4",
        "title": "Sleep-Disordered Breathing Practice",
        "category": "Respiratory Physiology · Practice Activity",
        "description": "Practice sleep physiology, obstructive and central event recognition, AHI interpretation, physiologic burden, PAP effects, and integrated sleep-study reasoning.",
        "url": "https://www.pulmolearn.com/physiology/activities/2-4-sleep-disordered-breathing-practice.html",
        "time": "30–40 min",
        "level": "Practice",
        "number": "2.4",
        "displayTitle": "2.4 Sleep-Disordered Breathing Practice"
      },
      {
        "id": "rp_activity_3_1",
        "title": "Cardiovascular System & Cardiac Electrophysiology Practice",
        "category": "Respiratory Physiology · Practice Activity",
        "description": "Practice cardiac blood flow, conduction pathways, ECG electrical events, cardiac-cycle mechanics, filling, coronary perfusion, and electrical-mechanical relationships.",
        "url": "https://www.pulmolearn.com/physiology/activities/3-1-cardiovascular-electrophysiology-practice.html",
        "time": "30–40 min",
        "level": "Practice",
        "number": "3.1",
        "displayTitle": "3.1 Cardiovascular System & Cardiac Electrophysiology Practice"
      },
      {
        "id": "rp_activity_3_2",
        "title": "Cardiac Pathology & Hemodynamics Practice",
        "category": "Respiratory Physiology · Practice Activity",
        "description": "Practice cardiac output and index, preload, afterload, contractility, Frank-Starling relationships, CVP, PAP, PAOP, SVR, PVR, pathology, and oxygen-delivery integration.",
        "url": "https://www.pulmolearn.com/physiology/activities/3-2-cardiac-pathology-hemodynamics-practice.html",
        "time": "35–45 min",
        "level": "Practice",
        "number": "3.2",
        "displayTitle": "3.2 Cardiac Pathology & Hemodynamics Practice"
      },
      {
        "id": "rp_activity_3_3",
        "title": "Fluid Volume Overload Practice",
        "category": "Respiratory Physiology · Practice Activity",
        "description": "Practice Starling forces, hydrostatic and oncotic edema, permeability and lymphatic failure, RAAS/ADH regulation, pulmonary edema, fluid trends, and positive-pressure effects.",
        "url": "https://www.pulmolearn.com/physiology/activities/3-3-fluid-volume-overload-practice.html",
        "time": "30–40 min",
        "level": "Practice",
        "number": "3.3",
        "displayTitle": "3.3 Fluid Volume Overload Practice"
      },
      {
        "id": "rp_activity_3_4",
        "title": "Newborn Transition & APGAR Practice",
        "category": "Respiratory Physiology · Practice Activity",
        "description": "Practice fetal circulation, fetal shunts, first-breath physiology, PVR/SVR transition, persistent right-to-left shunting, surfactant/FRC, and APGAR interpretation.",
        "url": "https://www.pulmolearn.com/physiology/activities/3-4-newborn-transition-apgar-practice.html",
        "time": "30–40 min",
        "level": "Practice",
        "number": "3.4",
        "displayTitle": "3.4 Newborn Transition & APGAR Practice"
      }
    ]
  },
  {
    "key": "assessment",
    "label": "Pulmonary Assessment",
    "description": "Patient assessment, breath sounds, vitals, chart review, diagnostics, and clinical interpretation.",
    "lessons": [
      {
        "id": "pa-1-1",
        "title": "Introduction to Respiratory Patient Assessment & Interviewing",
        "category": "Pulmonary Assessment",
        "description": "Build a prioritized respiratory assessment using first-look observation, focused interviewing, chart review, oxygen-support verification, data validation, trends, communication, escalation, and reassessment.",
        "url": "https://www.pulmolearn.com/assessment/PA_1_1_Introduction_to_Respiratory_Patient_Assessment_&_Interviewing.html",
        "time": "35–45 min",
        "level": "Beginner",
        "number": "1.1",
        "displayTitle": "1.1 Introduction to Respiratory Patient Assessment & Interviewing"
      },
      {
        "id": "pa-1-2",
        "title": "Physical Assessment & Disease Differentiation",
        "category": "Pulmonary Assessment",
        "description": "Perform a systematic respiratory physical assessment using inspection, palpation, percussion, and auscultation while integrating finding clusters to differentiate common respiratory patterns and recognize urgent changes.",
        "url": "https://www.pulmolearn.com/assessment/PA_1_2_Physical_Assessment_&_Disease_Differentiation.html",
        "time": "35–45 min",
        "level": "Beginner",
        "number": "1.2",
        "displayTitle": "1.2 Physical Assessment & Disease Differentiation"
      },
      {
        "id": "pa-1-3",
        "title": "SOAP Notes & Clinical Documentation",
        "category": "Pulmonary Assessment",
        "description": "Organize respiratory information using SOAP documentation, objective and legally defensible wording, treatment response, reassessment, escalation, provider notification, refusals, adverse responses, and corrections.",
        "url": "https://www.pulmolearn.com/assessment/PA_1_3_SOAP_Notes_&_Clinical_Documentation.html",
        "time": "35–45 min",
        "level": "Beginner",
        "number": "1.3",
        "displayTitle": "1.3 SOAP Notes & Clinical Documentation"
      },
      {
        "id": "pa-1-4",
        "title": "Pulmonary Function Testing Basics",
        "category": "Pulmonary Assessment",
        "description": "Introduce pulmonary function testing through test selection, patient and equipment preparation, coached FVC maneuvers, quality assessment, repeatability, data verification, and patient safety.",
        "url": "https://www.pulmolearn.com/assessment/PA_1_4_Pulmonary_Function_Testing_Basics.html",
        "time": "40–50 min",
        "level": "Beginner",
        "number": "1.4",
        "displayTitle": "1.4 Pulmonary Function Testing Basics"
      },
      {
        "id": "pa-2-1",
        "title": "Advanced Blood Gas: Mixed Disorders, Monitoring Technology & Clinical Integration",
        "category": "Pulmonary Assessment",
        "description": "Integrate blood gases with the whole patient by validating samples and context, identifying simple and mixed disorders, selecting monitoring technology, trending results, and determining when care requires verification, modification, or escalation.",
        "url": "https://www.pulmolearn.com/assessment/PA_2_1_Advanced_Blood_Gas.html",
        "time": "45–60 min",
        "level": "Intermediate",
        "number": "2.1",
        "displayTitle": "2.1 Advanced Blood Gas: Mixed Disorders, Monitoring Technology & Clinical Integration"
      },
      {
        "id": "pa-2-2",
        "title": "Assessment of Oxygen — Hypoxemia vs. Hypoxia",
        "category": "Pulmonary Assessment",
        "description": "Differentiate hypoxemia from tissue hypoxia by integrating oxygenation measurements with clinical assessment to recognize impaired oxygen delivery and determine the significance of abnormal findings.",
        "url": "https://www.pulmolearn.com/assessment/PA_2_2_Assessment_of_Oxygen.html",
        "time": "45–60 min",
        "level": "Intermediate",
        "number": "2.2",
        "displayTitle": "2.2 Assessment of Oxygen — Hypoxemia vs. Hypoxia"
      },
      {
        "id": "pa-2-3",
        "title": "ECG Assessment — Equipment, Interpretation, Chest Pain & Artifact",
        "category": "Pulmonary Assessment",
        "description": "Build systematic ECG assessment skills from equipment and lead placement through rhythm interpretation, artifact recognition, chest-pain evaluation, ischemic changes, and clinical deterioration.",
        "url": "https://www.pulmolearn.com/assessment/PA_2_3_ECG_Assessment.html",
        "time": "45–60 min",
        "level": "Intermediate",
        "number": "2.3",
        "displayTitle": "2.3 ECG Assessment — Equipment, Interpretation, Chest Pain & Artifact"
      },
      {
        "id": "pa-2-4",
        "title": "Radiologic Examination — Imaging Modalities, CXR Interpretation & Radiation Safety",
        "category": "Pulmonary Assessment",
        "description": "Apply respiratory imaging concepts across chest radiography, advanced imaging, V/Q scanning, and echocardiography while developing CXR interpretation skills and safe radiation practices.",
        "url": "https://www.pulmolearn.com/assessment/PA_2_4_Radiologic_Examination.html",
        "time": "45–60 min",
        "level": "Intermediate",
        "number": "2.4",
        "displayTitle": "2.4 Radiologic Examination — Imaging Modalities, CXR Interpretation & Radiation Safety"
      },
      {
        "id": "pa-3-1",
        "title": "Diagnostic Tests, Respiratory Infections & Nosocomial Prevention",
        "category": "Pulmonary Assessment",
        "description": "Select and interpret respiratory diagnostic tests, recognize infection findings, collect quality specimens, differentiate pneumonia classifications, apply antibiotic principles, and prevent hospital- and ventilator-associated infections.",
        "url": "https://www.pulmolearn.com/assessment/PA_3_1_Diagnostic_Tests_Respiratory_Infections_&_Nosocomial_Prevention.html",
        "time": "45–60 min",
        "level": "Intermediate",
        "number": "3.1",
        "displayTitle": "3.1 Diagnostic Tests, Respiratory Infections & Nosocomial Prevention"
      },
      {
        "id": "pa-3-2",
        "title": "Therapist-Driven Protocols, SOAPIER Documentation & Severity-Based Clinical Decision-Making",
        "category": "Pulmonary Assessment",
        "description": "Apply therapist-driven protocols to assess severity, select and adjust respiratory therapies, document care using SOAPIER, communicate recommendations, and escalate or de-escalate treatment based on patient response.",
        "url": "https://www.pulmolearn.com/assessment/PA_3_2_Therapist-Driven_Protocols.html",
        "time": "45–60 min",
        "level": "Intermediate",
        "number": "3.2",
        "displayTitle": "3.2 Therapist-Driven Protocols, SOAPIER Documentation & Severity-Based Clinical Decision-Making"
      },
      {
        "id": "pa-3-3",
        "title": "Respiratory Failure — Types, Causes, ABG Interpretation & Intervention Hierarchy",
        "category": "Pulmonary Assessment",
        "description": "Differentiate oxygenation and ventilatory failure using clinical findings, ABGs, causes, and capnography, then select escalating support from supplemental oxygen and NIV through invasive ventilation.",
        "url": "https://www.pulmolearn.com/assessment/PA_3_3_Respiratory_Failure.html",
        "time": "50–65 min",
        "level": "Intermediate",
        "number": "3.3",
        "displayTitle": "3.3 Respiratory Failure — Types, Causes, ABG Interpretation & Intervention Hierarchy"
      },
      {
        "id": "pa-3-4",
        "title": "Clinical Documentation & HIPAA — Records, Privacy & Professional Compliance",
        "category": "Pulmonary Assessment",
        "description": "Apply respiratory documentation standards and HIPAA requirements, including assessment and treatment records, adverse-response documentation, protected health information, privacy rules, safeguards, exceptions, and professional compliance.",
        "url": "https://www.pulmolearn.com/assessment/PA_3_4_Clinical_Documentation_HIPAA.html",
        "time": "50–65 min",
        "level": "Intermediate / Advanced",
        "number": "3.4",
        "displayTitle": "3.4 Clinical Documentation & HIPAA — Records, Privacy & Professional Compliance"
      }
    ]
  },
  {
    "key": "assessment-activities",
    "label": "Pulmonary Assessment — Practice Activities",
    "description": "Interactive AHRC 254 practice activities aligned to Pulmonary Assessment weekly competencies across interviewing, physical assessment, documentation, pulmonary function, blood gases, oxygen transport, ECGs, imaging, diagnostic testing, protocols, respiratory failure, and privacy/compliance.",
    "lessons": [
      {
        "id": "pa_activity_1_1",
        "title": "Respiratory Interview & Charting Practice",
        "category": "Pulmonary Assessment · Practice Activity",
        "description": "Practice focused respiratory interviewing, question sequencing, chart verification, baseline comparison, and collection of clinically relevant respiratory history.",
        "url": "https://www.pulmolearn.com/assessment/activities/1-1-respiratory-interview-practice.html",
        "time": "15–25 min",
        "level": "Practice",
        "number": "1.1",
        "displayTitle": "1.1 Respiratory Interview & Charting Practice"
      },
      {
        "id": "pa_activity_1_2",
        "title": "Chest Assessment Pattern Practice",
        "category": "Pulmonary Assessment · Practice Activity",
        "description": "Practice differentiating respiratory disease patterns using distribution, tracheal position, percussion, tactile fremitus, breath sounds, and integrated chest-assessment findings.",
        "url": "https://www.pulmolearn.com/assessment/activities/1-2-chest-assessment-practice.html",
        "time": "15–25 min",
        "level": "Practice",
        "number": "1.2",
        "displayTitle": "1.2 Chest Assessment Pattern Practice"
      },
      {
        "id": "pa_activity_1_3",
        "title": "SOAP Note Practice",
        "category": "Pulmonary Assessment · Practice Activity",
        "description": "Practice organizing respiratory interview and assessment findings into Subjective, Objective, Assessment, and Plan documentation using clinically useful and defensible wording.",
        "url": "https://www.pulmolearn.com/assessment/activities/1-3-soap-note-practice.html",
        "time": "15–25 min",
        "level": "Practice",
        "number": "1.3",
        "displayTitle": "1.3 SOAP Note Practice"
      },
      {
        "id": "pa_activity_1_4",
        "title": "FVC Spirometry Technique & Quality Practice",
        "category": "Pulmonary Assessment · Practice Activity",
        "description": "Practice spirometry preparation, demographic inputs, FVC breathing technique, patient coaching, maneuver-quality recognition, repeat decisions, and safety stop criteria.",
        "url": "https://www.pulmolearn.com/assessment/activities/1-4-techniques-for-proper-breathing-practice.html",
        "time": "15–25 min",
        "level": "Practice",
        "number": "1.4",
        "displayTitle": "1.4 FVC Spirometry Technique & Quality Practice"
      },
      {
        "id": "pa_activity_2_1",
        "title": "Advanced Blood Gas Practice",
        "category": "Pulmonary Assessment · Practice Activity",
        "description": "Practice advanced blood-gas interpretation, expected compensation, sample validation, monitoring technology selection, and trend-based clinical decisions.",
        "url": "https://www.pulmolearn.com/assessment/activities/2-1-advanced-blood-gas-practice.html",
        "time": "20–30 min",
        "level": "Practice",
        "number": "2.1",
        "displayTitle": "2.1 Advanced Blood Gas Practice"
      },
      {
        "id": "pa_activity_2_2",
        "title": "Oxygen Transport & Hypoxia Practice",
        "category": "Pulmonary Assessment · Practice Activity",
        "description": "Practice distinguishing hypoxemia from tissue hypoxia, classifying oxygen-transport failures, calculating A-a gradient, CaO₂ and DO₂, and recognizing misleading oxygen measurements.",
        "url": "https://www.pulmolearn.com/assessment/activities/2-2-oxygen-transport-hypoxia-practice.html",
        "time": "20–30 min",
        "level": "Practice",
        "number": "2.2",
        "displayTitle": "2.2 Oxygen Transport & Hypoxia Practice"
      },
      {
        "id": "pa_activity_2_3",
        "title": "ECG Assessment Practice",
        "category": "Pulmonary Assessment · Practice Activity",
        "description": "Practice ECG-system selection, acquisition quality, V1–V6 placement, grid and waveform interpretation, rhythm recognition, artifact validation, and chest-pain escalation.",
        "url": "https://www.pulmolearn.com/assessment/activities/2-3-ecg-assessment-practice.html",
        "time": "20–30 min",
        "level": "Practice",
        "number": "2.3",
        "displayTitle": "2.3 ECG Assessment Practice"
      },
      {
        "id": "pa_activity_2_4",
        "title": "Radiologic Imaging Practice",
        "category": "Pulmonary Assessment · Practice Activity",
        "description": "Practice imaging selection, procedure safety, chest-radiograph quality checks, systematic CXR review, major cardiopulmonary patterns, tube position, and emergency imaging decisions.",
        "url": "https://www.pulmolearn.com/assessment/activities/2-4-radiologic-imaging-practice.html",
        "time": "20–30 min",
        "level": "Practice",
        "number": "2.4",
        "displayTitle": "2.4 Radiologic Imaging Practice"
      },
      {
        "id": "pa_activity_3_1",
        "title": "Diagnostic Tests & Infection Prevention Practice",
        "category": "Pulmonary Assessment · Practice Activity",
        "description": "Practice diagnostic-test selection, respiratory specimen collection and quality, microbiology interpretation, pneumonia classification, procedure complications, and infection prevention.",
        "url": "https://www.pulmolearn.com/assessment/activities/3-1-diagnostic-tests-infection-prevention-practice.html",
        "time": "20–30 min",
        "level": "Practice",
        "number": "3.1",
        "displayTitle": "3.1 Diagnostic Tests & Infection Prevention Practice"
      },
      {
        "id": "pa_activity_3_2",
        "title": "Therapist-Driven Protocol Practice",
        "category": "Pulmonary Assessment · Practice Activity",
        "description": "Practice protocol limits, respiratory reporting, SOAPIER documentation, severity-based frequency ranges, problem identification, modality selection, reassessment, and de-escalation.",
        "url": "https://www.pulmolearn.com/assessment/activities/3-2-therapist-driven-protocol-practice.html",
        "time": "20–30 min",
        "level": "Practice",
        "number": "3.2",
        "displayTitle": "3.2 Therapist-Driven Protocol Practice"
      },
      {
        "id": "pa_activity_3_3",
        "title": "Respiratory Failure & Support Escalation Practice",
        "category": "Pulmonary Assessment · Practice Activity",
        "description": "Practice respiratory-failure classification, mechanism recognition, fatigue and MIP trends, NIV candidacy, support selection, NIV failure, and ventilator-alarm emergencies.",
        "url": "https://www.pulmolearn.com/assessment/activities/3-3-respiratory-failure-support-escalation-practice.html",
        "time": "20–30 min",
        "level": "Practice",
        "number": "3.3",
        "displayTitle": "3.3 Respiratory Failure & Support Escalation Practice"
      },
      {
        "id": "pa_activity_3_4",
        "title": "Clinical Documentation & Privacy Practice",
        "category": "Pulmonary Assessment · Practice Activity",
        "description": "Practice respiratory record selection, treatment-response documentation, adverse-response thresholds, chart corrections, HIPAA concepts, safeguards, communication, and reporting.",
        "url": "https://www.pulmolearn.com/assessment/activities/3-4-clinical-documentation-privacy-practice.html",
        "time": "20–30 min",
        "level": "Practice",
        "number": "3.4",
        "displayTitle": "3.4 Clinical Documentation & Privacy Practice"
      }
    ]
  },
  {
    "key": "pharmacology",
    "label": "Respiratory Pharmacology",
    "description": "Twelve interactive lessons across three units, updated for the 2027 RTE: foundations and medication delivery, respiratory medications, cardiopulmonary and emergency pharmacology. Includes lesson competency guides.",
    "lessons": [
      {
        "id": "pharm_1_1",
        "title": "Foundations of Respiratory Pharmacology",
        "category": "Pharmacology · Unit 1 — Foundations and Medication Delivery",
        "description": "Core pharmacology terminology, medication safety, pharmacokinetics, pharmacodynamics, routes, adverse effects, and respiratory therapist responsibilities.",
        "url": "https://www.pulmolearn.com/pharmacology/PHARM_1_1_Foundations_of_Respiratory_Pharmacology.html",
        "time": "45–60 min",
        "level": "Unit 1",
        "number": "1.1",
        "displayTitle": "1.1 Foundations of Respiratory Pharmacology",
        "competencyGuideUrl": "/pharmacology/competencies/PHARM_1_1_Competency_Guide.html",
        "competencyGuidePrintUrl": "/pharmacology/competencies/PHARM_1_1_Competency_Guide_Print.html"
      },
      {
        "id": "pharm_1_2",
        "title": "Dosage Calculations for Respiratory Care",
        "category": "Pharmacology · Unit 1 — Foundations and Medication Delivery",
        "description": "Medication conversions, dimensional analysis, concentrations, percent-strength solutions, weight-based doses, infusion rates, and safe-dose verification.",
        "url": "https://www.pulmolearn.com/pharmacology/PHARM_1_2_Dosage_Calculations_for_Respiratory_Care.html",
        "time": "45–60 min",
        "level": "Unit 1",
        "number": "1.2",
        "displayTitle": "1.2 Dosage Calculations for Respiratory Care",
        "competencyGuideUrl": "/pharmacology/competencies/PHARM_1_2_Competency_Guide.html",
        "competencyGuidePrintUrl": "/pharmacology/competencies/PHARM_1_2_Competency_Guide_Print.html"
      },
      {
        "id": "pharm_1_3",
        "title": "Autonomic Nervous System and Respiratory Receptors",
        "category": "Pharmacology · Unit 1 — Foundations and Medication Delivery",
        "description": "Sympathetic and parasympathetic pathways, adrenergic and cholinergic receptors, receptor selectivity, and respiratory medication mechanisms.",
        "url": "https://www.pulmolearn.com/pharmacology/PHARM_1_3_Autonomic_Nervous_System_and_Respiratory_Receptors.html",
        "time": "45–60 min",
        "level": "Unit 1",
        "number": "1.3",
        "displayTitle": "1.3 Autonomic Nervous System and Respiratory Receptors",
        "competencyGuideUrl": "/pharmacology/competencies/PHARM_1_3_Competency_Guide.html",
        "competencyGuidePrintUrl": "/pharmacology/competencies/PHARM_1_3_Competency_Guide_Print.html"
      },
      {
        "id": "pharm_1_4",
        "title": "Aerosol Drug Delivery and Inhalation Devices",
        "category": "Pharmacology · Unit 1 — Foundations and Medication Delivery",
        "description": "Particle deposition, inhaler and nebulizer selection, device technique, spacers, breath coordination, and delivery during respiratory support.",
        "url": "https://www.pulmolearn.com/pharmacology/PHARM_1_4_Aerosol_Drug_Delivery_and_Inhalation_Devices.html",
        "time": "45–60 min",
        "level": "Unit 1",
        "number": "1.4",
        "displayTitle": "1.4 Aerosol Drug Delivery and Inhalation Devices",
        "competencyGuideUrl": "/pharmacology/competencies/PHARM_1_4_Competency_Guide.html",
        "competencyGuidePrintUrl": "/pharmacology/competencies/PHARM_1_4_Competency_Guide_Print.html"
      },
      {
        "id": "pharm_2_1",
        "title": "Bronchodilator Medications",
        "category": "Pharmacology · Unit 2 — Respiratory Medications",
        "description": "SABA, SAMA, LABA, LAMA, combinations, PDE inhibitors, methylxanthines, therapeutic roles, medication safety, and response assessment.",
        "url": "https://www.pulmolearn.com/pharmacology/PHARM_2_1_Bronchodilator_Medications.html",
        "time": "45–60 min",
        "level": "Unit 2",
        "number": "2.1",
        "displayTitle": "2.1 Bronchodilator Medications",
        "competencyGuideUrl": "/pharmacology/competencies/PHARM_2_1_Competency_Guide.html",
        "competencyGuidePrintUrl": "/pharmacology/competencies/PHARM_2_1_Competency_Guide_Print.html"
      },
      {
        "id": "pharm_2_2",
        "title": "Secretion Management, Mucoactive Medications, and Surfactant",
        "category": "Pharmacology · Unit 2 — Respiratory Medications",
        "description": "Airway hydration, mucus-modifying agents, cystic fibrosis therapy, cough medications, neonatal surfactant, product-specific calculations, and monitoring.",
        "url": "https://www.pulmolearn.com/pharmacology/PHARM_2_2_Secretion_Management_Mucoactive_Medications_and_Surfactant.html",
        "time": "45–60 min",
        "level": "Unit 2",
        "number": "2.2",
        "displayTitle": "2.2 Secretion Management, Mucoactive Medications, and Surfactant",
        "competencyGuideUrl": "/pharmacology/competencies/PHARM_2_2_Competency_Guide.html",
        "competencyGuidePrintUrl": "/pharmacology/competencies/PHARM_2_2_Competency_Guide_Print.html"
      },
      {
        "id": "pharm_2_3",
        "title": "Airway Inflammation, Allergy, and Antiasthmatic Medications",
        "category": "Pharmacology · Unit 2 — Respiratory Medications",
        "description": "Inflammatory pathways, corticosteroids, ICS combinations, reliever and maintenance strategies, leukotriene modifiers, biologics, rhinitis, and anaphylaxis.",
        "url": "https://www.pulmolearn.com/pharmacology/PHARM_2_3_Airway_Inflammation_Allergy_and_Antiasthmatic_Medications.html",
        "time": "45–60 min",
        "level": "Unit 2",
        "number": "2.3",
        "displayTitle": "2.3 Airway Inflammation, Allergy, and Antiasthmatic Medications",
        "competencyGuideUrl": "/pharmacology/competencies/PHARM_2_3_Competency_Guide.html",
        "competencyGuidePrintUrl": "/pharmacology/competencies/PHARM_2_3_Competency_Guide_Print.html"
      },
      {
        "id": "pharm_2_4",
        "title": "Respiratory Anti-Infective Medications",
        "category": "Pharmacology · Unit 2 — Respiratory Medications",
        "description": "Antibacterial, antiviral, antifungal, and inhaled antimicrobial medications, microbiology, stewardship, delivery devices, adverse effects, and safety.",
        "url": "https://www.pulmolearn.com/pharmacology/PHARM_2_4_Respiratory_Anti_Infective_Medications.html",
        "time": "45–60 min",
        "level": "Unit 2",
        "number": "2.4",
        "displayTitle": "2.4 Respiratory Anti-Infective Medications",
        "competencyGuideUrl": "/pharmacology/competencies/PHARM_2_4_Competency_Guide.html",
        "competencyGuidePrintUrl": "/pharmacology/competencies/PHARM_2_4_Competency_Guide_Print.html"
      },
      {
        "id": "pharm_3_1",
        "title": "Cardiovascular, Renal, Metabolic, Vascular, and Coagulation Medications",
        "category": "Pharmacology · Unit 3 — Cardiopulmonary and Emergency Pharmacology",
        "description": "Hemodynamics, heart failure, diuretics, vascular medications, metabolic and electrolyte effects, anticoagulation, fibrinolytics, and airway bleeding.",
        "url": "https://www.pulmolearn.com/pharmacology/PHARM_3_1_Cardiovascular_Renal_Metabolic_Vascular_and_Coagulation_Medications.html",
        "time": "45–60 min",
        "level": "Unit 3",
        "number": "3.1",
        "displayTitle": "3.1 Cardiovascular, Renal, Metabolic, Vascular, and Coagulation Medications",
        "competencyGuideUrl": "/pharmacology/competencies/PHARM_3_1_Competency_Guide.html",
        "competencyGuidePrintUrl": "/pharmacology/competencies/PHARM_3_1_Competency_Guide_Print.html"
      },
      {
        "id": "pharm_3_2",
        "title": "Analgesics, Sedatives, Anesthesia, Neuromuscular Blocking Agents, and Reversal Medications",
        "category": "Pharmacology · Unit 3 — Cardiopulmonary and Emergency Pharmacology",
        "description": "Analgesia, sedation, anesthesia, neuromuscular blockade, train-of-four, reversal, ventilator liberation, adverse events, and medication calculations.",
        "url": "https://www.pulmolearn.com/pharmacology/PHARM_3_2_Analgesics_Sedatives_Anesthesia_Neuromuscular_Blocking_Agents_and_Reversal_Medications.html",
        "time": "45–60 min",
        "level": "Unit 3",
        "number": "3.2",
        "displayTitle": "3.2 Analgesics, Sedatives, Anesthesia, Neuromuscular Blocking Agents, and Reversal Medications",
        "competencyGuideUrl": "/pharmacology/competencies/PHARM_3_2_Competency_Guide.html",
        "competencyGuidePrintUrl": "/pharmacology/competencies/PHARM_3_2_Competency_Guide_Print.html"
      },
      {
        "id": "pharm_3_3",
        "title": "Oxygen, Specialty Gases and Pulmonary Vasodilators",
        "category": "Pharmacology · Unit 3 — Cardiopulmonary and Emergency Pharmacology",
        "description": "Oxygen content and delivery, oxygen systems and calculations, heliox, dyshemoglobins, nitric oxide, pulmonary hypertension therapies, and delivery safety.",
        "url": "https://www.pulmolearn.com/pharmacology/PHARM_3_3_Oxygen_Specialty_Gases_and_Pulmonary_Vasodilators.html",
        "time": "45–60 min",
        "level": "Unit 3",
        "number": "3.3",
        "displayTitle": "3.3 Oxygen, Specialty Gases and Pulmonary Vasodilators",
        "competencyGuideUrl": "/pharmacology/competencies/PHARM_3_3_Competency_Guide.html",
        "competencyGuidePrintUrl": "/pharmacology/competencies/PHARM_3_3_Competency_Guide_Print.html"
      },
      {
        "id": "pharm_3_4",
        "title": "Resuscitation and Emergency Pharmacology",
        "category": "Pharmacology · Unit 3 — Cardiopulmonary and Emergency Pharmacology",
        "description": "Adult, pediatric, and neonatal resuscitation, rhythm-directed medications, emergency reversal and toxicology, dose and infusion calculations, and post-arrest care.",
        "url": "https://www.pulmolearn.com/pharmacology/PHARM_3_4_Resuscitation_and_Emergency_Pharmacology.html",
        "time": "45–60 min",
        "level": "Unit 3",
        "number": "3.4",
        "displayTitle": "3.4 Resuscitation and Emergency Pharmacology",
        "competencyGuideUrl": "/pharmacology/competencies/PHARM_3_4_Competency_Guide.html",
        "competencyGuidePrintUrl": "/pharmacology/competencies/PHARM_3_4_Competency_Guide_Print.html"
      }
    ],
    "folder": "pharmacology"
  },
  {
    "key": "equipment",
    "label": "Equipment & Procedures",
    "description": "Aerosol devices, humidity therapy, airway clearance, lung expansion, oxygen devices, and core bedside procedures.",
    "lessons": [
      {
        "id": "re_aerosol_delivery",
        "title": "Aerosol Drug Therapy",
        "category": "Aerosol & Inhalation Therapy",
        "description": "MDI, DPI, spacer, nebulizer, VMN techniques, particle deposition, and ventilator aerosol delivery.",
        "url": "https://www.pulmolearn.com/equipment/RE_Aerosol_Delivery.html",
        "time": "40–50 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Aerosol Drug Therapy"
      },
      {
        "id": "re_airway_management",
        "title": "Airway Management",
        "category": "Airway & Emergency Equipment",
        "description": "OPA, NPA, LMA, endotracheal intubation, surgical airways, BVM ventilation, and difficult airway management.",
        "url": "https://www.pulmolearn.com/equipment/RE_Airway_Management.html",
        "time": "35–45 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Airway Management"
      },
      {
        "id": "re_airway_pharmacology",
        "title": "Airway Pharmacology",
        "category": "Pharmacology",
        "description": "Bronchodilators, corticosteroids, mucolytics, and inhaled medication classes for RT practice.",
        "url": "https://www.pulmolearn.com/equipment/RE_Airway_Pharmacology.html",
        "time": "35–45 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Airway Pharmacology"
      },
      {
        "id": "re_blood_gas_monitoring",
        "title": "Blood Gas Monitoring",
        "category": "Monitoring & Diagnostics",
        "description": "ABG sampling, analyzers, co-oximetry, pulse oximetry, capnography, and point-of-care testing.",
        "url": "https://www.pulmolearn.com/equipment/RE_Blood_Gas_Monitoring.html",
        "time": "35–45 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Blood Gas Monitoring"
      },
      {
        "id": "re_cardiovascular_monitoring",
        "title": "Cardiovascular Monitoring",
        "category": "Monitoring & Diagnostics",
        "description": "ECG monitoring, hemodynamic lines, arterial catheters, CVP, and bedside cardiac assessment.",
        "url": "https://www.pulmolearn.com/equipment/RE_Cardiovascular_Monitoring.html",
        "time": "35–45 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Cardiovascular Monitoring"
      },
      {
        "id": "re_humidity_aerosol",
        "title": "Humidity & Bland Aerosol Therapy",
        "category": "Aerosol & Inhalation Therapy",
        "description": "Humidifiers, HMEs, LVNs, heated wire circuits, bland aerosol therapy, and humidity deficit management.",
        "url": "https://www.pulmolearn.com/equipment/RE_Humidity_Aerosol_Therapy.html",
        "time": "30–40 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Humidity & Bland Aerosol Therapy"
      },
      {
        "id": "re_infection_control",
        "title": "Infection Control & PPE",
        "category": "Safety & Infection Control",
        "description": "Standard and transmission-based precautions, PPE selection, isolation protocols, and equipment disinfection.",
        "url": "https://www.pulmolearn.com/equipment/RE_Infection_Control.html",
        "time": "30–40 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Infection Control & PPE"
      },
      {
        "id": "re_medical_gas_systems",
        "title": "Medical Gas Systems",
        "category": "Gas Supply & Regulation",
        "description": "Cylinder storage, regulators, flowmeters, DISS, piped gas systems, oxygen concentrators, and bulk supply.",
        "url": "https://www.pulmolearn.com/equipment/RE_Medical_Gas_Systems.html",
        "time": "35–45 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Medical Gas Systems"
      },
      {
        "id": "re_oxygen_delivery",
        "title": "Oxygen Delivery Devices",
        "category": "Oxygen & Gas Therapy",
        "description": "Low-flow, high-flow, HFNC, air entrainment masks, non-rebreather, blenders, heliox, and nitric oxide delivery.",
        "url": "https://www.pulmolearn.com/equipment/RE_Oxygen_Delivery.html",
        "time": "40–50 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Oxygen Delivery Devices"
      },
      {
        "id": "re_patient_assessment",
        "title": "Patient Assessment Equipment",
        "category": "Assessment & Diagnostics",
        "description": "Stethoscopes, spirometers, peak flow meters, pulse oximeters, capnographs, and bedside monitoring devices.",
        "url": "https://www.pulmolearn.com/equipment/RE_Patient_Assessment_Equipment.html",
        "time": "35–45 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Patient Assessment Equipment"
      },
      {
        "id": "re_professionalism",
        "title": "Professionalism & Documentation",
        "category": "Professional Practice",
        "description": "Clinical reporting, electronic medical records, HIPAA compliance, professional communication, and ethical standards.",
        "url": "https://www.pulmolearn.com/equipment/RE_Professionalism_Documentation.html",
        "time": "30–40 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Professionalism & Documentation"
      },
      {
        "id": "re_pft",
        "title": "Pulmonary Function Testing",
        "category": "Diagnostics & Testing",
        "description": "Spirometry, lung volumes, diffusion capacity, peak flow, bronchoprovocation, and respiratory pressure devices.",
        "url": "https://www.pulmolearn.com/equipment/RE_Pulmonary_Function_Testing.html",
        "time": "40–50 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Pulmonary Function Testing"
      },
      {
        "id": "re_exercise_oxygen_titration",
        "title": "Exercise Oxygen Titration & Functional Testing Equipment",
        "category": "Functional Testing",
        "description": "6MWT setup, portable oxygen selection, pulse-dose limitations, exercise titration, stop criteria, troubleshooting, and documentation.",
        "url": "https://www.pulmolearn.com/equipment/equipment-exercise-oxygen-titration-functional-testing.html",
        "time": "45–60 min",
        "level": "Equipment / Clinical Application",
        "number": "",
        "displayTitle": "Exercise Oxygen Titration & Functional Testing Equipment"
      },
      {
        "id": "re_heated_high_flow_nasal_cannula",
        "title": "Heated High-Flow Nasal Cannula",
        "category": "Oxygen Delivery Equipment",
        "description": "HFNC setup, heated humidification, cannula sizing, initial flow and FiO₂, titration, troubleshooting, contraindications, escalation signs, and pediatric/neonatal considerations.",
        "url": "https://www.pulmolearn.com/equipment/equipment-heated-high-flow-nasal-cannula.html",
        "time": "45–60 min",
        "level": "Equipment / Clinical Application",
        "number": "",
        "displayTitle": "Heated High-Flow Nasal Cannula"
      },
      {
        "id": "re_ventilator_setup_circuit_humidification",
        "title": "Ventilator Setup, Circuit Assembly & Humidification",
        "category": "Mechanical Ventilation Equipment",
        "description": "Ventilator circuit assembly, filters, test lung, SST/pre-use checks, humidification selection, HME/heated humidifier safety, ETCO₂ adapter placement, and patient-ready verification.",
        "url": "https://www.pulmolearn.com/equipment/equipment-ventilator-setup-circuit-humidification.html",
        "time": "55–70 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "Ventilator Setup, Circuit Assembly & Humidification"
      },
      {
        "id": "re_niv_cpap_bipap",
        "title": "Noninvasive Ventilation: CPAP & BiPAP",
        "category": "Mechanical Ventilation Equipment",
        "description": "CPAP and BiPAP setup, interfaces, exhalation ports, oxygen bleed-in, initial settings, titration, leak troubleshooting, contraindications, and NIV failure signs.",
        "url": "https://www.pulmolearn.com/equipment/equipment-niv-cpap-bipap.html",
        "time": "55–70 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "Noninvasive Ventilation: CPAP & BiPAP"
      },
      {
        "id": "re_ventilator_modes_settings",
        "title": "Ventilator Modes, Settings & Parameter Changes",
        "category": "Mechanical Ventilation Equipment",
        "description": "Basic ventilator modes, ordered setting entry, initial settings, active controls by mode, FiO₂/PEEP/VT/RR/PS changes, response monitoring, and documentation.",
        "url": "https://www.pulmolearn.com/equipment/equipment-ventilator-modes-settings-parameter-changes.html",
        "time": "60–75 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "Ventilator Modes, Settings & Parameter Changes"
      },
      {
        "id": "re_ventilator_troubleshooting_graphics",
        "title": "Ventilator Troubleshooting & Graphics",
        "category": "Mechanical Ventilation Equipment",
        "description": "High-pressure, low-pressure, apnea, low-volume alarms, patient-ventilator dyssynchrony, waveform recognition, auto-PEEP, leaks, secretions, and corrective actions.",
        "url": "https://www.pulmolearn.com/equipment/equipment-ventilator-troubleshooting-graphics.html",
        "time": "60–75 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "Ventilator Troubleshooting & Graphics"
      },
      {
        "id": "re_advanced_icu_procedure_assist",
        "title": "ETCO₂, Exhaled Gas Analysis & ICU Procedure Assist",
        "category": "ICU Monitoring & Procedure Assist",
        "description": "ETCO₂ setup, exhaled gas analysis, procedure readiness, apnea test support, bronchoscopy support, line assist overview, transport readiness, and adverse-event debriefing.",
        "url": "https://www.pulmolearn.com/equipment/equipment-advanced-icu-procedure-assist.html",
        "time": "55–70 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "ETCO₂, Exhaled Gas Analysis & ICU Procedure Assist"
      },
      {
        "id": "re_bronchoscopy_assisting",
        "title": "Bronchoscopy Assisting & Specimen Safety",
        "category": "ICU Procedure Assist",
        "description": "Bronchoscopy cart setup, suction, bite block, ETT/trach preparation, BAL and specimen trap workflow, monitoring, troubleshooting, post-procedure reassessment, and documentation.",
        "url": "https://www.pulmolearn.com/equipment/equipment-bronchoscopy-assisting-specimen-safety.html",
        "time": "45–60 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "Bronchoscopy Assisting & Specimen Safety"
      },
      {
        "id": "re_inline_medication_ventilator_aerosol",
        "title": "Inline Medication Delivery During Mechanical Ventilation",
        "category": "Aerosol Medication Equipment",
        "description": "Inline SVN, MDI, and mesh nebulizer setup, adapter placement, HME and filter safety, ventilator aerosol delivery troubleshooting, monitoring, and documentation.",
        "url": "https://www.pulmolearn.com/equipment/equipment-inline-medication-ventilator-aerosol.html",
        "time": "45–60 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "Inline Medication Delivery During Mechanical Ventilation"
      },
      {
        "id": "re_artificial_airway_suction_cuff_trach",
        "title": "Artificial Airway, Suction, Cuff Care & Trach Equipment",
        "category": "Artificial Airway Equipment",
        "description": "ETT and trach equipment, closed and open suctioning, cuff manometer use, cuff-pressure targets, inline medication adapters, trach supplies, airway safety, and bedside rescue equipment.",
        "url": "https://www.pulmolearn.com/equipment/equipment-artificial-airway-suction-cuff-trach.html",
        "time": "60–75 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "Artificial Airway, Suction, Cuff Care & Trach Equipment"
      },
      {
        "id": "re_et_tube_exchange_airway_rescue",
        "title": "ET Tube Exchange & Airway Rescue Equipment",
        "category": "Artificial Airway Equipment",
        "description": "Airway exchange catheter setup, replacement ETT preparation, rescue supplies, oxygenation and ventilation readiness, CO₂ confirmation, post-exchange troubleshooting, and documentation.",
        "url": "https://www.pulmolearn.com/equipment/equipment-et-tube-exchange-airway-rescue.html",
        "time": "45–60 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "ET Tube Exchange & Airway Rescue Equipment"
      },
      {
        "id": "re_vap_oral_skin_care",
        "title": "VAP Prevention, Oral Care & Skin Care",
        "category": "Artificial Airway Maintenance",
        "description": "VAP prevention bundle, oral care kits, suction toothbrushes, cuff pressure, subglottic suction, tube repositioning, skin assessment, device-related injury prevention, and documentation.",
        "url": "https://www.pulmolearn.com/equipment/equipment-vap-oral-skin-care.html",
        "time": "45–60 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "VAP Prevention, Oral Care & Skin Care"
      },
      {
        "id": "re_weaning_sbt_extubation_liberation",
        "title": "Weaning, SBT Setup, Extubation & Ventilator Liberation",
        "category": "Mechanical Ventilation Liberation",
        "description": "SBT setup, CPAP/PSV and T-piece trials, weaning parameters, stop criteria, extubation equipment, cuff leak check, post-extubation monitoring, stridor response, and withdrawal of support.",
        "url": "https://www.pulmolearn.com/equipment/equipment-weaning-sbt-extubation-liberation.html",
        "time": "60–75 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "Weaning, SBT Setup, Extubation & Ventilator Liberation"
      },
      {
        "id": "re_critical_care_transport",
        "title": "Critical Care Transport & Oxygen Planning",
        "category": "High-Risk ICU Procedures",
        "description": "Transport ventilator setup, oxygen cylinder duration, monitoring, suction and BVM readiness, battery and gas checks, transport troubleshooting, handoff, documentation, and debriefing.",
        "url": "https://www.pulmolearn.com/equipment/equipment-critical-care-transport-oxygen-planning.html",
        "time": "50–65 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "Critical Care Transport & Oxygen Planning"
      },
      {
        "id": "re_chest_tube_pleural_drainage",
        "title": "Chest Tube & Pleural Drainage Systems",
        "category": "ICU Procedure Assist",
        "description": "Chest drainage system setup, water seal, suction control, drainage monitoring, air leak assessment, tube safety, transport precautions, troubleshooting, and documentation.",
        "url": "https://www.pulmolearn.com/equipment/equipment-chest-tube-pleural-drainage-systems.html",
        "time": "45–60 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "Chest Tube & Pleural Drainage Systems"
      },
      {
        "id": "re_specialty_gases_heliox_ino",
        "title": "Specialty Gases: Heliox & Inhaled Nitric Oxide",
        "category": "Specialty Gas Equipment",
        "description": "Heliox blend selection, flow correction factors, delivery device limitations, iNO setup, NO/NO₂ monitoring, alarm troubleshooting, methemoglobin awareness, and safety checks.",
        "url": "https://www.pulmolearn.com/equipment/equipment-specialty-gases-heliox-nitric-oxide.html",
        "time": "50–65 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "Specialty Gases: Heliox & Inhaled Nitric Oxide"
      },
      {
        "id": "re_invasive_lines_pressure_monitoring",
        "title": "Invasive Lines, A-Line Sampling & Pressure Monitoring",
        "category": "Hemodynamic Monitoring Equipment",
        "description": "Arterial and venous catheter assist, transducer setup, leveling and zeroing, waveform troubleshooting, A-line ABG sampling, complications, and documentation.",
        "url": "https://www.pulmolearn.com/equipment/equipment-invasive-lines-a-line-sampling-pressure-monitoring.html",
        "time": "50–65 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "Invasive Lines, A-Line Sampling & Pressure Monitoring"
      },
      {
        "id": "re_apnea_test_brain_death_support",
        "title": "Apnea Test & Brain Death Determination Support",
        "category": "ICU Procedure Assist",
        "description": "RT role in apnea testing, oxygenation setup methods, readiness checks, monitoring, abort criteria, ABG coordination, post-test support, and documentation.",
        "url": "https://www.pulmolearn.com/equipment/equipment-apnea-test-brain-death-support.html",
        "time": "45–60 min",
        "level": "ICU Equipment Skill",
        "number": "",
        "displayTitle": "Apnea Test & Brain Death Determination Support"
      }
    ]
  },
  {
    "key": "neonatal-pediatric",
    "label": "Neonatal & Pediatric Respiratory Care",
    "description": "Neonatal transition, stabilization, respiratory support, neonatal disease, pediatric assessment, airway management, ventilation, critical illness, transport, and family-centered care.",
    "lessons": [
      {
        "id": "np_1_1",
        "title": "Fetal Lung Development, Gas Exchange & Transition",
        "category": "Neonatal & Pediatric · Neonatal Foundations",
        "description": "Fetal lung development, placental gas exchange, fetal circulation, birth transition, surfactant development, and the physiologic changes required for successful neonatal adaptation.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/1_1_Fetal_Lung_Development_Gas_Exchange_and_Transition.html",
        "time": "45–60 min",
        "level": "Foundational",
        "number": "1.1",
        "displayTitle": "1.1 Fetal Lung Development, Gas Exchange & Transition"
      },
      {
        "id": "np_1_2",
        "title": "Maternal Risk, High-Risk Delivery & Neonatal Assessment",
        "category": "Neonatal & Pediatric · Delivery-Room Assessment",
        "description": "Maternal and perinatal risk factors, preparation for high-risk delivery, gestational assessment, APGAR scoring, newborn examination, and early recognition of neonatal respiratory compromise.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/1_2_Maternal_Risk_High_Risk_Delivery_and_Neonatal_Assessment.html",
        "time": "45–60 min",
        "level": "Foundational / Clinical Application",
        "number": "1.2",
        "displayTitle": "1.2 Maternal Risk, High-Risk Delivery & Neonatal Assessment"
      },
      {
        "id": "np_1_3",
        "title": "Neonatal Stabilization & Resuscitation",
        "category": "Neonatal & Pediatric · Resuscitation",
        "description": "Initial newborn stabilization, thermoregulation, airway positioning, ventilation, oxygen titration, chest compressions, medication concepts, and post-resuscitation reassessment.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/1_3_Neonatal_Stabilization_and_Resuscitation.html",
        "time": "50–65 min",
        "level": "Clinical Application",
        "number": "1.3",
        "displayTitle": "1.3 Neonatal Stabilization & Resuscitation"
      },
      {
        "id": "np_1_4",
        "title": "Neonatal Assessment, Monitoring, Blood Gases & Imaging",
        "category": "Neonatal & Pediatric · Assessment and Diagnostics",
        "description": "Neonatal respiratory assessment, monitoring, pulse oximetry, capnography, blood-gas interpretation, chest imaging, laboratory trends, and recognition of clinical deterioration.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/1_4_Neonatal_Assessment_Monitoring_Blood_Gases_and_Imaging.html",
        "time": "50–65 min",
        "level": "Intermediate",
        "number": "1.4",
        "displayTitle": "1.4 Neonatal Assessment, Monitoring, Blood Gases & Imaging"
      },
      {
        "id": "np_1_5",
        "title": "Neonatal Pulmonary Disorders",
        "category": "Neonatal & Pediatric · Neonatal Disease",
        "description": "Respiratory distress syndrome, transient tachypnea, meconium aspiration, persistent pulmonary hypertension, congenital diaphragmatic hernia, air-leak syndromes, and neonatal disease differentiation.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/1_5_Neonatal_Pulmonary_Disorders.html",
        "time": "55–70 min",
        "level": "Intermediate",
        "number": "1.5",
        "displayTitle": "1.5 Neonatal Pulmonary Disorders"
      },
      {
        "id": "np_1_6",
        "title": "Neonatal Noninvasive & Invasive Ventilation",
        "category": "Neonatal & Pediatric · Ventilatory Support",
        "description": "Neonatal oxygen therapy, CPAP, noninvasive ventilation, conventional mechanical ventilation, initial settings, pressure and volume targets, monitoring, troubleshooting, and escalation.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/1_6_Neonatal_Noninvasive_and_Invasive_Ventilation.html",
        "time": "60–75 min",
        "level": "Intermediate / Critical Care",
        "number": "1.6",
        "displayTitle": "1.6 Neonatal Noninvasive & Invasive Ventilation"
      },
      {
        "id": "np_1_7",
        "title": "Advanced Neonatal Ventilation, Complications & Chronic Care",
        "category": "Neonatal & Pediatric · Advanced Neonatal Critical Care",
        "description": "Advanced neonatal ventilation, high-frequency ventilation, pulmonary hypertension support, ventilator complications, bronchopulmonary dysplasia, chronic respiratory care, and long-term outcomes.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/1_7_Advanced_Neonatal_Ventilation_Complications_and_Chronic_Care.html",
        "time": "60–75 min",
        "level": "Advanced / Critical Care",
        "number": "1.7",
        "displayTitle": "1.7 Advanced Neonatal Ventilation, Complications & Chronic Care"
      },
      {
        "id": "np_2_1",
        "title": "Pediatric Anatomy, Assessment, Monitoring & Diagnostics",
        "category": "Neonatal & Pediatric · Pediatric Assessment",
        "description": "Age-specific airway anatomy, pediatric respiratory assessment, work-of-breathing patterns, vital signs, monitoring, blood gases, imaging, diagnostics, and severity recognition.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/2_1_Pediatric_Anatomy_Assessment_Monitoring_and_Diagnostics.html",
        "time": "50–65 min",
        "level": "Foundational / Intermediate",
        "number": "2.1",
        "displayTitle": "2.1 Pediatric Anatomy, Assessment, Monitoring & Diagnostics"
      },
      {
        "id": "np_2_2",
        "title": "Pediatric Oxygen, Aerosol, Airway Clearance & Specialty Gases",
        "category": "Neonatal & Pediatric · Therapeutic Procedures",
        "description": "Pediatric oxygen devices, high-flow therapy, aerosol medication delivery, airway-clearance techniques, humidification, heliox, inhaled nitric oxide, and response monitoring.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/2_2_Pediatric_Oxygen_Aerosol_Airway_Clearance_and_Specialty_Gases.html",
        "time": "50–65 min",
        "level": "Core Pediatric RT Knowledge",
        "number": "2.2",
        "displayTitle": "2.2 Pediatric Oxygen, Aerosol, Airway Clearance & Specialty Gases"
      },
      {
        "id": "np_2_3",
        "title": "Pediatric Airway Management & Noninvasive Support",
        "category": "Neonatal & Pediatric · Airway and NIV",
        "description": "Pediatric airway positioning, suctioning, bag-mask ventilation, airway adjuncts, intubation preparation, tube selection, CPAP, BiPAP, high-flow support, and recognition of noninvasive-support failure.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/2_3_Pediatric_Airway_Management_and_Noninvasive_Support.html",
        "time": "55–70 min",
        "level": "Intermediate / Critical Care",
        "number": "2.3",
        "displayTitle": "2.3 Pediatric Airway Management & Noninvasive Support"
      },
      {
        "id": "np_2_4",
        "title": "Pediatric Mechanical Ventilation & ARDS",
        "category": "Neonatal & Pediatric · Mechanical Ventilation",
        "description": "Pediatric ventilator initiation, pressure- and volume-targeted modes, lung-protective ventilation, pediatric ARDS, oxygenation strategies, synchrony, troubleshooting, and liberation concepts.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/2_4_Pediatric_Mechanical_Ventilation_and_ARDS.html",
        "time": "60–75 min",
        "level": "Critical Care",
        "number": "2.4",
        "displayTitle": "2.4 Pediatric Mechanical Ventilation & ARDS"
      },
      {
        "id": "np_2_5",
        "title": "Obstructive, Infectious & Chronic Pulmonary Disorders",
        "category": "Neonatal & Pediatric · Pediatric Pulmonary Disease",
        "description": "Asthma, bronchiolitis, croup, epiglottitis, pneumonia, cystic fibrosis, bronchopulmonary disorders, chronic respiratory support, and pediatric disease-specific interventions.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/2_5_Obstructive_Infectious_and_Chronic_Pulmonary_Disorders.html",
        "time": "55–70 min",
        "level": "Intermediate / Clinical Application",
        "number": "2.5",
        "displayTitle": "2.5 Obstructive, Infectious & Chronic Pulmonary Disorders"
      },
      {
        "id": "np_2_6",
        "title": "Cardiac, Neurologic, Neuromuscular, Shock, Trauma & ECMO",
        "category": "Neonatal & Pediatric · Pediatric Critical Care",
        "description": "Congenital heart disease, neurologic and neuromuscular respiratory failure, pediatric shock, trauma, cardiopulmonary emergencies, ECMO concepts, and multidisciplinary respiratory support.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/2_6_Cardiac_Neurologic_Neuromuscular_Shock_Trauma_and_ECMO.html",
        "time": "65–80 min",
        "level": "Advanced / Critical Care",
        "number": "2.6",
        "displayTitle": "2.6 Cardiac, Neurologic, Neuromuscular, Shock, Trauma & ECMO"
      },
      {
        "id": "np_2_7",
        "title": "Transport, Home Care, Safety, Family Education & End-of-Life Care",
        "category": "Neonatal & Pediatric · Continuity and Family-Centered Care",
        "description": "Neonatal and pediatric transport, home oxygen and ventilation, equipment safety, caregiver education, discharge planning, emergency preparation, palliative support, and end-of-life care.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/2_7_Transport_Home_Care_Safety_Family_Education_and_End_of_Life_Care.html",
        "time": "45–60 min",
        "level": "Clinical Application",
        "number": "2.7",
        "displayTitle": "2.7 Transport, Home Care, Safety, Family Education & End-of-Life Care"
      }
    ]
  },
  {
    "key": "neonatal-pediatric-scenarios",
    "label": "Neonatal & Pediatric Clinical Scenarios",
    "description": "Interactive clinical scenarios that apply weekly Neonatal & Pediatric Respiratory Care concepts to evolving patient findings and respiratory-care decisions.",
    "lessons": [
      {
        "id": "scenario-1.1",
        "title": "Before the First Breath",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Apply fetal lung development, surfactant physiology, fetal circulation, and transition concepts to a high-risk premature delivery.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-1-1-before-the-first-breath.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 1",
        "number": "1.1",
        "displayTitle": "Scenario 1.1: Before the First Breath"
      },
      {
        "id": "scenario-1.2",
        "title": "Delivery Room Ready",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Use maternal risk factors, fetal monitoring, gestational assessment, delivery-room preparation, APGAR interpretation, and early respiratory findings to anticipate neonatal needs.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-1-2-delivery-room-ready.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 1",
        "number": "1.2",
        "displayTitle": "Scenario 1.2: Delivery Room Ready"
      },
      {
        "id": "scenario-1.3",
        "title": "Minutes Matter",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Progress through neonatal stabilization and resuscitation decisions from initial steps and PPV through advanced airway management, compressions, medications, and recovery.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-1-3-minutes-matter.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 1",
        "number": "1.3",
        "displayTitle": "Scenario 1.3: Minutes Matter"
      },
      {
        "id": "scenario-1.4",
        "title": "What Is the Baby Telling You?",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Integrate neonatal bedside assessment, monitoring, blood-gas sampling and interpretation, imaging, line and tube position, and signs of sudden deterioration.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-1-4-what-is-the-baby-telling-you.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 1",
        "number": "1.4",
        "displayTitle": "Scenario 1.4: What Is the Baby Telling You?"
      },
      {
        "id": "scenario-1.5",
        "title": "Why Is This Newborn Struggling?",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Differentiate major neonatal pulmonary disorders using gestational age, timing, history, examination, oxygenation, blood gases, imaging, and response to respiratory support.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-1-5-why-is-this-newborn-struggling.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 1",
        "number": "1.5",
        "displayTitle": "Scenario 1.5: Why Is This Newborn Struggling?"
      },
      {
        "id": "scenario-1.6",
        "title": "Climbing the Support Ladder",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Escalate and wean neonatal respiratory support from oxygen through CPAP, NIPPV, and invasive ventilation while separating oxygenation from ventilation problems.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-1-6-climbing-the-support-ladder.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 1",
        "number": "1.6",
        "displayTitle": "Scenario 1.6: Climbing the Support Ladder"
      },
      {
        "id": "scenario-1.7",
        "title": "When Conventional Support Is Not Enough",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Manage severe neonatal respiratory failure using high-frequency ventilation, oxygenation index, air-leak strategies, extubation readiness, transport safety, and chronic BPD care.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-1-7-when-conventional-support-is-not-enough.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 1",
        "number": "1.7",
        "displayTitle": "Scenario 1.7: When Conventional Support Is Not Enough"
      },
      {
        "id": "scenario-2.1",
        "title": "Sick or Getting Sicker?",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Use pediatric first-look assessment, age-specific anatomy and physiology, monitoring trends, diagnostics, and clinical deterioration to distinguish respiratory distress from respiratory failure.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-2-1-sick-or-getting-sicker.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 2",
        "number": "2.1",
        "displayTitle": "Scenario 2.1: Sick or Getting Sicker?"
      },
      {
        "id": "scenario-2.2",
        "title": "Choose the Right Respiratory Tool",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Choose oxygen, HFNC, aerosol delivery, airway clearance, cough augmentation, suction, heliox, or inhaled pulmonary vasodilators based on the pediatric patient’s physiologic problem.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-2-2-choose-the-right-respiratory-tool.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 2",
        "number": "2.2",
        "displayTitle": "Scenario 2.2: Choose the Right Respiratory Tool"
      },
      {
        "id": "scenario-2.3",
        "title": "Protect the Airway",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Progress from pediatric airway positioning and bag-mask ventilation through airway adjuncts, NIV, intubation, tube verification, and post-intubation troubleshooting.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-2-3-protect-the-airway.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 2",
        "number": "2.3",
        "displayTitle": "Scenario 2.3: Protect the Airway"
      },
      {
        "id": "scenario-2.4",
        "title": "The Ventilated Child",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Manage pediatric mechanical ventilation through mode selection, obstructive mechanics, PARDS lung protection, oxygenation index, rescue therapies, troubleshooting, and liberation readiness.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-2-4-the-ventilated-child.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 2",
        "number": "2.4",
        "displayTitle": "Scenario 2.4: The Ventilated Child"
      },
      {
        "id": "scenario-2.5",
        "title": "Follow the Respiratory Clues",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Differentiate pediatric obstructive, infectious, chronic, aspiration-related, sleep-related, and hematologic pulmonary disease using clinical patterns and treatment response.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-2-5-follow-the-respiratory-clues.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 2",
        "number": "2.5",
        "displayTitle": "Scenario 2.5: Follow the Respiratory Clues"
      },
      {
        "id": "scenario-2.6",
        "title": "More Than a Lung Problem",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Integrate congenital heart disease, shock, neurologic and neuromuscular respiratory failure, trauma, ECMO, perfusion, and transport into pediatric respiratory decision-making.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-2-6-more-than-a-lung-problem.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 2",
        "number": "2.6",
        "displayTitle": "Scenario 2.6: More Than a Lung Problem"
      },
      {
        "id": "scenario-2.7",
        "title": "Beyond the Hospital",
        "category": "Neonatal & Pediatric · Clinical Scenario",
        "description": "Plan safe transport, home oxygen and ventilation, tracheostomy emergencies, caregiver competency, discharge readiness, and goal-concordant end-of-life respiratory care.",
        "url": "https://www.pulmolearn.com/Neonatal_Pediatric/scenarios/np-scenario-2-7-beyond-the-hospital.html",
        "time": "Interactive Clinical Scenario",
        "level": "Unit 2",
        "number": "2.7",
        "displayTitle": "Scenario 2.7: Beyond the Hospital"
      }
    ]
  },
  {
    "key": "diseases",
    "label": "Respiratory Diseases",
    "description": "Disease-based PulmoCore modules for RT clinical reasoning and board prep.",
    "lessons": [
      {
        "id": "als",
        "title": "ALS",
        "category": "Neuromuscular Respiratory Disease",
        "description": "Respiratory muscle weakness, cough impairment, secretion clearance, NIV concepts, and signs of ventilatory failure.",
        "url": "https://www.pulmolearn.com/ALS.html",
        "time": "30–40 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "ALS"
      },
      {
        "id": "ards",
        "title": "ARDS",
        "category": "Acute Respiratory Failure",
        "description": "Diffuse alveolar injury, refractory hypoxemia, lung-protective ventilation, PEEP, and RT escalation priorities.",
        "url": "https://www.pulmolearn.com/ARDS.html",
        "time": "35–45 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "ARDS"
      },
      {
        "id": "asthma",
        "title": "Asthma",
        "category": "Obstructive Lung Disease",
        "description": "Variable airflow obstruction, bronchospasm, inflammation, peak flow zones, and escalation during status asthmaticus.",
        "url": "https://www.pulmolearn.com/Asthma.html",
        "time": "30–40 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Asthma"
      },
      {
        "id": "atelectasis",
        "title": "Atelectasis",
        "category": "Ventilation / Lung Expansion Disorder",
        "description": "Alveolar collapse, reduced ventilation, post-op risk, lung expansion therapy, and oxygenation monitoring.",
        "url": "https://www.pulmolearn.com/Atelectasis.html",
        "time": "25–35 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Atelectasis"
      },
      {
        "id": "bronchiectasis",
        "title": "Bronchiectasis",
        "category": "Chronic Airway Disease",
        "description": "Permanent airway dilation, chronic sputum production, recurrent infection, airway clearance, and exacerbation management.",
        "url": "https://www.pulmolearn.com/Bronchiectasis.html",
        "time": "30–40 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Bronchiectasis"
      },
      {
        "id": "cdh",
        "title": "Congenital Diaphragmatic Hernia",
        "category": "Neonatal Respiratory Disease",
        "description": "Pulmonary hypoplasia, respiratory distress at birth, pulmonary hypertension risk, stabilization, and ventilation priorities.",
        "url": "https://www.pulmolearn.com/CDH.html",
        "time": "35–45 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Congenital Diaphragmatic Hernia"
      },
      {
        "id": "chd",
        "title": "Congenital Heart Disease",
        "category": "Cardiopulmonary / Pediatric",
        "description": "Cardiac shunts, cyanosis, pulmonary blood flow changes, oxygenation clues, and RT assessment priorities.",
        "url": "https://www.pulmolearn.com/CHD.html",
        "time": "35–45 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Congenital Heart Disease"
      },
      {
        "id": "cldi",
        "title": "Chronic Lung Disease of Infancy",
        "category": "Neonatal / Pediatric Respiratory Disease",
        "description": "Chronic respiratory support needs after prematurity, oxygen dependency, growth concerns, and long-term pulmonary care.",
        "url": "https://www.pulmolearn.com/CLDI.html",
        "time": "30–40 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Chronic Lung Disease of Infancy"
      },
      {
        "id": "copd",
        "title": "COPD",
        "category": "Obstructive Lung Disease",
        "description": "Chronic airflow limitation, air trapping, oxygenation targets, exacerbation management, and ventilatory support concepts.",
        "url": "https://www.pulmolearn.com/COPD.html",
        "time": "35–45 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "COPD"
      },
      {
        "id": "cardiogenic_pulmonary_edema",
        "title": "Cardiogenic Pulmonary Edema",
        "category": "Cardiopulmonary / Gas Exchange",
        "description": "Fluid in alveoli from cardiac causes, hypoxemia, crackles, positive pressure support, and emergency escalation.",
        "url": "https://www.pulmolearn.com/CardiogenicPulmonaryEdema.html",
        "time": "30–40 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Cardiogenic Pulmonary Edema"
      },
      {
        "id": "croup",
        "title": "Croup",
        "category": "Pediatric Upper Airway Disease",
        "description": "Upper airway swelling, barking cough, stridor, racemic epinephrine concepts, and pediatric distress red flags.",
        "url": "https://www.pulmolearn.com/Croup.html",
        "time": "25–35 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Croup"
      },
      {
        "id": "cystic_fibrosis",
        "title": "Cystic Fibrosis",
        "category": "Genetic / Chronic Airway Disease",
        "description": "Thick secretions, chronic infection risk, airway clearance, inhaled therapies, nutrition links, and exacerbation care.",
        "url": "https://www.pulmolearn.com/CysticFibrosis.html",
        "time": "35–45 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Cystic Fibrosis"
      },
      {
        "id": "epiglottitis",
        "title": "Epiglottitis",
        "category": "Pediatric Upper Airway Emergency",
        "description": "Supraglottic swelling, drooling, tripod positioning, airway emergency recognition, and minimal-agitation priorities.",
        "url": "https://www.pulmolearn.com/Epiglottitis.html",
        "time": "25–35 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Epiglottitis"
      },
      {
        "id": "flail_chest",
        "title": "Flail Chest",
        "category": "Trauma / Chest Wall",
        "description": "Paradoxical chest movement, pulmonary contusion risk, pain control, oxygenation, ventilation, and trauma escalation.",
        "url": "https://www.pulmolearn.com/FlailChest.html",
        "time": "30–40 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Flail Chest"
      },
      {
        "id": "guillain_barre",
        "title": "Guillain-Barré Syndrome",
        "category": "Neuromuscular Respiratory Disease",
        "description": "Ascending weakness, ventilatory failure risk, vital capacity monitoring, secretion clearance, and escalation thresholds.",
        "url": "https://www.pulmolearn.com/GuillainBarre.html",
        "time": "30–40 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Guillain-Barré Syndrome"
      },
      {
        "id": "interstitial_lung_disease",
        "title": "Interstitial Lung Disease",
        "category": "Restrictive Lung Disease",
        "description": "Stiff lungs, diffusion limitation, restrictive patterns, exertional hypoxemia, and long-term oxygen considerations.",
        "url": "https://www.pulmolearn.com/InterstitialLungDisease.html",
        "time": "35–45 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Interstitial Lung Disease"
      },
      {
        "id": "kyphoscoliosis",
        "title": "Kyphoscoliosis",
        "category": "Restrictive Chest Wall Disorder",
        "description": "Chest wall restriction, reduced lung volumes, hypoventilation risk, sleep-related breathing issues, and ventilatory support.",
        "url": "https://www.pulmolearn.com/Kyphoscoliosis.html",
        "time": "30–40 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Kyphoscoliosis"
      },
      {
        "id": "lung_cancer",
        "title": "Lung Cancer",
        "category": "Oncology / Pulmonary Disease",
        "description": "Airway obstruction, pleural complications, hemoptysis risk, oxygenation support, and RT role in symptom management.",
        "url": "https://www.pulmolearn.com/LungCancer.html",
        "time": "30–40 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Lung Cancer"
      },
      {
        "id": "mas",
        "title": "Meconium Aspiration Syndrome",
        "category": "Neonatal Respiratory Disease",
        "description": "Meconium obstruction, chemical pneumonitis, air trapping, pulmonary hypertension risk, and newborn respiratory support.",
        "url": "https://www.pulmolearn.com/MAS.html",
        "time": "30–40 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Meconium Aspiration Syndrome"
      },
      {
        "id": "myasthenia_gravis",
        "title": "Myasthenia Gravis",
        "category": "Neuromuscular Respiratory Disease",
        "description": "Fatigable weakness, myasthenic crisis, ventilatory monitoring, airway protection, and respiratory support priorities.",
        "url": "https://www.pulmolearn.com/MyastheniaGravis.html",
        "time": "30–40 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Myasthenia Gravis"
      },
      {
        "id": "near_drowning",
        "title": "Near Drowning",
        "category": "Environmental / Acute Injury",
        "description": "Aspiration injury, surfactant washout, hypoxemia, delayed pulmonary edema, and monitoring after submersion events.",
        "url": "https://www.pulmolearn.com/NearDrowning.html",
        "time": "30–40 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Near Drowning"
      },
      {
        "id": "pals",
        "title": "Pulmonary Air Leak Syndrome",
        "category": "Neonatal / Air Leak Disorder",
        "description": "Air leak complications, pneumothorax risk, ventilator pressure concerns, assessment findings, and emergency response.",
        "url": "https://www.pulmolearn.com/PALS.html",
        "time": "30–40 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Pulmonary Air Leak Syndrome"
      },
      {
        "id": "pleural_effusion",
        "title": "Pleural Effusion",
        "category": "Pleural Disease",
        "description": "Fluid in the pleural space, restrictive mechanics, diminished breath sounds, imaging clues, and oxygenation support.",
        "url": "https://www.pulmolearn.com/PleuralEffusion.html",
        "time": "30–40 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Pleural Effusion"
      },
      {
        "id": "pneumonia",
        "title": "Pneumonia",
        "category": "Infectious Disease",
        "description": "Alveolar infection, consolidation, gas exchange impairment, secretion management, oxygenation, and clinical worsening signs.",
        "url": "https://www.pulmolearn.com/Pneumonia.html",
        "time": "30–40 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Pneumonia"
      },
      {
        "id": "pneumothorax",
        "title": "Pneumothorax",
        "category": "Pleural / Emergency Respiratory Disease",
        "description": "Air in the pleural space, lung collapse, tension pneumothorax red flags, decompression concepts, and RT recognition.",
        "url": "https://www.pulmolearn.com/Pneumothorax.html",
        "time": "30–40 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Pneumothorax"
      },
      {
        "id": "pulmonary_embolism",
        "title": "Pulmonary Embolism",
        "category": "Pulmonary Vascular Disease",
        "description": "Ventilation-perfusion mismatch, dead space, hypoxemia, sudden dyspnea, diagnostic clues, and emergency priorities.",
        "url": "https://www.pulmolearn.com/PulmonaryEmbolism.html",
        "time": "30–40 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Pulmonary Embolism"
      },
      {
        "id": "rds",
        "title": "Respiratory Distress Syndrome",
        "category": "Neonatal Respiratory Disease",
        "description": "Surfactant deficiency, decreased compliance, grunting, CPAP, surfactant therapy, and neonatal respiratory support.",
        "url": "https://www.pulmolearn.com/RDS.html",
        "time": "35–45 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Respiratory Distress Syndrome"
      },
      {
        "id": "rsv",
        "title": "RSV Bronchiolitis",
        "category": "Pediatric Respiratory Disease",
        "description": "Small airway inflammation, pediatric distress assessment, supportive care, suctioning, oxygen, and escalation red flags.",
        "url": "https://www.pulmolearn.com/RSV.html",
        "time": "30–40 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "RSV Bronchiolitis"
      },
      {
        "id": "sleep_apnea",
        "title": "Sleep Apnea",
        "category": "Sleep-Related Breathing Disorder",
        "description": "Upper airway obstruction, hypopnea/apnea patterns, CPAP/BiPAP concepts, oxygenation, and patient adherence support.",
        "url": "https://www.pulmolearn.com/SleepApnea.html",
        "time": "30–40 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Sleep Apnea"
      },
      {
        "id": "smoke_inhalation",
        "title": "Smoke Inhalation",
        "category": "Environmental / Airway Injury",
        "description": "Thermal and chemical airway injury, carbon monoxide concerns, soot/hoarseness red flags, oxygen therapy, and escalation.",
        "url": "https://www.pulmolearn.com/SmokeInhalation.html",
        "time": "30–40 min",
        "level": "Intermediate",
        "number": "",
        "displayTitle": "Smoke Inhalation"
      },
      {
        "id": "ttn",
        "title": "Transient Tachypnea of the Newborn",
        "category": "Neonatal Respiratory Disease",
        "description": "Delayed fetal lung fluid clearance, tachypnea, oxygen support, differentiation from RDS, and expected clinical course.",
        "url": "https://www.pulmolearn.com/TTN.html",
        "time": "25–35 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Transient Tachypnea of the Newborn"
      },
      {
        "id": "tuberculosis",
        "title": "Tuberculosis",
        "category": "Infectious Disease",
        "description": "Airborne infection control, cavitary lung disease, chronic cough, isolation precautions, diagnostics, and public health considerations.",
        "url": "https://www.pulmolearn.com/Tuberculosis.html",
        "time": "30–40 min",
        "level": "Core RT Knowledge",
        "number": "",
        "displayTitle": "Tuberculosis"
      }
    ]
  },
  {
    "key": "ventilators-mv-pilot",
    "label": "Mechanical Ventilation",
    "description": "Twelve integrated interactive mechanical ventilation lessons across three units: initiating support, optimization, advanced ventilation, liberation and transport. Practice is embedded in the lessons.",
    "lessons": [
      {
        "id": "mv_1_1",
        "title": "From Respiratory Failure to Ventilatory Support",
        "category": "Mechanical Ventilation · Unit 1",
        "description": "Identify what is failing, choose the support that addresses it, and reassess the response.",
        "url": "https://www.pulmolearn.com/ventilators/lessons/MV_1_1_From_Respiratory_Failure_to_Ventilatory_Support.html",
        "level": "Interactive Lesson",
        "number": "1.1",
        "displayTitle": "Lesson 1.1: From Respiratory Failure to Ventilatory Support"
      },
      {
        "id": "mv_1_2",
        "title": "How the Ventilator Delivers a Breath",
        "category": "Mechanical Ventilation · Unit 1",
        "description": "Learn to identify who starts a breath, what the ventilator targets, what ends inspiration, what remains at baseline, and which values must be monitored when mechanics or effort change.",
        "url": "https://www.pulmolearn.com/ventilators/lessons/MV_1_2_How_the_Ventilator_Delivers_a_Breath.html",
        "level": "Interactive Lesson",
        "number": "1.2",
        "displayTitle": "Lesson 1.2: How the Ventilator Delivers a Breath"
      },
      {
        "id": "mv_1_3",
        "title": "Establish Initial Ventilator and NIV Settings",
        "category": "Mechanical Ventilation · Unit 1",
        "description": "Build a safe starting plan from patient size, the ventilation and oxygenation goals, breath-delivery mode, disease mechanics, and immediate safety needs.",
        "url": "https://www.pulmolearn.com/ventilators/lessons/MV_1_3_Establish_Initial_Ventilator_and_NIV_Settings.html",
        "time": "100 min (estimated)",
        "level": "Interactive Lesson",
        "number": "1.3",
        "displayTitle": "Lesson 1.3: Establish Initial Ventilator and NIV Settings"
      },
      {
        "id": "mv_1_4",
        "title": "First Reassessment and Initial Adjustment",
        "category": "Mechanical Ventilation · Unit 1",
        "description": "Use the patient's response, ABG, delivered support, pressures, and disease constraints to make the first essential change—and then prove whether it worked.",
        "url": "https://www.pulmolearn.com/ventilators/lessons/MV_1_4_First_Reassessment_and_Initial_Adjustment.html",
        "time": "105 min (estimated)",
        "level": "Interactive Lesson",
        "number": "1.4",
        "displayTitle": "Lesson 1.4: First Reassessment and Initial Adjustment"
      },
      {
        "id": "mv_2_1",
        "title": "Assessing the Mechanically Ventilated Patient and Optimizing Ventilation",
        "category": "Mechanical Ventilation · Unit 2",
        "description": "Assess the ventilated patient, calculate respiratory mechanics and ventilation requirements, select safe adjustments, and reassess the response.",
        "url": "https://www.pulmolearn.com/ventilators/lessons/MV_2_1_Assessment_and_Ventilation.html",
        "level": "Interactive Lesson",
        "number": "2.1",
        "displayTitle": "Lesson 2.1: Assessing the Mechanically Ventilated Patient and Optimizing Ventilation"
      },
      {
        "id": "mv_2_2",
        "title": "Read the Breath: Waveforms and Asynchrony",
        "category": "Mechanical Ventilation · Unit 2",
        "description": "Interpret ventilator scalars and loops, recognize abnormal mechanics and patient–ventilator asynchrony, and select targeted adjustments.",
        "url": "https://www.pulmolearn.com/ventilators/lessons/MV_2_2_Read_the_Breath.html",
        "level": "Interactive Lesson",
        "number": "2.2",
        "displayTitle": "Lesson 2.2: Read the Breath: Waveforms and Asynchrony"
      },
      {
        "id": "mv_2_3",
        "title": "Optimizing Oxygenation and Hemodynamics",
        "category": "Mechanical Ventilation · Unit 2",
        "description": "Interpret oxygenation and oxygen delivery, optimize FiO₂ and PEEP within protective limits, and evaluate hemodynamic tolerance.",
        "url": "https://www.pulmolearn.com/ventilators/lessons/MV_2_3_Optimizing_Oxygenation_and_Hemodynamics.html",
        "level": "Interactive Lesson",
        "number": "2.3",
        "displayTitle": "Lesson 2.3: Optimizing Oxygenation and Hemodynamics"
      },
      {
        "id": "mv_2_4",
        "title": "Troubleshooting the Patient–Ventilator System",
        "category": "Mechanical Ventilation · Unit 2",
        "description": "Integrate alarms, waveforms, airway and circuit findings, monitoring accuracy, and clinical reassessment to troubleshoot ventilatory support.",
        "url": "https://www.pulmolearn.com/ventilators/lessons/MV_2_4_Troubleshooting.html",
        "level": "Interactive Lesson",
        "number": "2.4",
        "displayTitle": "Lesson 2.4: Troubleshooting the Patient–Ventilator System"
      },
      {
        "id": "mv_3_1",
        "title": "Advanced Mechanical Ventilation",
        "category": "Mechanical Ventilation · Unit 3",
        "description": "Protect the lung. Individualize support. Recognize when to escalate.",
        "url": "https://www.pulmolearn.com/ventilators/lessons/MV_3_1_Advanced_Ventilation.html",
        "level": "Interactive Lesson",
        "number": "3.1",
        "displayTitle": "Lesson 3.1: Advanced Mechanical Ventilation"
      },
      {
        "id": "mv_3_2",
        "title": "Preparing for Liberation",
        "category": "Mechanical Ventilation · Unit 3",
        "description": "Recognize recovery. Reduce assistance appropriately. Prepare for independent breathing.",
        "url": "https://www.pulmolearn.com/ventilators/lessons/MV_3_2_Preparing_for_Liberation.html",
        "level": "Interactive Lesson",
        "number": "3.2",
        "displayTitle": "Lesson 3.2: Preparing for Liberation"
      },
      {
        "id": "mv_3_3",
        "title": "Liberation and Continued Respiratory Support",
        "category": "Mechanical Ventilation · Unit 3",
        "description": "Test spontaneous breathing. Protect the airway. Plan sustainable respiratory support.",
        "url": "https://www.pulmolearn.com/ventilators/lessons/MV_3_3_Liberation_and_Continued_Respiratory_Support.html",
        "level": "Interactive Lesson",
        "number": "3.3",
        "displayTitle": "Lesson 3.3: Liberation and Continued Respiratory Support"
      },
      {
        "id": "mv_3_4",
        "title": "Transport of Mechanically Ventilated Patients",
        "category": "Mechanical Ventilation · Unit 3",
        "description": "The environment changes. The patient’s need for respiratory support does not.",
        "url": "https://www.pulmolearn.com/ventilators/lessons/MV_3_4_Transport_of_Mechanically_Ventilated_Patients.html",
        "level": "Interactive Lesson",
        "number": "3.4",
        "displayTitle": "Lesson 3.4: Transport of Mechanically Ventilated Patients"
      }
    ]
  },
  {
    "key": "law-ethics",
    "label": "Respiratory Care Law & Ethics",
    "description": "Nine interactive respiratory care law and ethics lessons with patient-centered clinical judgment, professional accountability, and research ethics. Competency guides support related NBRC RTE tasks.",
    "lessons": [
      {
        "id": "le_1_1",
        "title": "Recognizing Ethical Problems",
        "category": "Respiratory Care Law & Ethics",
        "description": "Recognize ethical concerns, distinguish facts from assumptions, apply ethical principles, and respond to patient choices and healthcare barriers.",
        "url": "https://www.pulmolearn.com/Law_ethics/LE_1_Recognizing_Ethical_Problems.html",
        "level": "Interactive Lesson",
        "number": "1",
        "displayTitle": "Lesson 1: Recognizing Ethical Problems",
        "competencyGuideUrl": "/Law_ethics/competencies/LE_1.1_Competency_Guide.html",
        "competencyGuidePrintUrl": "/Law_ethics/competencies/LE_1.1_Competency_Guide_Print.html"
      },
      {
        "id": "le_2",
        "title": "Ethical Decision-Making in Clinical Practice",
        "category": "Respiratory Care Law & Ethics",
        "description": "Apply ethical reasoning, compare obligations and consequences, coordinate realistic options, and justify and evaluate clinical decisions.",
        "url": "https://www.pulmolearn.com/Law_ethics/LE_2_Ethical_Decision_Making.html",
        "level": "Interactive Lesson",
        "number": "2",
        "displayTitle": "Lesson 2: Ethical Decision-Making in Clinical Practice",
        "competencyGuideUrl": "/Law_ethics/competencies/LE_2_Competency_Guide.html",
        "competencyGuidePrintUrl": "/Law_ethics/competencies/LE_2_Competency_Guide_Print.html"
      },
      {
        "id": "le_3",
        "title": "Clinical Ethics Case Laboratory",
        "category": "Respiratory Care Law & Ethics",
        "description": "Analyze respiratory care cases involving autonomy, isolation, child safety, confidentiality, and barriers to safe discharge; select and evaluate a defensible response.",
        "url": "https://www.pulmolearn.com/Law_ethics/LE_3_Clinical_Ethics_Case_Laboratory.html",
        "level": "Interactive Lesson",
        "number": "3",
        "displayTitle": "Lesson 3: Clinical Ethics Case Laboratory",
        "competencyGuideUrl": "/Law_ethics/competencies/LE_3_Competency_Guide.html",
        "competencyGuidePrintUrl": "/Law_ethics/competencies/LE_3_Competency_Guide_Print.html"
      },
      {
        "id": "le_4",
        "title": "Confidentiality, HIPAA and Truthful Communication",
        "category": "Respiratory Care Law & Ethics",
        "description": "Protect patient information, distinguish authorized access and disclosure, and communicate truthfully and professionally in respiratory care.",
        "url": "https://www.pulmolearn.com/Law_ethics/LE_4_Confidentiality_HIPAA_and_Truthful_Communication.html",
        "level": "Interactive Lesson",
        "number": "4",
        "displayTitle": "Lesson 4: Confidentiality, HIPAA and Truthful Communication",
        "competencyGuideUrl": "/Law_ethics/competencies/LE_4_Competency_Guide.html",
        "competencyGuidePrintUrl": "/Law_ethics/competencies/LE_4_Competency_Guide_Print.html"
      },
      {
        "id": "le_5",
        "title": "Professionalism, Standards of Care and Scope of Practice",
        "category": "Respiratory Care Law & Ethics",
        "description": "Apply professional standards, distinguish credentials and licensure from competency, and clarify scope and authorization before providing care.",
        "url": "https://www.pulmolearn.com/Law_ethics/LE_5_Professionalism_Standards_of_Care_and_Scope_of_Practice.html",
        "level": "Interactive Lesson",
        "number": "5",
        "displayTitle": "Lesson 5: Professionalism, Standards of Care and Scope of Practice",
        "competencyGuideUrl": "/Law_ethics/competencies/LE_5_Competency_Guide.html",
        "competencyGuidePrintUrl": "/Law_ethics/competencies/LE_5_Competency_Guide_Print.html"
      },
      {
        "id": "le_6",
        "title": "Continuing Education, Competency and Patient Safety",
        "category": "Respiratory Care Law & Ethics",
        "description": "Evaluate continuing education, competency validation, professional accountability, quality improvement, and documentation integrity.",
        "url": "https://www.pulmolearn.com/Law_ethics/LE_6_Continuing_Education_Competency_and_Patient_Safety.html",
        "level": "Interactive Lesson",
        "number": "6",
        "displayTitle": "Lesson 6: Continuing Education, Competency and Patient Safety",
        "competencyGuideUrl": "/Law_ethics/competencies/LE_6_Competency_Guide.html",
        "competencyGuidePrintUrl": "/Law_ethics/competencies/LE_6_Competency_Guide_Print.html"
      },
      {
        "id": "le_7",
        "title": "Conflicts of Interest",
        "category": "Respiratory Care Law & Ethics",
        "description": "Recognize actual, potential, and apparent conflicts of interest; use disclosure, independent evaluation, and other safeguards to protect patient-centered care.",
        "url": "https://www.pulmolearn.com/Law_ethics/LE_7_Conflicts_of_Interest.html",
        "level": "Interactive Lesson",
        "number": "7",
        "displayTitle": "Lesson 7: Conflicts of Interest",
        "competencyGuideUrl": "/Law_ethics/competencies/LE_7_Competency_Guide.html",
        "competencyGuidePrintUrl": "/Law_ethics/competencies/LE_7_Competency_Guide_Print.html"
      },
      {
        "id": "le_8",
        "title": "Illegal and Unethical Acts",
        "category": "Respiratory Care Law & Ethics",
        "description": "Recognize legal and ethical risks involving consent, documentation, equity, negligence, and licensure; select responsible, patient-centered actions.",
        "url": "https://www.pulmolearn.com/Law_ethics/LE_8_Illegal_and_Unethical_Acts.html",
        "level": "Interactive Lesson",
        "number": "8",
        "displayTitle": "Lesson 8: Illegal and Unethical Acts",
        "competencyGuideUrl": "/Law_ethics/competencies/LE_8_Competency_Guide.html",
        "competencyGuidePrintUrl": "/Law_ethics/competencies/LE_8_Competency_Guide_Print.html"
      },
      {
        "id": "le_9",
        "title": "Research Ethics and Human Subject Protection",
        "category": "Respiratory Care Law & Ethics",
        "description": "Distinguish clinical care, quality improvement, and research; apply Belmont principles, consent protections, oversight, and ethical research safeguards.",
        "url": "https://www.pulmolearn.com/Law_ethics/LE_9_Research_Ethics_and_Human_Subject_Protection.html",
        "level": "Interactive Lesson",
        "number": "9",
        "displayTitle": "Lesson 9: Research Ethics and Human Subject Protection",
        "competencyGuideUrl": "/Law_ethics/competencies/LE_9_Competency_Guide.html",
        "competencyGuidePrintUrl": "/Law_ethics/competencies/LE_9_Competency_Guide_Print.html"
      }
    ],
    "folder": "Law_ethics"
  },
  {
    "key": "alternative-sites",
    "label": "Respiratory Care in Alternative Sites",
    "description": "Twelve interactive lessons across three units, updated for the 2027 RTE: diagnostic and procedural laboratories; alternative care, home equipment and ethics; pulmonary rehabilitation, nutrition, education and exercise physiology. Includes lesson competency guides and printable versions.",
    "lessons": [
      {
        "id": "alt_1_1",
        "title": "Behind the Numbers: The Blood Gas Laboratory",
        "category": "Respiratory Care in Alternative Sites · Unit 1",
        "description": "Interpret blood gas and co-oximetry findings, collect and handle specimens, operate and troubleshoot analyzers, and maintain compliant laboratory quality control.",
        "url": "https://www.pulmolearn.com/alternative/ALT_1_1_Blood_Gas_Laboratory.html",
        "time": "Interactive Lesson",
        "level": "Unit 1",
        "number": "1.1",
        "displayTitle": "Lesson 1.1: Behind the Numbers: The Blood Gas Laboratory",
        "competencyGuideUrl": "/alternative/competencies/ALT_1.1_Competency_Guide.html",
        "competencyGuidePrintUrl": "/alternative/competencies/ALT_1.1_Competency_Guide_Print.html"
      },
      {
        "id": "alt_1_2",
        "title": "Beyond the Spirometer: The Pulmonary Function Laboratory",
        "category": "Respiratory Care in Alternative Sites · Unit 1",
        "description": "Prepare and verify PFT equipment, perform acceptable testing, interpret spirometry, lung volumes and DLCO, and troubleshoot quality issues.",
        "url": "https://www.pulmolearn.com/alternative/ALT_1_2_Pulmonary_Function_Laboratory.html",
        "time": "Interactive Lesson",
        "level": "Unit 1",
        "number": "1.2",
        "displayTitle": "Lesson 1.2: Beyond the Spirometer: The Pulmonary Function Laboratory",
        "competencyGuideUrl": "/alternative/competencies/ALT_1.2_Competency_Guide.html",
        "competencyGuidePrintUrl": "/alternative/competencies/ALT_1.2_Competency_Guide_Print.html"
      },
      {
        "id": "alt_1_3",
        "title": "Beyond the Airway: Inside the Bronchoscopy Laboratory",
        "category": "Respiratory Care in Alternative Sites · Unit 1",
        "description": "Prepare patients and equipment, assist diagnostic and therapeutic bronchoscopy, recognize complications, and follow safe reprocessing procedures.",
        "url": "https://www.pulmolearn.com/alternative/ALT_1_3_Bronchoscopy_Laboratory.html",
        "time": "Interactive Lesson",
        "level": "Unit 1",
        "number": "1.3",
        "displayTitle": "Lesson 1.3: Beyond the Airway: Inside the Bronchoscopy Laboratory",
        "competencyGuideUrl": "/alternative/competencies/ALT_1.3_Competency_Guide.html",
        "competencyGuidePrintUrl": "/alternative/competencies/ALT_1.3_Competency_Guide_Print.html"
      },
      {
        "id": "alt_1_4",
        "title": "Inside the Sleep Laboratory",
        "category": "Respiratory Care in Alternative Sites · Unit 1",
        "description": "Prepare and monitor polysomnography, verify electrode and sensor signals, identify sleep and respiratory events, and interpret PAP titration and reports.",
        "url": "https://www.pulmolearn.com/alternative/ALT_1_4_Sleep_Laboratory.html",
        "time": "Interactive Lesson",
        "level": "Unit 1",
        "number": "1.4",
        "displayTitle": "Lesson 1.4: Inside the Sleep Laboratory",
        "competencyGuideUrl": "/alternative/competencies/ALT_1.4_Competency_Guide.html",
        "competencyGuidePrintUrl": "/alternative/competencies/ALT_1.4_Competency_Guide_Print.html"
      },
      {
        "id": "alt_2_1",
        "title": "Alternative Care Settings, Regulations & Reimbursement",
        "category": "Respiratory Care in Alternative Sites · Unit 2",
        "description": "Differentiate alternative care settings, regulatory and reimbursement requirements, Medicare oxygen coverage, improper billing, and safe discharge transitions.",
        "url": "https://www.pulmolearn.com/alternative/ALT_2_1_Alternative_Care_Settings.html",
        "time": "Interactive Lesson",
        "level": "Unit 2",
        "number": "2.1",
        "displayTitle": "Lesson 2.1: Alternative Care Settings, Regulations & Reimbursement",
        "competencyGuideUrl": "/alternative/competencies/ALT_2.1_Competency_Guide.html",
        "competencyGuidePrintUrl": "/alternative/competencies/ALT_2.1_Competency_Guide_Print.html"
      },
      {
        "id": "alt_2_2",
        "title": "Patient and Home Environment Assessment",
        "category": "Respiratory Care in Alternative Sites · Unit 2",
        "description": "Evaluate respiratory status, home conditions, equipment and caregiver readiness; identify safety hazards, barriers and appropriate follow-up.",
        "url": "https://www.pulmolearn.com/alternative/ALT_2_2_Patient_and_Home_Environment_Assessment.html",
        "time": "Interactive Lesson",
        "level": "Unit 2",
        "number": "2.2",
        "displayTitle": "Lesson 2.2: Patient and Home Environment Assessment",
        "competencyGuideUrl": "/alternative/competencies/ALT_2.2_Competency_Guide.html",
        "competencyGuidePrintUrl": "/alternative/competencies/ALT_2.2_Competency_Guide_Print.html"
      },
      {
        "id": "alt_2_3",
        "title": "Home Respiratory Equipment Setup & Maintenance",
        "category": "Respiratory Care in Alternative Sites · Unit 2",
        "description": "Select, set up, verify and troubleshoot home oxygen, aerosol, PAP, ventilation and tracheostomy equipment; calculate cylinder duration and recognize gas-specific connections.",
        "url": "https://www.pulmolearn.com/alternative/ALT_2_3_Home_Respiratory_Equipment_Setup_and_Maintenance.html",
        "time": "Interactive Lesson",
        "level": "Unit 2",
        "number": "2.3",
        "displayTitle": "Lesson 2.3: Home Respiratory Equipment Setup & Maintenance",
        "competencyGuideUrl": "/alternative/competencies/ALT_2.3_Competency_Guide.html",
        "competencyGuidePrintUrl": "/alternative/competencies/ALT_2.3_Competency_Guide_Print.html"
      },
      {
        "id": "alt_2_4",
        "title": "Ethics and End-of-Life Care",
        "category": "Respiratory Care in Alternative Sites · Unit 2",
        "description": "Apply ethical principles, informed decisions, advance directives, hospice and palliative care, and goal-concordant end-of-life respiratory care.",
        "url": "https://www.pulmolearn.com/alternative/ALT_2_4_Ethics_and_End_of_Life_Care.html",
        "time": "Interactive Lesson",
        "level": "Unit 2",
        "number": "2.4",
        "displayTitle": "Lesson 2.4: Ethics and End-of-Life Care",
        "competencyGuideUrl": "/alternative/competencies/ALT_2.4_Competency_Guide.html",
        "competencyGuidePrintUrl": "/alternative/competencies/ALT_2.4_Competency_Guide_Print.html"
      },
      {
        "id": "alt_3_1",
        "title": "Pulmonary Rehabilitation & Smoking Cessation",
        "category": "Respiratory Care in Alternative Sites · Unit 3",
        "description": "Evaluate pulmonary rehabilitation candidates, monitor exercise and outcomes, teach self-management, and support tobacco cessation.",
        "url": "https://www.pulmolearn.com/alternative/ALT_3_1_Pulmonary_Rehabilitation_and_Smoking_Cessation.html",
        "time": "Interactive Lesson",
        "level": "Unit 3",
        "number": "3.1",
        "displayTitle": "Lesson 3.1: Pulmonary Rehabilitation & Smoking Cessation",
        "competencyGuideUrl": "/alternative/competencies/ALT_3.1_Competency_Guide.html",
        "competencyGuidePrintUrl": "/alternative/competencies/ALT_3.1_Competency_Guide_Print.html"
      },
      {
        "id": "alt_3_2",
        "title": "Pulmonary Nutrition",
        "category": "Respiratory Care in Alternative Sites · Unit 3",
        "description": "Recognize nutrition-related respiratory risk, interpret metabolic and screening data, and coordinate safe interdisciplinary nutrition support.",
        "url": "https://www.pulmolearn.com/alternative/ALT_3_2_Pulmonary_Nutrition.html",
        "time": "Interactive Lesson",
        "level": "Unit 3",
        "number": "3.2",
        "displayTitle": "Lesson 3.2: Pulmonary Nutrition",
        "competencyGuideUrl": "/alternative/competencies/ALT_3.2_Competency_Guide.html",
        "competencyGuidePrintUrl": "/alternative/competencies/ALT_3.2_Competency_Guide_Print.html"
      },
      {
        "id": "alt_3_3",
        "title": "Educating Patients, Families & Caregivers",
        "category": "Respiratory Care in Alternative Sites · Unit 3",
        "description": "Plan patient-centered education, use teach-back and return demonstration, teach disease and equipment self-management, and verify discharge readiness.",
        "url": "https://www.pulmolearn.com/alternative/ALT_3_3_Educating_Patients_Families_and_Caregivers.html",
        "time": "Interactive Lesson",
        "level": "Unit 3",
        "number": "3.3",
        "displayTitle": "Lesson 3.3: Educating Patients, Families & Caregivers",
        "competencyGuideUrl": "/alternative/competencies/ALT_3.3_Competency_Guide.html",
        "competencyGuidePrintUrl": "/alternative/competencies/ALT_3.3_Competency_Guide_Print.html"
      },
      {
        "id": "alt_3_4",
        "title": "Exercise Physiology",
        "category": "Respiratory Care in Alternative Sites · Unit 3",
        "description": "Interpret cardiovascular and ventilatory exercise responses, CPET, gas exchange, work capacity, exercise oxygen titration, and individualized exercise prescription.",
        "url": "https://www.pulmolearn.com/alternative/ALT_3_4_Exercise_Physiology.html",
        "time": "Interactive Lesson",
        "level": "Unit 3",
        "number": "3.4",
        "displayTitle": "Lesson 3.4: Exercise Physiology",
        "competencyGuideUrl": "/alternative/competencies/ALT_3.4_Competency_Guide.html",
        "competencyGuidePrintUrl": "/alternative/competencies/ALT_3.4_Competency_Guide_Print.html"
      }
    ],
    "folder": "alternative"
  }
];

export function getLtiCourse(courseKey) {
  return ltiCourses.find(course => course.key === courseKey) || null;
}

// Legacy lookup aliases for previously assigned resources and tracking IDs.
const ltiLessonAliases = Object.freeze({
  "le_1": "le_1_1",
  "mv-1-3-initial-settings": "mv_1_3",
  "mv-1-4-first-reassessment": "mv_1_4",
  "mechanical_ventilation_1_3": "mv_1_3",
  "mechanical_ventilation_1_4": "mv_1_4",
  // Pharmacology 2027: old sequential lesson IDs resolve to their closest replacement.
  "pharm_1_5": "pharm_2_1",
  "pharm_1_6": "pharm_2_2",
  "pharm_1_7": "pharm_2_3",
  "pharm_1_8": "pharm_2_4",
  "pharm_1_9": "pharm_3_1",
  "pharm_1_10": "pharm_3_1",
  "pharm_1_11": "pharm_3_2",
  "pharm_1_12": "pharm_3_3",
  "pharm_1_13": "pharm_2_3",
  "pharm_1_14": "pharm_2_4",
  "pharm_1_15": "pharm_3_4"
});

export function getLtiLesson(lessonId) {
  const canonicalLessonId = Object.prototype.hasOwnProperty.call(ltiLessonAliases, lessonId)
    ? ltiLessonAliases[lessonId] : lessonId;
  for (const course of ltiCourses) {
    const lesson = course.lessons.find(item => item.id === canonicalLessonId);
    if (lesson) return { ...lesson, courseKey: course.key, courseLabel: course.label };
  }
  return null;
}

export function getAllLtiLessons() {
  return ltiCourses.flatMap(course =>
    course.lessons.map(lesson => ({
      ...lesson,
      courseKey: course.key,
      courseLabel: course.label
    }))
  );
}