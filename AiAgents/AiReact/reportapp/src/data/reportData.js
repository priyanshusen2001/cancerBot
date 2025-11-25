export const reportData = {
  // --- Dashboard/Global Burden Data ---
  globalStats: [
    { label: 'Annual New Cases (2000)', value: '10.1 Million', color: 'stat-red' },
    { label: 'Annual Deaths (2000)', value: '6.2 Million', color: 'stat-gray' },
    { label: 'Living with Cancer (2000)', value: '22.4 Million', color: 'stat-blue' },
    { label: 'Projected Cases (2020)', value: '15 Million', color: 'stat-dark-red' },
  ],
  topCancers: [
    { site: 'Lung', incidence: '12.3%', mortality: '17.8%', comment: 'Highest mortality, largely due to tobacco.' },
    { site: 'Breast', incidence: '10.4%', mortality: '5.9%', comment: 'High incidence globally, improved prognosis in affluent nations.' },
    { site: 'Colorectum', incidence: '9.4%', mortality: '7.1%', comment: 'Strongly linked to "Western lifestyle" and diet.' },
    { site: 'Stomach', incidence: '5.5%', mortality: '10.4%', comment: 'High mortality, declining incidence due to refrigeration/diet changes.' },
  ],
  
  // --- Causes of Cancer Data (Chapter 2) ---
  causes: [
    { 
      title: 'Tobacco Consumption', 
      impact: 'Accounts for ~30% of all malignant tumours in developed countries.',
      details: 'The most important avoidable cancer risk. Causes cancers of the lung, larynx, pancreas, kidney, bladder, and oral cavity (with alcohol). Cessation reduces risk significantly, but the risk remains higher than for never-smokers.',
      key_statistic: 'Smoking risk determined by dose, duration, and intensity.'
    },
    { 
      title: 'Chronic Infections', 
      impact: 'Responsible for ~18% of global cancer cases, majority in developing nations.',
      details: 'Includes Hepatitis B/C Virus (HBV/HCV) causing liver cancer, Human Papillomavirus (HPV) causing cervical cancer, and Helicobacter pylori causing stomach cancer. Vaccination is a key preventive strategy.',
      key_statistic: 'HBV vaccine is the first and only cancer-preventive vaccine widely used.'
    },
    { 
      title: 'Diet and Nutrition', 
      impact: 'Estimated to relate to up to 30% of human cancers.',
      details: 'High salt intake linked to stomach cancer. "Western diet" (high in animal fat, low physical activity) increases risk for colon, breast, prostate, and endometrial cancers. High vegetable/fruit intake is protective.',
      key_statistic: 'Physical activity and avoidance of obesity reduce risk.'
    },
    {
      title: 'Genetic Susceptibility',
      impact: 'Inherited syndromes account for up to 5% of all cancers.',
      details: 'Involves germline mutations in tumor suppressor genes (like BRCA1/2, p53). While rare, it confers extremely high lifetime risk for affected families. Genetic screening allows for personalized surveillance and intervention.',
      key_statistic: 'BRCA1 carriers have a >70% lifetime risk of breast or ovarian cancer.'
    }
  ],

  // --- Prevention and Screening Data (Chapter 4) ---
  prevention: [
    { 
      title: 'Tobacco Control (Primary Prevention)',
      description: 'Comprehensive strategies (taxation, advertising bans, cessation support) to reduce smoking uptake and encourage quitting. Most cost-effective cancer control measure.',
      effectiveness: 'Halving smoking rates could avoid 150 million deaths by 2050.'
    },
    {
      title: 'HBV Vaccination (Primary Prevention)',
      description: 'Routine childhood immunization against Hepatitis B Virus, the first widely implemented cancer vaccine. Highly effective in endemic areas.',
      effectiveness: 'Prevents 90-95% of chronic HBV infections, leading to reduced hepatocellular carcinoma.'
    },
    {
      title: 'Cervical Cancer Screening (Secondary Prevention)',
      description: 'Cytological screening (Pap test) has dramatically reduced incidence and mortality in developed nations by detecting pre-cancerous lesions (CIN).',
      effectiveness: 'Well-organized screening reduces mortality by ~70-80% in women who participate regularly.'
    },
    {
      title: 'Breast Cancer Screening (Secondary Prevention)',
      description: 'Population-based mammography screening for women, typically aged 50-69, to detect pre-clinical cancer for earlier and more effective treatment.',
      effectiveness: 'Reduces mortality by 25-30% in women aged 50-69 in randomized trials.'
    }
  ],

  // --- Key Organ Site Data (Chapter 5) ---
  organSites: [
    { site: 'Lung', main_cause: 'Tobacco (>80%)', survival: '<15%', therapy: 'Surgery, Radiotherapy, Chemotherapy', comment: 'Poor prognosis due to late diagnosis.' },
    { site: 'Breast', main_cause: 'Reproductive/Hormonal Factors', survival: '>70%', therapy: 'Surgery, Radiotherapy, Hormonal Therapy (Tamoxifen)', comment: 'High prevalence, but good survival rates in affluent nations.' },
    { site: 'Liver', main_cause: 'HBV/HCV Infections, Alcohol/Aflatoxins', survival: '~10%', therapy: 'Resection, Transplantation, Chemoembolization', comment: 'Extremely high incidence in Asia/Africa. Often associated with cirrhosis.' },
    { site: 'Prostate', main_cause: 'Age, Genetics, Diet/Lifestyle', survival: '>80%', therapy: 'Surgery (Prostatectomy), Radiotherapy, Hormone Therapy', comment: 'High prevalence in elderly men. Long-term survival post-diagnosis is high due to slow growth and early detection.' },
  ]
};