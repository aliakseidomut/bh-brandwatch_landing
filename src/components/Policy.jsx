import React from "react";

export default function Policy({ dialogRef, onClose }) {
  return (
    <dialog
      id="policy"
      ref={dialogRef}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          const rect = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
          )
            onClose();
        }
      }}
    >
      <button className="dialog-close" aria-label="Закрыть" onClick={onClose}>
        {"×"}
      </button>
      <p className="eyebrow">{"IRISBRAND AI"}</p>
      <h2>{"Конфиденциальность демоверсии"}</h2>
      <p>
        {
          "Эта версия сайта показывает интерфейс и возможности будущей формы заявки. Введённые имя, email и сфера бизнеса не передаются на сервер, не сохраняются в браузере и не отправляются третьим лицам."
        }
      </p>
      <p>
        {
          "На странице нет аналитических трекеров и рекламных cookies. Шрифт загружается с сайта. Хостинг может обрабатывать технические данные запросов для доставки страницы."
        }
      </p>
      <p>
        {
          "Перед подключением реального приёма заявок здесь появится политика с данными оператора, целями обработки, сроками хранения и контактами для обращений."
        }
      </p>
      <button className="button" data-close-policy={true} onClick={onClose}>
        {"Понятно"}
      </button>
    </dialog>
  );
}
