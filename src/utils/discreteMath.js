// 1. Rumus Kombinatorika: Faktorial & Kombinasi C(n, r)
export function factorial(n) {
  if (n <= 1) return 1;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

export function combination(n, r) {
  if (n < r) return 0;
  return factorial(n) / (factorial(r) * factorial(n - r));
}

// 2. Daftar Semua Alternatif Kelompok Belajar
export const ALTERNATIVE_GROUPS = [
  { id: 1, name: "Kelompok Advanced Machine Learning", domain: "AI / Data Science", level: "Advanced" },
  { id: 2, name: "Kelompok Dasar Python & Statistik", domain: "AI / Data Science", level: "Basic" },
  { id: 3, name: "Kelompok Fullstack React & Node.js", domain: "Web Development", level: "Advanced" },
  { id: 4, name: "Kelompok Frontend Dasar (HTML/CSS)", domain: "Web Development", level: "Basic" },
  { id: 5, name: "Kelompok Product Design & Research", domain: "UI/UX & Design", level: "General" }
];

// 3. Fungsi Perhitungan Skor Alternatif & Logika Rekomendasi
export function calculateScoresAndRecommendation(interest, grade, threshold) {
  // Aturan Logika Pembobotan (Nilai Maksimal 100)
  const groupScores = ALTERNATIVE_GROUPS.map(group => {
    // Bobot Kesesuaian Minat & Preferensi Bidang (Maksimal 60 Poin)
    let interestScore = group.domain === interest ? 60 : 15; 

    // Bobot Nilai Kompetensi Berdasarkan Kriteria Batas/Threshold (Maksimal 40 Poin)
    let competencyScore = 0; 
    if (group.level === "Advanced") {
      competencyScore = grade >= threshold ? 40 : Math.round((grade / threshold) * 20);
    } else if (group.level === "Basic") {
      competencyScore = grade < threshold ? 40 : Math.round((100 - grade) * 0.4);
    } else {
      competencyScore = 35; // Nilai default konstan untuk kelompok umum (UI/UX)
    }

    const totalScore = interestScore + competencyScore;
    return { ...group, score: totalScore };
  });

  // Mengurutkan dan mencari skor Alternatif Tertinggi
  const sortedScores = [...groupScores].sort((a, b) => b.score - a.score);
  const highestAlternative = sortedScores[0];

  // Menyusun langkah runutan logika untuk Pohon Keputusan (Decision Tree Path)
  let path = [
    "Mulai Evaluasi",
    `Evaluasi Bidang Minat: ${interest}`,
    `Evaluasi Nilai: ${grade} terhadap Kriteria Batas: ${threshold}`
  ];

  if (highestAlternative.level === "Advanced") {
    path.push(`Kondisi Terpenuhi: Nilai >= ${threshold}`);
  } else if (highestAlternative.level === "Basic") {
    path.push(`Kondisi Terpenuhi: Nilai < ${threshold}`);
  } else {
    path.push("Kondisi Terpenuhi: Kluster Umum/Lintas Kompetensi");
  }

  path.push(`Hasil Rekomendasi: ${highestAlternative.name} (${highestAlternative.score} Poin)`);

  return {
    allScores: sortedScores,
    recommendedGroup: highestAlternative.name,
    path: path
  };
}