import { useState, useEffect } from 'react';

export default function LernApp() {
  const faecher = [
    "Mathematik",
    "Deutsch",
    "Englisch",
    "Physik",
    "Chemie",
  ];

  const videos = {
    Mathematik: [
      {
        titel: "Bruchrechnen einfach erklärt",
        link: "https://www.youtube.com/watch?v=6R8zNQxq1bI",
      },
      {
        titel: "Lineare Gleichungen",
        link: "https://www.youtube.com/watch?v=q8Q8lZ0dF5w",
      },
    ],
    Deutsch: [
      {
        titel: "Gedichtanalyse lernen",
        link: "https://www.youtube.com/watch?v=Z3Xb2J7wXb8",
      },
    ],
    Englisch: [
      {
        titel: "Simple Present erklärt",
        link: "https://www.youtube.com/watch?v=f4K4t0M6K6s",
      },
    ],
    Physik: [
      {
        titel: "Elektrizität Grundlagen",
        link: "https://www.youtube.com/watch?v=9Q7c9QwXx8s",
      },
    ],
    Chemie: [
      {
        titel: "Das Periodensystem erklärt",
        link: "https://www.youtube.com/watch?v=0RRVV4Diomg",
      },
    ],
  };

  // State für Klasse
  const [selectedClass, setSelectedClass] = useState<string>("5");

  // State für Noten
  const [noten, setNoten] = useState<{ [key: string]: number[] }>({});
  const [inputFach, setInputFach] = useState<string>("");
  const [inputNote, setInputNote] = useState<string>("");
  const [error, setError] = useState<string>("");

  // Daten aus localStorage laden beim Start
  useEffect(() => {
    const savedNoten = localStorage.getItem("noten");
    const savedClass = localStorage.getItem("selectedClass");

    if (savedNoten) setNoten(JSON.parse(savedNoten));
    if (savedClass) setSelectedClass(savedClass);
  }, []);

  // Noten in localStorage speichern bei Änderung
  useEffect(() => {
    localStorage.setItem("noten", JSON.stringify(noten));
  }, [noten]);

  // Klasse in localStorage speichern bei Änderung
  useEffect(() => {
    localStorage.setItem("selectedClass", selectedClass);
  }, [selectedClass]);

  // Note hinzufügen
  const addGrade = () => {
    setError("");

    if (!inputFach.trim()) {
      setError("Bitte Fach eingeben");
      return;
    }

    const note = parseFloat(inputNote);
    if (isNaN(note) || note < 1 || note > 6) {
      setError("Note muss zwischen 1 und 6 liegen");
      return;
    }

    setNoten((prev) => ({
      ...prev,
      [inputFach]: [...(prev[inputFach] || []), note],
    }));

    setInputFach("");
    setInputNote("");
  };

  // Durchschnitt berechnen
  const calculateAverage = (): string => {
    const allGrades = Object.values(noten).flat();
    if (allGrades.length === 0) return "—";

    const sum = allGrades.reduce((a, b) => a + b, 0);
    const avg = (sum / allGrades.length).toFixed(2);
    return avg;
  };

  // Note löschen
  const deleteGrade = (fach: string, index: number) => {
    setNoten((prev) => ({
      ...prev,
      [fach]: prev[fach].filter((_, i) => i !== index),
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl shadow-xl p-6 md:p-8 mb-8 text-white">
          <h1 className="text-3xl md:text-4xl font-bold mb-3 text-center">
            Bayern LernApp Realschule
          </h1>
          <p className="text-blue-100 text-center text-base md:text-lg">
            Lernplattform mit Notenverwaltung, Erklärvideos und Auswahl nach Klasse.
          </p>
        </div>

        {/* Control Panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
          {/* Klasse wählen */}
          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">Klasse wählen</h2>
            <select
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="w-full border-2 border-gray-300 rounded-2xl p-3 text-lg focus:border-blue-600 focus:outline-none"
            >
              <option value="5">5. Klasse</option>
              <option value="6">6. Klasse</option>
              <option value="7">7. Klasse</option>
              <option value="8">8. Klasse</option>
              <option value="9">9. Klasse</option>
              <option value="10">10. Klasse</option>
            </select>
            <p className="text-gray-500 text-sm mt-2">
              Aktive Klasse: <span className="font-semibold">{selectedClass}. Klasse</span>
            </p>
          </div>

          {/* Noten eintragen */}
          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">Noten eintragen</h2>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Fach (z.B. Mathe)"
                value={inputFach}
                onChange={(e) => setInputFach(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-2xl p-3 focus:border-blue-600 focus:outline-none"
              />
              <input
                type="number"
                placeholder="Note (1-6)"
                value={inputNote}
                onChange={(e) => setInputNote(e.target.value)}
                min="1"
                max="6"
                step="0.1"
                className="w-full border-2 border-gray-300 rounded-2xl p-3 focus:border-blue-600 focus:outline-none"
              />
              {error && <p className="text-red-500 text-sm font-semibold">{error}</p>}
              <button
                onClick={addGrade}
                className="w-full bg-blue-600 text-white font-semibold rounded-2xl p-3 hover:bg-blue-700 active:scale-95 transition"
              >
                ✓ Speichern
              </button>
            </div>
          </div>

          {/* Durchschnitt */}
          <div className="bg-white rounded-3xl shadow-lg p-6">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">Dein Durchschnitt</h2>
            <div className="text-5xl md:text-6xl font-bold text-blue-600 text-center mt-8">
              {calculateAverage()}
            </div>
            <p className="text-gray-500 text-center text-sm mt-4">
              ({Object.values(noten).flat().length} Noten)
            </p>
          </div>
        </div>

        {/* Noten Übersicht */}
        {Object.values(noten).flat().length > 0 && (
          <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 mb-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">Deine Noten</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(noten).map(([fach, notenliste]) => (
                <div key={fach} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-4 border-l-4 border-blue-600">
                  <h3 className="font-semibold text-lg mb-3">{fach}</h3>
                  <div className="space-y-2">
                    {notenliste.map((note, idx) => (
                      <div
                        key={idx}
                        className="bg-white rounded-xl p-2 flex justify-between items-center"
                      >
                        <span className="text-lg font-semibold">{note.toFixed(1)}</span>
                        <button
                          onClick={() => deleteGrade(fach, idx)}
                          className="text-red-500 hover:text-red-700 font-bold"
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 pt-3 border-t">
                    <p className="text-sm text-gray-600">
                      Ø: <span className="font-bold text-blue-600">
                        {(notenliste.reduce((a, b) => a + b, 0) / notenliste.length).toFixed(2)}
                      </span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hauptfächer & Videos */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Hauptfächer</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {faecher.map((fach) => (
              <div
                key={fach}
                className="border-2 border-gray-200 rounded-3xl p-6 hover:shadow-xl hover:border-blue-400 transition bg-gray-50"
              >
                <h3 className="text-xl md:text-2xl font-semibold mb-4">{fach}</h3>

                <div className="space-y-3 mb-5">
                  {videos[fach]?.map((video, index) => (
                    <a
                      key={index}
                      href={video.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block bg-red-500 text-white rounded-2xl p-3 hover:bg-red-600 active:scale-95 transition text-sm md:text-base"
                    >
                      ▶ {video.titel}
                    </a>
                  ))}
                </div>

                <button className="w-full bg-indigo-600 text-white rounded-2xl p-3 hover:bg-indigo-700 active:scale-95 transition font-semibold">
                  📚 Buchinhalte öffnen
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Funktionen */}
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-3xl shadow-xl p-6 md:p-8 border-2 border-indigo-200">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Funktionen der App</h2>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-base md:text-lg text-gray-700">
            <li className="flex items-center"><span className="text-green-500 text-2xl mr-3">✔</span> Klassenwahl von 5 bis 10</li>
            <li className="flex items-center"><span className="text-green-500 text-2xl mr-3">✔</span> Notenverwaltung für alle Fächer</li>
            <li className="flex items-center"><span className="text-green-500 text-2xl mr-3">✔</span> Automatische Durchschnittsberechnung</li>
            <li className="flex items-center"><span className="text-green-500 text-2xl mr-3">✔</span> Erklärvideos zu jedem Thema</li>
            <li className="flex items-center"><span className="text-green-500 text-2xl mr-3">✔</span> Daten speichern sich lokal</li>
            <li className="flex items-center"><span className="text-green-500 text-2xl mr-3">✔</span> Funktioniert auf Handy & Tablet</li>
            <li className="flex items-center"><span className="text-green-500 text-2xl mr-3">✔</span> Moderne Oberfläche</li>
            <li className="flex items-center"><span className="text-green-500 text-2xl mr-3">✔</span> Für Realschule Bayern optimiert</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
