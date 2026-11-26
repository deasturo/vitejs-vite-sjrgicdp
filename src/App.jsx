import { useRef, useState } from 'react';
import { Check, Minus, Plus, RotateCcw, Sprout, Trash2 } from 'lucide-react';

/*
  Warna aksen: ganti nilai ACCENT_NAME dengan salah satu dari
  "emerald" (Hijau Emerald), "indigo" (Ungu Indigo),
  "sky" (Biru Langit), atau "orange" (Oranye Hangat).
  Semua nama kelas ditulis lengkap agar terbaca oleh Tailwind.
*/
const ACCENT_NAME = 'orange';

const ACCENTS = {
  emerald: {
    iconText: 'text-emerald-300',
    iconBg: 'bg-emerald-400/10',
    solid: 'bg-emerald-300 hover:bg-emerald-200 active:bg-emerald-400',
    inputFocus: 'focus:border-emerald-300/60 focus:ring-emerald-300/30',
    btnRing: 'focus-visible:ring-emerald-200',
    rowRing: 'focus-visible:after:ring-emerald-300/60',
    bar: 'bg-emerald-300',
    segOn: 'bg-emerald-300 text-slate-900',
    checkOn: 'border-emerald-300 bg-emerald-300',
    card: 'border-emerald-300/30 bg-emerald-400/10',
    doneBorder: 'border-emerald-300/40',
    countText: 'text-emerald-300',
    badge: 'bg-emerald-400/15 text-emerald-200',
  },
  indigo: {
    iconText: 'text-indigo-300',
    iconBg: 'bg-indigo-400/10',
    solid: 'bg-indigo-300 hover:bg-indigo-200 active:bg-indigo-400',
    inputFocus: 'focus:border-indigo-300/60 focus:ring-indigo-300/30',
    btnRing: 'focus-visible:ring-indigo-200',
    rowRing: 'focus-visible:after:ring-indigo-300/60',
    bar: 'bg-indigo-300',
    segOn: 'bg-indigo-300 text-slate-900',
    checkOn: 'border-indigo-300 bg-indigo-300',
    card: 'border-indigo-300/30 bg-indigo-400/10',
    doneBorder: 'border-indigo-300/40',
    countText: 'text-indigo-300',
    badge: 'bg-indigo-400/15 text-indigo-200',
  },
  sky: {
    iconText: 'text-sky-300',
    iconBg: 'bg-sky-400/10',
    solid: 'bg-sky-300 hover:bg-sky-200 active:bg-sky-400',
    inputFocus: 'focus:border-sky-300/60 focus:ring-sky-300/30',
    btnRing: 'focus-visible:ring-sky-200',
    rowRing: 'focus-visible:after:ring-sky-300/60',
    bar: 'bg-sky-300',
    segOn: 'bg-sky-300 text-slate-900',
    checkOn: 'border-sky-300 bg-sky-300',
    card: 'border-sky-300/30 bg-sky-400/10',
    doneBorder: 'border-sky-300/40',
    countText: 'text-sky-300',
    badge: 'bg-sky-400/15 text-sky-200',
  },
  orange: {
    iconText: 'text-orange-300',
    iconBg: 'bg-orange-400/10',
    solid: 'bg-orange-300 hover:bg-orange-200 active:bg-orange-400',
    inputFocus: 'focus:border-orange-300/60 focus:ring-orange-300/30',
    btnRing: 'focus-visible:ring-orange-200',
    rowRing: 'focus-visible:after:ring-orange-300/60',
    bar: 'bg-orange-300',
    segOn: 'bg-orange-300 text-slate-900',
    checkOn: 'border-orange-300 bg-orange-300',
    card: 'border-orange-300/30 bg-orange-400/10',
    doneBorder: 'border-orange-300/40',
    countText: 'text-orange-300',
    badge: 'bg-orange-400/15 text-orange-200',
  },
};

const accent = ACCENTS[ACCENT_NAME];

const FILTERS = [
  { key: 'all', label: 'Semua' },
  { key: 'active', label: 'Belum Selesai' },
  { key: 'done', label: 'Selesai' },
];

