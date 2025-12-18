import React, { useState } from 'react';
import {
  ChevronLeft,
  CheckCircle,
  AlertCircle,
  Loader
} from 'lucide-react';
import api from '../api/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

const renderBullets = (text) => {
  if (!text) return null;

  // Split sections by headings or double line breaks
  const sections = text.split(/\n\s*\n/);

  return sections.map((section, idx) => {
    const lines = section.split("\n").filter(Boolean);

    if (lines.length === 0) return null;

    const title = lines[0];
    const points = lines.slice(1);

    return (
      <div key={idx} className="mb-4">
        <h3 className="font-semibold text-lg mb-2">
          {title.replace("**", "").replace("**", "")}
        </h3>

        <ul className="list-disc list-inside space-y-1 text-gray-700 dark:text-gray-300">
          {points.map((line, i) =>
            line.startsWith("-") || line.startsWith("•") ? (
              <li key={i}>
                {line.replace(/^[-•]\s*/, "")}
              </li>
            ) : null
          )}
        </ul>
      </div>
    );
  });
};


const SymptomChecker = ({ onBack }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [formData, setFormData] = useState({
    primarySymptom: '',
    duration: '',
    severity: '',
    age: '',
    gender: '',
    additionalSymptoms: '',
    lifestyle: {
      sleep: '',
      stress: '',
      exercise: ''
    }
  });

  const totalSteps = 4;

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await api.analyzeSymptoms(formData);
      setResult(response);
    } catch (error) {
      alert('Analysis failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  /* ================= RESULTS ================= */
  if (result) {
    return (
      <div
        className="
          min-h-screen p-4
          bg-gradient-to-br
          from-teal-100 via-indigo-100 to-emerald-100
          dark:from-slate-900 dark:via-slate-950 dark:to-black
        "
      >
        <div className="max-w-4xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center gap-2 mb-6 text-gray-600 dark:text-gray-400 hover:text-gray-900"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Dashboard
          </button>

          <Card className="animate-scale-in">
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
              <h1 className="text-3xl font-bold">
                Analysis Complete
              </h1>
            </div>

            <div className="space-y-6">
              {/* Condition */}
              {/* Condition */}
<Card className="border-l-4 border-indigo-500 dark:border-indigo-400">
  <h2 className="text-xl font-bold mb-2">
    Possible Condition
  </h2>

  {/* Friendly summary line */}
  <p className="mb-4 text-lg text-gray-700 dark:text-gray-300">
    Based on what you shared, here’s a clear summary of your condition:
  </p>

  {/* Bullet-point rendering */}
  <div className="text-gray-700 dark:text-gray-300">
    {renderBullets(result.analysis)}
  </div>
</Card>


              {/* Risk */}
              <Card className="border-l-4 border-amber-500 dark:border-amber-400">
                <h2 className="text-xl font-bold mb-2">
                  Risk Level
                </h2>
                <p className="text-lg text-gray-700 dark:text-gray-300">
                  {result.riskLevel || 'Low to Moderate'}
                </p>
              </Card>

              {/* Medicines */}
              {result.medicines?.length > 0 && (
                <Card className="border-l-4 border-emerald-500 dark:border-emerald-400">
                  <h2 className="text-xl font-bold mb-4">
                    Suggested Medicines
                  </h2>
                  <div className="space-y-3">
                    {result.medicines.map((med, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-white/70 dark:bg-slate-800"
                      >
                        <h3 className="font-semibold">
                          {med.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          {med.usage}
                        </p>
                        {med.warning && (
                          <p className="text-rose-500 text-sm mt-2">
                            ⚠️ {med.warning}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>
              )}

              {/* Warning */}
              <Card className="border-l-4 border-rose-500 dark:border-rose-400">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-rose-600 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">
                      Important Notice
                    </h3>
                    <p className="text-sm text-gray-700 dark:text-gray-400">
                      This is NOT a medical diagnosis. Please consult a qualified
                      healthcare professional for proper advice.
                    </p>
                  </div>
                </div>
              </Card>

              <Button
                onClick={() => {
                  setResult(null);
                  setStep(1);
                }}
                className="w-full"
              >
                Start New Analysis
              </Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  /* ================= FORM ================= */
  return (
    <div
      className="
        min-h-screen p-4
        bg-gradient-to-br
        from-teal-100 via-indigo-100 to-emerald-100
        dark:from-slate-900 dark:via-slate-950 dark:to-black
      "
    >
      <div className="max-w-2xl mx-auto">
        <button
          onClick={onBack}
          className="flex items-center gap-2 mb-6 text-gray-600 dark:text-gray-400 hover:text-gray-900"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Dashboard
        </button>

        <Card>
          <h1 className="text-3xl font-bold mb-6">
            Symptom Checker
          </h1>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between mb-2 text-sm">
              <span>Step {step} of {totalSteps}</span>
              <span>{Math.round((step / totalSteps) * 100)}%</span>
            </div>
            <div className="h-2 rounded-full bg-gray-200 dark:bg-slate-800">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          {/* Steps */}
          <div key={step} className="space-y-6 animate-fade-slide">
            {step === 1 && (
              <>
                <input
                  type="text"
                  value={formData.primarySymptom}
                  onChange={(e) =>
                    setFormData({ ...formData, primarySymptom: e.target.value })
                  }
                  placeholder="Primary symptom (e.g. Headache)"
                  className="input"
                />

                <select
                  value={formData.duration}
                  onChange={(e) =>
                    setFormData({ ...formData, duration: e.target.value })
                  }
                  className="input"
                >
                  <option value="">Symptom duration</option>
                  <option value="less-than-1-day">Less than 1 day</option>
                  <option value="1-3-days">1–3 days</option>
                  <option value="4-7-days">4–7 days</option>
                  <option value="1-2-weeks">1–2 weeks</option>
                  <option value="more-than-2-weeks">More than 2 weeks</option>
                </select>

                <div className="grid grid-cols-3 gap-3">
                  {['mild', 'moderate', 'severe'].map((level) => (
                    <button
                      key={level}
                      onClick={() =>
                        setFormData({ ...formData, severity: level })
                      }
                      className={`
                        py-3 rounded-xl border-2 font-medium transition
                        ${formData.severity === level
                          ? 'border-teal-500 bg-teal-50 dark:bg-teal-900/30'
                          : 'border-gray-300 dark:border-slate-700'}
                      `}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) =>
                    setFormData({ ...formData, age: e.target.value })
                  }
                  placeholder="Age"
                  className="input"
                />

                <select
                  value={formData.gender}
                  onChange={(e) =>
                    setFormData({ ...formData, gender: e.target.value })
                  }
                  className="input"
                >
                  <option value="">Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </>
            )}

            {step === 3 && (
              <textarea
                value={formData.additionalSymptoms}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    additionalSymptoms: e.target.value
                  })
                }
                placeholder="Additional symptoms (optional)"
                className="input h-32"
              />
            )}

            {step === 4 && (
              <>
                <input
                  type="number"
                  value={formData.lifestyle.sleep}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      lifestyle: { ...formData.lifestyle, sleep: e.target.value }
                    })
                  }
                  placeholder="Sleep hours per night"
                  className="input"
                />

                <select
                  value={formData.lifestyle.stress}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      lifestyle: { ...formData.lifestyle, stress: e.target.value }
                    })
                  }
                  className="input"
                >
                  <option value="">Stress level</option>
                  <option value="low">Low</option>
                  <option value="moderate">Moderate</option>
                  <option value="high">High</option>
                </select>

                <select
                  value={formData.lifestyle.exercise}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      lifestyle: { ...formData.lifestyle, exercise: e.target.value }
                    })
                  }
                  className="input"
                >
                  <option value="">Exercise frequency</option>
                  <option value="daily">Daily</option>
                  <option value="3-5-times">3–5 times/week</option>
                  <option value="1-2-times">1–2 times/week</option>
                  <option value="rarely">Rarely</option>
                </select>
              </>
            )}
          </div>

          {/* Navigation */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <Button
                className="flex-1 bg-transparent border border-gray-300 dark:border-slate-700 text-gray-700 dark:text-gray-300"
                onClick={() => setStep(step - 1)}
              >
                Previous
              </Button>
            )}

            {step < totalSteps ? (
              <Button
                className="flex-1"
                onClick={() => setStep(step + 1)}
              >
                Next
              </Button>
            ) : (
              <Button
                className="flex-1"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader className="w-5 h-5 animate-spin" />
                    Analyzing...
                  </span>
                ) : (
                  'Analyze Symptoms'
                )}
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SymptomChecker;
