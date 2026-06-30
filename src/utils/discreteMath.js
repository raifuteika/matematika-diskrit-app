// 1. Fungsi Faktorial Berbasis BigInt (Untuk Komputasi Kombinatorika)
export function factorial(n) {
  if (n <= 1) return 1n;
  let result = 1n;
  for (let i = 2; i <= n; i++) {
    result *= BigInt(i);
  }
  return result;
}

// 2. Kombinasi Tradisional C(n, r) (Untuk Pasangan Internal Kelompok)
export function combination(n, r) {
  if (n < r || r < 0) return 0;
  const num = factorial(n);
  const den = factorial(r) * factorial(n - r);
  return Number(num / den);
}

// 3. Kombinasi Multinomial (Untuk Kemungkinan Formasi Global Anggota Kelas)
export function calculateMultinomialCombinations(totalStudents, membersPerGroup) {
  if (totalStudents <= 0 || membersPerGroup <= 0) return 0;
  const numGroups = Math.floor(totalStudents / membersPerGroup);
  if (numGroups === 0) return 1;

  const numerator = factorial(totalStudents);
  const groupSizeFactorialPower = factorial(membersPerGroup) ** BigInt(numGroups);
  const groupPermutationFactorial = factorial(numGroups);

  const denominator = groupSizeFactorialPower * groupPermutationFactorial;
  return Number(numerator / denominator);
}

// 4. DAFTAR KELOMPOK SIMETRIS (MENGGUNAKAN ISTILAH KELOMPOK)
export const ALTERNATIVE_GROUPS = [
  // 1. Bidang AI
  { id: 1, name: "Kelompok 1: AI & Deep Learning", domain: "Artificial Intelligence", level: "Advanced" },
  { id: 2, name: "Kelompok 2: Dasar Python & AI", domain: "Artificial Intelligence", level: "Basic" },
  
  // 2. Bidang Web Dev
  { id: 3, name: "Kelompok 3: Fullstack Web Architecture", domain: "Web Development", level: "Advanced" },
  { id: 4, name: "Kelompok 4: Frontend Dasar (HTML/CSS)", domain: "Web Development", level: "Basic" },
  
  // 3. Bidang Cyber Security
  { id: 5, name: "Kelompok 5: Cyber Security & Pen-Testing", domain: "Cyber Security", level: "Advanced" },
  { id: 6, name: "Kelompok 6: Fundamental Network Security", domain: "Cyber Security", level: "Basic" },
  
  // 4. Bidang Mobile Dev
  { id: 7, name: "Kelompok 7: Mobile App Development (Flutter)", domain: "Mobile Apps", level: "Advanced" },
  { id: 8, name: "Kelompok 8: Android Core & OOP", domain: "Mobile Apps", level: "Basic" },
  
  // 5. Bidang UI/UX & Product
  { id: 9, name: "Kelompok 9: UI/UX Expert & Research", domain: "UI/UX & Product", level: "Advanced" },
  { id: 10, name: "Kelompok 10: Pengantar Desain Grafis", domain: "UI/UX & Product", level: "Basic" }
];

// 5. ALGORITMA SCORING MUTLAK BERDASARKAN KKM PCR (60)
export function calculateScoresAndRecommendation(interest, grade, threshold) {
  const groupScores = ALTERNATIVE_GROUPS.map(group => {
    
    const isDomainMatch = group.domain === interest;
    const isLevelMatch = (grade >= threshold && group.level === "Advanced") || 
                         (grade < threshold && group.level === "Basic");

    let score = 0;
    if (isDomainMatch && isLevelMatch) {
      score = 100;
    } else if (isDomainMatch && !isLevelMatch) {
      score = 40;
    } else {
      score = 10;
    }

    return { ...group, score: score };
  });

  const sortedScores = [...groupScores].sort((a, b) => b.score - a.score);
  const highestAlternative = sortedScores[0];

  let path = [
    "Mulai Evaluasi Aturan Akademik PCR",
    `1. Analisis Minat: Fokus pada Bidang [${interest}]`,
    `2. Analisis Nilai Prasyarat: Skor Anda ${grade} (Batas KKM Kelulusan: ${threshold})`
  ];

  if (grade >= threshold) {
    path.push("3. Status Nilai: LOLOS KKM (>= 60) -> Diarahkan ke Kelas [Advanced]");
  } else {
    path.push("3. Status Nilai: DI BAWAH KKM (< 60) -> Diarahkan ke Kelas [Basic]");
  }

  path.push(`4. Rekomendasi Final: Ditempatkan di ${highestAlternative.name}`);

  return {
    allScores: sortedScores,
    recommendedGroup: highestAlternative.name,
    path: path
  };
}