const INITIAL_HABITS = [
  { id: 1, text: 'Minum air', target: 8, count: 0 },
  { id: 2, text: 'Jalan kaki 20 menit', target: 1, count: 0 },
];

const isDone = (h) => h.count >= h.target;

// Mengembalikan { value } jika valid, atau { error } jika tidak.
// Kolom target yang kosong dianggap 1x.
const parseTarget = (raw) => {
  const t = raw.trim();
  if (t === '') return { value: 1 };
  if (!/^\d+$/.test(t)) return { error: 'Target harus bilangan bulat 1–99.' };
  const n = Number(t);
  if (n < 1 || n > 99) return { error: 'Target harus bilangan bulat 1–99.' };
  return { value: n };
};

export default function App() {
  const [habits, setHabits] = useState(INITIAL_HABITS);
  const [text, setText] = useState('');
  const [targetText, setTargetText] = useState('');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const nextId = useRef(INITIAL_HABITS.length + 1);

  // Ringkasan dihitung dari total hitungan (bukan jumlah kebiasaan)
  const total = habits.length;
  const totalUnits = habits.reduce((sum, h) => sum + h.target, 0);
  const doneUnits = habits.reduce(
    (sum, h) => sum + Math.min(h.count, h.target),
    0
  );
  const doneHabits = habits.filter(isDone).length;
  const percent =
    totalUnits === 0 ? 0 : Math.round((doneUnits / totalUnits) * 100);
  const allDone = total > 0 && doneHabits === total;
  const noneCounted = habits.every((h) => h.count === 0);

  const visibleHabits = habits.filter((h) =>
    filter === 'done' ? isDone(h) : filter === 'active' ? !isDone(h) : true
  );

  const addHabit = (e) => {
    e.preventDefault(); // form menangani klik "Tambah" dan tombol Enter
    const clean = text.trim();

    if (!clean) {
      setError('Tulis nama kebiasaan dulu.');
      return;
    }

    const parsed = parseTarget(targetText);
    if (parsed.error) {
      setError(parsed.error);
      return;
    }

    setHabits((prev) => [
      ...prev,
      { id: nextId.current++, text: clean, target: parsed.value, count: 0 },
    ]);
    setText('');
    setTargetText('');
    setError('');
  };

  // Untuk kebiasaan 1x: ketuk baris untuk mencentang / membatalkan
  const toggleOnce = (id) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id ? { ...h, count: isDone(h) ? 0 : h.target } : h
      )
    );
  };

  // Untuk kebiasaan dengan target lebih dari 1: tombol − dan +
  const changeCount = (id, delta) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id
          ? { ...h, count: Math.min(h.target, Math.max(0, h.count + delta)) }
          : h
      )
    );
  };

  const deleteHabit = (id) => {
    setHabits((prev) => prev.filter((h) => h.id !== id));
  };

  // Kosongkan semua hitungan tanpa menghapus daftar kebiasaan
  const resetToday = () => {
    setHabits((prev) => prev.map((h) => ({ ...h, count: 0 })));
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#0f1420] text-slate-100">
      {/* Animasi kecil: angka hitungan "membal" sesaat setiap kali berubah */}
      <style>{`@keyframes habit-pop{0%{transform:scale(1)}40%{transform:scale(1.3)}100%{transform:scale(1)}}`}</style>

      <main className="mx-auto w-full max-w-xl px-4 py-8 sm:py-16">
        {/* Judul */}
        <header className="mb-6 flex items-start gap-3 sm:mb-8">
          <span
            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl sm:mt-1 sm:h-11 sm:w-11 ${accent.iconBg} ${accent.iconText}`}
          >
            <Sprout size={24} aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h1 className="break-words text-2xl font-bold tracking-tight sm:text-4xl">
              Habit Tracker
            </h1>
            <p className="mt-1 break-words text-sm text-slate-400 sm:text-base">
              Catat dan centang rutinitas harianmu.
            </p>
          </div>
        </header>

        {/* Form tambah kebiasaan: atas-bawah di HP, sejajar di layar lebar */}
        <form onSubmit={addHabit} noValidate className="mb-2">
          <div className="flex flex-col gap-2 sm:flex-row">
            <label htmlFor="habit-input" className="sr-only">
              Nama kebiasaan baru
            </label>
            <input
              id="habit-input"
              type="text"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (error) setError('');
              }}
              placeholder="Contoh: Baca buku"
              aria-invalid={error ? 'true' : 'false'}
              aria-describedby={error ? 'habit-error' : undefined}
              className={`w-full min-w-0 rounded-xl border bg-[#182033] px-4 py-3 text-base text-slate-100 placeholder-slate-500 outline-none transition focus:ring-2 sm:flex-1 ${
                error
                  ? 'border-rose-400/70 focus:ring-rose-400/40'
                  : `border-slate-700/60 ${accent.inputFocus}`
              }`}
            />

            {/* Di HP: target dan tombol sebaris di bawah nama. Di layar lebar: sebaris penuh. */}
            <div className="flex gap-2 sm:contents">
              <label htmlFor="habit-target" className="sr-only">
                Target harian (kali)
              </label>
              <input
                id="habit-target"
                type="number"
                inputMode="numeric"
                min={1}
                max={99}
                value={targetText}
                onChange={(e) => {
                  setTargetText(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Target"
                aria-invalid={error ? 'true' : 'false'}
                className={`w-28 shrink-0 rounded-xl border bg-[#182033] px-3 py-3 text-base text-slate-100 placeholder-slate-500 outline-none transition focus:ring-2 sm:w-24 ${
                  error
                    ? 'border-rose-400/70 focus:ring-rose-400/40'
                    : `border-slate-700/60 ${accent.inputFocus}`
                }`}
              />
              <button
                type="submit"
                className={`flex flex-1 shrink-0 touch-manipulation items-center justify-center gap-1.5 rounded-xl px-5 py-3 text-base font-semibold text-slate-900 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0f1420] sm:flex-none ${accent.solid} ${accent.btnRing}`}
              >
                <Plus size={18} aria-hidden="true" />
                Tambah
              </button>
            </div>
          </div>
          <p
            id="habit-error"
            role="alert"
            className="mt-2 min-h-[1.25rem] break-words text-sm text-rose-300"
          >
            {error}
          </p>
        </form>

        {/* Progress hari ini */}
        <section aria-label="Progress hari ini" className="mb-4">
          <p className="mb-2 text-sm text-slate-400">
            {doneUnits} dari {totalUnits} hitungan • {percent}%
          </p>
          <div
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={percent}
            aria-label="Capaian kebiasaan hari ini"
            className="h-2.5 w-full overflow-hidden rounded-full bg-[#182033]"
          >
            <div
              className={`h-full rounded-full transition-all duration-300 ${accent.bar}`}
              style={{ width: `${percent}%` }}
            />
          </div>
          {total > 0 && (
            <p className="mt-2 text-xs text-slate-500">
              {doneHabits} dari {total} kebiasaan selesai
            </p>
          )}
        </section>

        {/* Filter daftar */}
        {total > 0 && (
          <div
            role="group"
            aria-label="Filter kebiasaan"
            className="mb-3 grid grid-cols-3 gap-1 rounded-xl bg-[#182033] p-1"
          >
            {FILTERS.map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={filter === key}
                className={`min-h-[2.75rem] touch-manipulation rounded-lg px-2 py-2 text-center text-sm font-medium leading-tight transition focus:outline-none focus-visible:ring-2 focus-visible:ring-inset ${
                  accent.btnRing
                } ${
                  filter === key
                    ? accent.segOn
                    : 'text-slate-400 hover:bg-white/5 hover:text-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Daftar kebiasaan */}
        {total === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-700 px-4 py-10 text-center">
            <p className="text-slate-300">Daftarmu masih kosong.</p>
            <p className="mt-1 text-sm text-slate-500">
              Yuk, tambahkan satu kebiasaan kecil untuk memulai hari ini.
            </p>
          </div>
        ) : visibleHabits.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-700 px-4 py-8 text-center">
            <p className="text-slate-300">
              {filter === 'done'
                ? 'Belum ada kebiasaan yang selesai.'
                : 'Semua kebiasaan sudah selesai.'}
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            {visibleHabits.map((habit) => {
              const done = isDone(habit);

              // Kebiasaan 1x: seluruh baris bisa diketuk untuk mencentang
              if (habit.target === 1) {
                return (
                  <li
                    key={habit.id}
                    className={`relative flex items-center gap-1 rounded-xl border bg-[#182033] pr-1.5 transition ${
                      done
                        ? accent.doneBorder
                        : 'border-slate-700/50 hover:border-slate-600'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleOnce(habit.id)}
                      aria-pressed={done}
                      className={`flex min-h-[3.25rem] min-w-0 flex-1 cursor-pointer touch-manipulation items-center gap-3 px-4 py-3 text-left focus:outline-none after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:after:ring-2 ${accent.rowRing}`}
                    >
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition ${
                          done
                            ? `${accent.checkOn} text-slate-900`
                            : 'border-slate-500 text-transparent'
                        }`}
                      >
                        <Check size={16} strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span
                        className={`min-w-0 flex-1 break-words leading-snug transition ${
                          done
                            ? 'text-slate-500 line-through'
                            : 'text-slate-100'
                        }`}
                      >
                        {habit.text}
                      </span>
                    </button>

                    {/* Hapus berada di atas area klik baris (z-10) sehingga tidak memicu centang */}
                    <button
                      type="button"
                      onClick={() => deleteHabit(habit.id)}
                      aria-label={`Hapus kebiasaan: ${habit.text}`}
                      className="relative z-10 flex h-11 w-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-400/10 hover:text-rose-300 active:bg-rose-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/60"
                    >
                      <Trash2 size={20} aria-hidden="true" />
                    </button>
                  </li>
                );
              }

              // Kebiasaan dengan target lebih dari 1: kapsul counter − 3/8 +
              const progress = Math.round(
                (Math.min(habit.count, habit.target) / habit.target) * 100
              );
              const remaining = habit.target - habit.count;
              const numeratorColor =
                habit.count === 0
                  ? 'text-slate-500'
                  : `${accent.countText} ${done ? 'font-bold' : ''}`;

              return (
                <li
                  key={habit.id}
                  className={`relative overflow-hidden rounded-xl border bg-[#182033] transition ${
                    done
                      ? accent.doneBorder
                      : 'border-slate-700/50 hover:border-slate-600'
                  }`}
                >
                  {/*
                    HP: baris 1 = centang + nama + hapus, baris 2 = status + kapsul (rata kanan).
                    Layar lebar (sm ke atas): semuanya satu baris.
                    Nama selalu punya kolom sendiri (minmax(0,1fr)) sehingga tidak menabrak kapsul.
                  */}
                  <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 px-4 pb-4 pt-2.5 sm:grid-cols-[auto_minmax(0,1fr)_auto_auto]">
                    <span
                      aria-hidden="true"
                      className={`col-start-1 row-start-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition ${
                        done
                          ? `${accent.checkOn} text-slate-900`
                          : 'border-slate-500 text-transparent'
                      }`}
                    >
                      <Check size={16} strokeWidth={3} />
                    </span>

                    <p
                      className={`col-start-2 row-start-1 min-w-0 break-words leading-snug transition ${
                        done ? 'text-slate-500 line-through' : 'text-slate-100'
                      }`}
                    >
                      {habit.text}
                    </p>

                    <button
                      type="button"
                      onClick={() => deleteHabit(habit.id)}
                      aria-label={`Hapus kebiasaan: ${habit.text}`}
                      className="col-start-3 row-start-1 -mr-2 flex h-11 w-11 shrink-0 cursor-pointer touch-manipulation items-center justify-center rounded-lg text-slate-400 transition hover:bg-rose-400/10 hover:text-rose-300 active:bg-rose-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-300/60 sm:col-start-4"
                    >
                      <Trash2 size={20} aria-hidden="true" />
                    </button>

                    <div className="col-span-2 col-start-2 row-start-2 flex items-center justify-between gap-2 sm:col-span-1 sm:col-start-3 sm:row-start-1">
                      {/* Status: "Sisa Nx" atau lencana "Tuntas" (lebar tetap agar tidak bergeser) */}
                      <div className="flex min-w-[5rem] items-center">
                        {done ? (
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${accent.badge}`}
                          >
                            <Check
                              size={14}
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                            Tuntas
                          </span>
                        ) : (
                          <span className="text-sm text-slate-500">
                            Sisa {remaining}x
                          </span>
                        )}
                      </div>

                      {/* Kapsul counter */}
                      <div
                        role="group"
                        aria-label={`Hitungan ${habit.text}`}
                        className={`inline-flex shrink-0 items-center rounded-full border bg-[#0f1420]/70 p-0.5 transition ${
                          done ? accent.doneBorder : 'border-slate-700/70'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => changeCount(habit.id, -1)}
                          disabled={habit.count <= 0}
                          aria-label={`Kurangi hitungan ${habit.text}`}
                          className={`flex h-11 w-11 select-none touch-manipulation items-center justify-center rounded-full text-slate-200 transition duration-100 focus:outline-none focus-visible:ring-2 enabled:hover:bg-white/10 enabled:active:scale-90 enabled:active:bg-white/15 disabled:cursor-not-allowed disabled:opacity-30 ${accent.btnRing}`}
                        >
                          <Minus size={18} aria-hidden="true" />
                        </button>

                        <div
                          aria-hidden="true"
                          className="min-w-[3.25rem] px-1 text-center text-base font-semibold tabular-nums"
                        >
                          <span
                            key={habit.count}
                            className={`inline-block animate-[habit-pop_0.2s_ease-out] motion-reduce:animate-none ${numeratorColor}`}
                          >
                            {habit.count}
                          </span>
                          <span className="text-slate-500">
                            /{habit.target}
                          </span>
                        </div>
                        <span className="sr-only" aria-live="polite">
                          {habit.count} dari {habit.target} kali
                        </span>

                        <button
                          type="button"
                          onClick={() => changeCount(habit.id, 1)}
                          disabled={habit.count >= habit.target}
                          aria-label={`Tambah hitungan ${habit.text}`}
                          className={`flex h-11 w-11 select-none touch-manipulation items-center justify-center rounded-full text-slate-900 transition duration-100 focus:outline-none focus-visible:ring-2 enabled:active:scale-90 disabled:cursor-not-allowed disabled:opacity-30 ${accent.solid} ${accent.btnRing}`}
                        >
                          <Plus size={18} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Garis tipis progres di dasar baris */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1 bg-slate-700/40"
                  >
                    <div
                      className={`h-full rounded-r-full transition-all duration-300 ${accent.bar}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* Kartu apresiasi: muncul otomatis saat semua kebiasaan mencapai target */}
        {allDone && (
          <div
            role="status"
            aria-live="polite"
            className={`mt-4 rounded-xl border px-4 py-4 text-center ${accent.card}`}
          >
            <p className="break-words text-lg font-semibold text-slate-100">
              Target hari ini tuntas! 🎉
            </p>
          </div>
        )}

        {/* Reset: hanya mengosongkan hitungan, daftar dan target tetap utuh */}
        {total > 0 && (
          <div className="mt-4 flex sm:justify-end">
            <button
              type="button"
              onClick={resetToday}
              disabled={noneCounted}
              className={`flex w-full touch-manipulation items-center justify-center gap-2 rounded-xl border border-slate-700 px-4 py-3 text-base font-medium text-slate-300 transition hover:border-slate-500 hover:text-slate-100 focus:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-slate-700 disabled:hover:text-slate-300 sm:w-auto ${accent.btnRing}`}
            >
              <RotateCcw size={18} aria-hidden="true" />
              Reset Hari Ini
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
