export default function Register() {
  return (
    <div className="form-account" id="formAccount">
      <form className="form-div" id="formDiv">
        <input id="name" type="text" placeholder="Ник" />
        <input id="password" type="password" placeholder="Пароль" />
        <input id="passwordAuth" type="password" placeholder="Подтверждение пароля" />
        <div className="checkboxes">
          <label htmlFor="profileimg">Фото профиля</label>
          <input type="file" accept="image/*" id="profileimg" />
        </div>
        <input type="email" id="eMail" placeholder="Электронная почта" />
        <div className="checkboxes">
          <input type="checkbox" id="remember" />
          <label htmlFor="remember">Запомнить меня</label>
        </div>
        <div className="checkboxes">
          <input type="checkbox" id="ageVerification" required />
          <label htmlFor="ageVerification">Нажимая на эту кнопку вы подтверждаете что вам исполнилось 18 лет</label>
        </div>
        <div className="checkboxes">
          <input type="checkbox" id="politicalAgree" required />
          <label htmlFor="politicalAgree">Вы согласны с политикой <a href="https://max.ru">конфиденциальности</a></label>
        </div>
        <button type="submit">Зарегистрироваться</button>
      </form>
    </div>
  );
}