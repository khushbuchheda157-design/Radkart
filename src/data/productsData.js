import mriHeroImg from '../assets/mri-hero.jpg';
import ctScanImg from '../assets/ct-scan.jpg';
import xraySystemImg from '../assets/xray-system.jpg';
import ultrasoundImg from '../assets/ultrasound-system.jpg';

export const productCategories = [
  {
    id: 'mri',
    title: 'MRI Systems',
    shortDesc: 'High-resolution imaging with superior clarity.',
    image: mriHeroImg,
    badge: '1.5T & 3.0T Wide-Bore',
    overview:
      'Engineered for neurological, musculoskeletal, cardiac, and whole-body diagnostics with ultra-quiet gradient acoustics and AI-accelerated reconstruction.',
    highlights: [
      '70 cm patient-friendly wide bore design reduces claustrophobia',
      'Up to 40% faster scan acquisition with zero-compromise SNR',
      'Zero-boil-off superconducting magnet technology',
      'Integrated DICOM 3.0 & PACS workflow readiness',
    ],
    models: [
      {
        name: 'RADKART Vantage 1.5T',
        spec: '1.5 Tesla • 70 cm Bore • 18/32 RF Channels',
        description: 'Versatile clinical workhorse built for high-throughput hospitals and diagnostic imaging centers.',
      },
      {
        name: 'RADKART Apex 3.0T Pro',
        spec: '3.0 Tesla • Research & Neuro Grade • 64 Channels',
        description: 'Ultra-high-field MRI delivering sub-millimeter resolution for neurology, oncology, and cardiac imaging.',
      },
    ],
  },
  {
    id: 'ct',
    title: 'CT Scan Systems',
    shortDesc: 'Fast. Accurate. Efficient.',
    image: ctScanImg,
    badge: '16 to 128-Slice',
    overview:
      'Low-dose computed tomography systems offering rapid helical acquisition, iterative dose reduction, and crisp multi-planar 3D visualization.',
    highlights: [
      'Up to 60% radiation dose reduction with iterative reconstruction',
      'Sub-second gantry rotation for trauma and cardiac imaging',
      'Motorized carbon-fiber table rated up to 227 kg',
      'Automated bolus tracking and 3D vascular post-processing',
    ],
    models: [
      {
        name: 'RADKART Precision 64',
        spec: '64-Slice • 0.35s Rotation • Low-Dose AI',
        description: 'High-speed multi-slice CT ideal for emergency, chest, abdominal, and routine angiographic studies.',
      },
      {
        name: 'RADKART UltraSlice 128',
        spec: '128-Slice • Cardiac Ready • Dual-Energy Capable',
        description: 'Flagship CT platform for coronary angiography, perfusion imaging, and advanced oncology staging.',
      },
    ],
  },
  {
    id: 'xray',
    title: 'X-Ray Systems',
    shortDesc: 'Digital precision for better care.',
    image: xraySystemImg,
    badge: 'Ceiling & Mobile DR',
    overview:
      'Ceiling-suspended and mobile flat-panel digital radiography systems built for effortless positioning, instant image preview, and low-dose clarity.',
    highlights: [
      'Wireless CsI flat-panel detectors with 100 µm pixel pitch',
      'Synchronized auto-tracking between tube head and wall bucky',
      'Instant 3-second image preview on touchscreen workstation',
      'High-frequency generator for consistent exposure accuracy',
    ],
    models: [
      {
        name: 'RADKART Ceiling DR Pro',
        spec: '65 kW Generator • Dual Wireless Panels • Auto-Tracking',
        description: 'Complete overhead radiography suite designed for high-volume orthopedic and emergency departments.',
      },
      {
        name: 'RADKART AeroFlex Mobile DR',
        spec: '32 kW Compact • Motorized Drive • Bedside Ready',
        description: 'Agile battery-powered mobile digital X-ray engineered for ICU, NICU, and bedside ward imaging.',
      },
    ],
  },
  {
    id: 'ultrasound',
    title: 'Ultrasound Systems',
    shortDesc: 'Advanced imaging for every need.',
    image: ultrasoundImg,
    badge: '4D Color Doppler',
    overview:
      'Ergonomic cart-based and portable color Doppler systems delivering crystal-clear tissue harmonics, elastography, and real-time 4D obstetrics imaging.',
    highlights: [
      '21.5" medical-grade articulated LED monitor + touch console',
      'Single-crystal broadband transducers for deep penetration',
      'Automated Doppler optimization & shear-wave elastography',
      'Whisper-quiet fanless thermal architecture',
    ],
    models: [
      {
        name: 'RADKART SonoPro 4D',
        spec: 'Full-Console Color Doppler • 4 Active Probe Ports',
        description: 'Multi-specialty ultrasound platform tailored for OB/GYN, cardiology, radiology, and vascular clinics.',
      },
      {
        name: 'RADKART SonoCart Lite',
        spec: 'Compact Cart / Portable • Dual Probe • Fast Boot',
        description: 'Lightweight point-of-care system designed for emergency triage, anesthesia guidance, and clinics.',
      },
    ],
  },
];

export const whyChooseItems = [
  {
    id: 'quality',
    title: 'Trusted Quality & Performance',
    description: 'Certified diagnostic systems engineered for clinical accuracy and long-term uptime.',
  },
  {
    id: 'support',
    title: 'Expert Support & Service',
    description: 'Dedicated biomedical engineers providing rapid troubleshooting and application training.',
  },
  {
    id: 'installation',
    title: 'Installation & Maintenance',
    description: 'Turnkey site planning, RF shielding, commissioning, and preventive AMC/CMC care.',
  },
  {
    id: 'partnership',
    title: 'Long-Term Partnership',
    description: 'Flexible procurement, upgrades, and ongoing advisory built around your hospital growth.',
  },
];
