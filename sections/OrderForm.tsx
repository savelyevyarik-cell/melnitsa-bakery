'use client';

import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { DUR, EASE_MILL } from '@/lib/motion';
import { BUSINESS } from '@/lib/data';

/**
 * Заявка на торт.
 *
 * Отправка намеренно не реализована — у проекта нет бэкенда и почтового
 * канала заказчика. Форма честно работает как заглушка: валидирует ввод,
 * показывает успех и сразу даёт телефон, чтобы человек не остался
 * с ощущением «отправил в никуда».
 *
 * Валидация: ошибка появляется только после первой попытки отправки
 * (не по каждому нажатию клавиши) и живёт рядом с полем.
 */

type Fields = {
  occasion: string;
  date: string;
  guests: string;
  name: string;
  phone: string;
  wishes: string;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = {
  occasion: '',
  date: '',
  guests: '',
  name: '',
  phone: '',
  wishes: '',
};

const OCCASIONS = [
  'День рождения',
  'Свадьба',
  'Юбилей',
  'Детский праздник',
  'Корпоратив',
  'Просто так',
];

function validate(v: Fields): Errors {
  const e: Errors = {};

  if (!v.occasion) e.occasion = 'Выберите повод — от него зависит декор';
  if (!v.name.trim()) e.name = 'Как к вам обращаться?';

  const digits = v.phone.replace(/\D/g, '');
  if (!digits) e.phone = 'Без телефона мы не сможем уточнить детали';
  else if (digits.length < 11) e.phone = 'Похоже, в номере не хватает цифр';

  if (!v.date) {
    e.date = 'Укажите дату — торты печём под дату';
  } else {
    const picked = new Date(v.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const min = new Date(today);
    min.setDate(min.getDate() + 2);
    if (picked < min) e.date = 'Нужно минимум два дня: закваска и декор не торопятся';
  }

  const g = Number(v.guests);
  if (!v.guests) e.guests = 'Сколько человек за столом?';
  else if (!Number.isFinite(g) || g < 1 || g > 300) e.guests = 'Ожидаем число от 1 до 300';

  return e;
}

/* Анимированная галочка: линия рисуется по длине */
function SuccessCheck() {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden>
      <motion.circle
        cx="32"
        cy="32"
        r="28"
        fill="none"
        stroke="var(--crust)"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8, ease: EASE_MILL }}
      />
      <motion.path
        d="M20 33 L28.5 42 L45 23"
        fill="none"
        stroke="var(--crust)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.5, ease: EASE_MILL, delay: 0.45 }}
      />
    </svg>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          role="alert"
          className="label mt-2 text-crust"
          initial={{ opacity: 0, y: -4, height: 0 }}
          animate={{ opacity: 1, y: 0, height: 'auto' }}
          exit={{ opacity: 0, y: -4, height: 0 }}
          transition={{ duration: DUR.micro, ease: EASE_MILL }}
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

const inputBase =
  'w-full min-h-[52px] rounded-crumb border bg-flour px-4 py-3 text-rye outline-none transition-colors duration-micro placeholder:text-rye/35 focus:border-crust';

export function OrderForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(false);

  const set = (key: keyof Fields, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
    // после первой отправки чиним ошибку по мере исправления
    if (submitted) setErrors(validate({ ...values, [key]: value }));
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      // фокус на первое проблемное поле — иначе на телефоне ошибку не видно
      const first = document.getElementById(`field-${Object.keys(found)[0]}`);
      first?.focus();
      return;
    }
    setDone(true);
  };

  const border = (k: keyof Fields) =>
    errors[k] ? 'border-crust' : 'border-rye/20';

  if (done) {
    return (
      <motion.div
        className="flex flex-col items-start gap-6 rounded-loaf border border-rye/15 bg-dough/40 p-8 md:p-12"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DUR.enter, ease: EASE_MILL }}
        role="status"
        aria-live="polite"
      >
        <SuccessCheck />
        <h3 className="t-sub">Заявка собрана</h3>
        <p className="max-w-md text-rye/85">
          Форма на сайте пока работает без отправки — это витрина, а не приёмная.
          Чтобы заказ точно встал в план, позвоните: обсудим начинку, декор и
          заберём дату.
        </p>
        <a
          href={BUSINESS.phone.href}
          data-cursor="Позвонить"
          className="price inline-flex min-h-[52px] items-center rounded-full bg-char px-7 text-dough transition-colors duration-micro hover:bg-crust"
        >
          {BUSINESS.phone.display}
        </a>
        <button
          type="button"
          onClick={() => {
            setValues(EMPTY);
            setErrors({});
            setSubmitted(false);
            setDone(false);
          }}
          className="label text-rye/60 underline-offset-4 transition-colors duration-micro hover:text-crust hover:underline"
        >
          Заполнить ещё раз
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-6 md:grid-cols-2">
      <div className="md:col-span-2">
        <label htmlFor="field-occasion" className="label text-rye/70">
          Повод
        </label>
        <select
          id="field-occasion"
          value={values.occasion}
          onChange={(e) => set('occasion', e.target.value)}
          aria-invalid={!!errors.occasion}
          aria-describedby={errors.occasion ? 'err-occasion' : undefined}
          className={`${inputBase} ${border('occasion')} mt-3 cursor-pointer`}
        >
          <option value="">Выберите повод</option>
          {OCCASIONS.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
        <FieldError id="err-occasion" message={errors.occasion} />
      </div>

      <div>
        <label htmlFor="field-date" className="label text-rye/70">
          Дата
        </label>
        <input
          id="field-date"
          type="date"
          value={values.date}
          onChange={(e) => set('date', e.target.value)}
          aria-invalid={!!errors.date}
          aria-describedby={errors.date ? 'err-date' : undefined}
          className={`${inputBase} ${border('date')} mt-3`}
        />
        <FieldError id="err-date" message={errors.date} />
      </div>

      <div>
        <label htmlFor="field-guests" className="label text-rye/70">
          Человек за столом
        </label>
        <input
          id="field-guests"
          type="number"
          inputMode="numeric"
          min={1}
          max={300}
          placeholder="Например, 12"
          value={values.guests}
          onChange={(e) => set('guests', e.target.value)}
          aria-invalid={!!errors.guests}
          aria-describedby={errors.guests ? 'err-guests' : undefined}
          className={`${inputBase} ${border('guests')} mt-3`}
        />
        <FieldError id="err-guests" message={errors.guests} />
      </div>

      <div>
        <label htmlFor="field-name" className="label text-rye/70">
          Имя
        </label>
        <input
          id="field-name"
          type="text"
          autoComplete="name"
          placeholder="Как к вам обращаться"
          value={values.name}
          onChange={(e) => set('name', e.target.value)}
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'err-name' : undefined}
          className={`${inputBase} ${border('name')} mt-3`}
        />
        <FieldError id="err-name" message={errors.name} />
      </div>

      <div>
        <label htmlFor="field-phone" className="label text-rye/70">
          Телефон
        </label>
        <input
          id="field-phone"
          type="tel"
          autoComplete="tel"
          placeholder="+7 (___) ___-__-__"
          value={values.phone}
          onChange={(e) => set('phone', e.target.value)}
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? 'err-phone' : undefined}
          className={`${inputBase} ${border('phone')} mt-3`}
        />
        <FieldError id="err-phone" message={errors.phone} />
      </div>

      <div className="md:col-span-2">
        <label htmlFor="field-wishes" className="label text-rye/70">
          Пожелания
        </label>
        <textarea
          id="field-wishes"
          rows={4}
          placeholder="Начинка, цвет, надпись, аллергии, любимый персонаж на прянике"
          value={values.wishes}
          onChange={(e) => set('wishes', e.target.value)}
          className={`${inputBase} ${border('wishes')} mt-3 resize-y`}
        />
        <p className="mt-2 text-[0.88rem] text-rye/55">
          Необязательно, но чем подробнее — тем ближе результат к тому, что вы
          представляли.
        </p>
      </div>

      <div className="md:col-span-2 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          data-cursor="Отправить"
          className="label min-h-[52px] rounded-full bg-char px-8 text-dough transition-colors duration-micro hover:bg-crust"
        >
          Отправить заявку
        </button>
        <p className="text-[0.88rem] text-rye/55">
          Форма пока без отправки — после проверки покажем телефон для брони даты.
        </p>
      </div>
    </form>
  );
}
