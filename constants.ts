
export const MEDICINE_CATEGORIES = [
  'أقراص', 'شراب', 'كريم', 'جل', 'حقن', 'فوار', 'نقط', 'لبوس', 'كبسولات', 'دهان', 'بخاخ', 'محلول'
];

export const INITIAL_MEDICINES = [
  { id: 'p1', barcode: '6221025000001', nameAr: 'ا-فيتون 50000 وحدة دولية 20 كبسولة', nameEn: 'A-Viton 50k IU (Vit A)', category: 'كبسولات', price: 19.0, cost: 15.0, stock: 45, unitsPerBox: 2, expiryDate: '2026-05-15', lowStockThreshold: 10 },
  { id: 'p2', barcode: '6221025000002', nameAr: 'ابتاميل 1 ادفانس بريميوم 400 جم', nameEn: 'Aptamil 1 Advance 400g', category: 'محلول', price: 370.0, cost: 310.0, stock: 20, unitsPerBox: 1, expiryDate: '2025-11-20', lowStockThreshold: 5 },
  { id: 'p3', barcode: '6221025000003', nameAr: 'ابتاميل 2 ادفانس بريميوم 400 جم', nameEn: 'Aptamil 2 Advance 400g', category: 'محلول', price: 370.0, cost: 310.0, stock: 15, unitsPerBox: 1, expiryDate: '2025-12-01', lowStockThreshold: 5 },
  { id: 'p4', barcode: '6221025000004', nameAr: 'ابب 2مجم 30 قرص', nameEn: 'Apep 2mg 30 Tab', category: 'أقراص', price: 45.0, cost: 36.0, stock: 30, unitsPerBox: 3, expiryDate: '2027-01-10', lowStockThreshold: 5 },
  { id: 'p5', barcode: '6221025000005', nameAr: 'ابراكسان 100مجم فيال', nameEn: 'Abraxane 100mg Vial', category: 'حقن', price: 13280.0, cost: 12000.0, stock: 5, unitsPerBox: 1, expiryDate: '2025-09-30', lowStockThreshold: 2 },
  { id: 'p6', barcode: '6221025000006', nameAr: 'ابروفيل 150 مجم 14 قرص', nameEn: 'Aprovel 150mg 14 Tab', category: 'أقراص', price: 79.0, cost: 63.0, stock: 25, unitsPerBox: 1, expiryDate: '2026-08-15', lowStockThreshold: 4 },
  { id: 'p7', barcode: '6221025000007', nameAr: 'ابياموكس 200مجم/5مل معلق 80 مل', nameEn: 'Abiamox 200mg/5ml Susp', category: 'شراب', price: 16.0, cost: 12.8, stock: 50, unitsPerBox: 1, expiryDate: '2026-03-20', lowStockThreshold: 10 },
  { id: 'p8', barcode: '6221025000008', nameAr: 'ابياموكس 500 مجم 12 كبسولة', nameEn: 'Abiamox 500mg 12 Cap', category: 'كبسولات', price: 28.0, cost: 22.4, stock: 40, unitsPerBox: 1, expiryDate: '2026-04-10', lowStockThreshold: 8 },
  { id: 'p9', barcode: '6221025000009', nameAr: 'ابيجينت 20مجم/2مل 3 امبولات', nameEn: 'Epigent 20mg/2ml Amp', category: 'حقن', price: 10.5, cost: 8.4, stock: 35, unitsPerBox: 1, expiryDate: '2026-10-30', lowStockThreshold: 5 },
  { id: 'p10', barcode: '6221025000010', nameAr: 'ابيدرا 100 وحدة دولية/مل 5 خرطوشات', nameEn: 'Apidra 100 IU/ml Cartridge', category: 'حقن', price: 608.0, cost: 510.0, stock: 12, unitsPerBox: 5, expiryDate: '2025-11-15', lowStockThreshold: 3 },
  { id: 'p11', barcode: '6221025000011', nameAr: 'ابيدون شراب 125 مل', nameEn: 'Apidone Syrup 125ml', category: 'شراب', price: 24.0, cost: 19.2, stock: 45, unitsPerBox: 1, expiryDate: '2026-12-30', lowStockThreshold: 10 },
  { id: 'p12', barcode: '6221025000012', nameAr: 'اب بوفاست ب 10مجم 7 قرص', nameEn: 'Epuvast 10mg 7 Tab', category: 'أقراص', price: 21.0, cost: 16.8, stock: 30, unitsPerBox: 1, expiryDate: '2026-02-15', lowStockThreshold: 5 },
  { id: 'p13', barcode: '6221025000013', nameAr: 'ابيسيف 1جم فيال وريد', nameEn: 'Epicef 1g IV Vial', category: 'حقن', price: 60.0, cost: 48.0, stock: 60, unitsPerBox: 1, expiryDate: '2026-06-20', lowStockThreshold: 15 },
  { id: 'p14', barcode: '6221025000014', nameAr: 'ابيفال 10 مجم 2/مل 3 امبوالت', nameEn: 'Epival 10mg/2ml Amp', category: 'حقن', price: 15.0, cost: 12.0, stock: 20, unitsPerBox: 1, expiryDate: '2026-01-10', lowStockThreshold: 5 },
  { id: 'p15', barcode: '6221025000015', nameAr: 'ابيفيناك 75 مجم 3 مل 3 امبوالت', nameEn: 'Epifenac 75mg Amp', category: 'حقن', price: 24.0, cost: 19.2, stock: 25, unitsPerBox: 1, expiryDate: '2026-03-30', lowStockThreshold: 5 },
  { id: 'p16', barcode: '6221025000016', nameAr: 'ابيكسا 10 مجم 28 قرص', nameEn: 'Ebixa 10mg 28 Tab', category: 'أقراص', price: 475.0, cost: 380.0, stock: 15, unitsPerBox: 2, expiryDate: '2025-10-25', lowStockThreshold: 3 },
  { id: 'p17', barcode: '6221025000017', nameAr: 'ابيكساتراك 5 مجم 30 قرص', nameEn: 'Apixatrac 5mg 30 Tab', category: 'أقراص', price: 366.0, cost: 290.0, stock: 20, unitsPerBox: 3, expiryDate: '2027-02-15', lowStockThreshold: 4 },
  { id: 'p18', barcode: '6221025000018', nameAr: 'ابيمول 500 مجم 20 قرص', nameEn: 'Abimol 500mg 20 Tab', category: 'أقراص', price: 24.0, cost: 19.0, stock: 100, unitsPerBox: 2, expiryDate: '2027-05-10', lowStockThreshold: 20 },
  { id: 'p19', barcode: '6221025000019', nameAr: 'اتاكاند 8 مجم 28 قرص', nameEn: 'Atacand 8mg 28 Tab', category: 'أقراص', price: 166.0, cost: 132.0, stock: 18, unitsPerBox: 2, expiryDate: '2026-04-30', lowStockThreshold: 5 },
  { id: 'p20', barcode: '6221025000020', nameAr: 'اتراكون 100 مجم 14 كبسولة', nameEn: 'Itracon 100mg 14 Cap', category: 'كبسولات', price: 130.0, cost: 104.0, stock: 35, unitsPerBox: 2, expiryDate: '2026-07-20', lowStockThreshold: 5 },
  { id: 'p21', barcode: '6221025000021', nameAr: 'اتوزيت 10/20 مجم 30 قرص', nameEn: 'Atozet 10/20mg 30 Tab', category: 'أقراص', price: 582.0, cost: 465.0, stock: 10, unitsPerBox: 3, expiryDate: '2025-12-10', lowStockThreshold: 2 },
  { id: 'p22', barcode: '6221025000022', nameAr: 'ال كاف شراب 120 مل', nameEn: 'Al-Kaph Syrup 120ml', category: 'شراب', price: 26.0, cost: 20.8, stock: 40, unitsPerBox: 1, expiryDate: '2026-09-01', lowStockThreshold: 8 },
  { id: 'p23', barcode: '6221025000023', nameAr: 'ابيمول 150مجم 5/مل 125 مل', nameEn: 'Abimol 150mg/5ml Susp', category: 'شراب', price: 20.0, cost: 16.0, stock: 55, unitsPerBox: 1, expiryDate: '2026-03-15', lowStockThreshold: 10 },
  { id: 'p24', barcode: '6221025000024', nameAr: 'ادابال ب 0.1 جل 30 جرام', nameEn: 'Adapalene 0.1% Gel', category: 'جل', price: 34.0, cost: 27.2, stock: 42, unitsPerBox: 1, expiryDate: '2026-08-30', lowStockThreshold: 5 },
  { id: 'p25', barcode: '6221025000025', nameAr: 'ارانسيب 30 ميكروجرام 4 شنجات', nameEn: 'Aranesp 30mcg 4 Syringe', category: 'حقن', price: 4425.0, cost: 3800.0, stock: 8, unitsPerBox: 4, expiryDate: '2025-10-01', lowStockThreshold: 2 }
];
