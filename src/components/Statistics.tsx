import React from 'react';

interface StatisticsProps {
  userProgress: any;
}

export default function Statistics({ userProgress }: StatisticsProps) {
  const allGrades = Object.values(userProgress.grades || {}).flat() as number[];
  const averageGrade = allGrades.length > 0
    ? (allGrades.reduce((a, b) => a + b, 0) / allGrades.length).toFixed(2)
    : '—';

  const totalVocabularyAnswered = Object.values(userProgress.vocabularyAnswered || {}).flat() as boolean[];
  const totalVocabularyCorrect = Object.values(userProgress.vocabularyCorrect || {}).flat().reduce((a: number, b: number) => a + b, 0) as number;

  const totalGrammarAnswered = Object.values(userProgress.grammarAnswered || {}).flat() as boolean[];
  const totalGrammarCorrect = Object.values(userProgress.grammarCorrect || {}).flat().reduce((a: number, b: number) => a + b, 0) as number;

  const vocabularyPercentage = totalVocabularyAnswered.length > 0
    ? ((totalVocabularyCorrect / totalVocabularyAnswered.length) * 100).toFixed(1)
    : 0;

  const grammarPercentage = totalGrammarAnswered.length > 0
    ? ((totalGrammarCorrect / totalGrammarAnswered.length) * 100).toFixed(1)
    : 0;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl shadow-xl p-8 text-white">
        <h1 className="text-4xl font-bold mb-3 text-center">
          📊 Deine Lernstatistiken
        </h1>
        <p className="text-purple-100 text-center text-lg">
          Überblick über deinen Lernfortschritt
        </p>
      </div>

      {/* Noten Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl shadow-lg p-6 text-center border-t-4 border-blue-600">
          <p className="text-gray-600 text-lg mb-2">Durchschnittliche Note</p>
          <p className="text-5xl font-bold text-blue-600">{averageGrade}</p>
          <p className="text-gray-500 text-sm mt-2">
            {allGrades.length} eingetragene Noten
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 text-center border-t-4 border-green-600">
          <p className="text-gray-600 text-lg mb-2">Beste Note</p>
          <p className="text-5xl font-bold text-green-600">
            {allGrades.length > 0 ? Math.min(...allGrades) : '—'}
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Deine bestes Ergebnis
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-lg p-6 text-center border-t-4 border-red-600">
          <p className="text-gray-600 text-lg mb-2">Schlechteste Note</p>
          <p className="text-5xl font-bold text-red-600">
            {allGrades.length > 0 ? Math.max(...allGrades) : '—'}
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Du schaffst es besser!
          </p>
        </div>
      </div>

      {/* Lern-Übungen Statistik */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Vokabeln */}
        <div className="bg-white rounded-3xl shadow-lg p-8 border-l-4 border-blue-600">
          <h2 className="text-2xl font-bold mb-6">📖 Vokabel-Training</h2>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold">Erfolgsquote</span>
                <span className="text-lg font-bold text-blue-600">{vocabularyPercentage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-blue-600 h-full transition-all duration-300"
                  style={{ width: `${vocabularyPercentage}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-2xl p-4 text-center">
                <p className="text-gray-600 text-sm">Richtige Antworten</p>
                <p className="text-3xl font-bold text-blue-600">{totalVocabularyCorrect}</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 text-center">
                <p className="text-gray-600 text-sm">Beantwortet</p>
                <p className="text-3xl font-bold text-gray-600">{totalVocabularyAnswered.length}</p>
              </div>
            </div>

            {totalVocabularyAnswered.length === 0 && (
              <p className="text-center text-gray-500 py-4">
                Starte ein Vokabel-Training um hier Statistiken zu sehen!
              </p>
            )}
          </div>
        </div>

        {/* Grammatik */}
        <div className="bg-white rounded-3xl shadow-lg p-8 border-l-4 border-indigo-600">
          <h2 className="text-2xl font-bold mb-6">✏️ Grammatik-Übungen</h2>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between mb-2">
                <span className="font-semibold">Erfolgsquote</span>
                <span className="text-lg font-bold text-indigo-600">{grammarPercentage}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-indigo-600 h-full transition-all duration-300"
                  style={{ width: `${grammarPercentage}%` }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-indigo-50 rounded-2xl p-4 text-center">
                <p className="text-gray-600 text-sm">Richtige Antworten</p>
                <p className="text-3xl font-bold text-indigo-600">{totalGrammarCorrect}</p>
              </div>
              <div className="bg-gray-50 rounded-2xl p-4 text-center">
                <p className="text-gray-600 text-sm">Beantwortet</p>
                <p className="text-3xl font-bold text-gray-600">{totalGrammarAnswered.length}</p>
              </div>
            </div>

            {totalGrammarAnswered.length === 0 && (
              <p className="text-center text-gray-500 py-4">
                Starte ein Grammatik-Training um hier Statistiken zu sehen!
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Noten pro Fach */}
      {Object.keys(userProgress.grades || {}).length > 0 && (
        <div className="bg-white rounded-3xl shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">📋 Noten pro Fach</h2>

          <div className="space-y-4">
            {Object.entries(userProgress.grades || {}).map(([fach, notenliste]: any) => {
              const avg = (notenliste.reduce((a: number, b: number) => a + b, 0) / notenliste.length).toFixed(2);
              return (
                <div key={fach} className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">{fach}</span>
                    <span className="text-lg font-bold text-blue-600">Ø {avg}</span>
                  </div>
                  <div className="flex gap-1 flex-wrap">
                    {notenliste.map((note: number, idx: number) => (
                      <div
                        key={idx}
                        className="bg-white rounded-lg px-3 py-1 text-sm font-semibold border border-gray-300"
                      >
                        {note.toFixed(1)}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tipps */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-3xl shadow-lg p-8 border-2 border-green-200">
        <h2 className="text-2xl font-bold mb-6">💡 Lern-Tipps</h2>

        <ul className="space-y-4 text-lg text-gray-700">
          <li className="flex items-start">
            <span className="text-green-500 text-2xl mr-3">✔</span>
            <span>Trainiere täglich für mindestens 30 Minuten für beste Ergebnisse</span>
          </li>
          <li className="flex items-start">
            <span className="text-green-500 text-2xl mr-3">✔</span>
            <span>Wiederhole schwierige Themen mehrfach</span>
          </li>
          <li className="flex items-start">
            <span className="text-green-500 text-2xl mr-3">✔</span>
            <span>Nutze die Video-Links zur Vertiefung</span>
          </li>
          <li className="flex items-start">
            <span className="text-green-500 text-2xl mr-3">✔</span>
            <span>Schreibe dir Notizen während des Lernens</span>
          </li>
          <li className="flex items-start">
            <span className="text-green-500 text-2xl mr-3">✔</span>
            <span>Lerne mit Freunden für bessere Motivation</span>
          </li>
        </ul>
      </div>
    </div>
  );
}