import logo from './dragonBankLogo.png';
import './App.css';

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

function Home() {
  return (
    <header className="App-header">
      <img src={logo} className="App-logo" alt="logo" />
      <p>Witamy w Dragon Bank</p>

      <Link to="/application/personalInformation">
        <button>Złóż wniosek</button>
      </Link>
    </header>
  );
}

function PersonalInformation() {
  return (

   <header className="App-header">
        <img src={logo} className="logo-top-right" alt="logo" />
        <h2>Dane osobowe</h2>

        <div className="form-grid">
            <div className="form-group">
                <label for="firstName">Imię:</label>
                <input type="text" maxLength={20} placeholder="Wpisz Imię..."  />
            </div>
            <div className="form-group">
                <label for="lastName">Nazwisko:</label>
                <input type="text" maxLength={20} placeholder="Wpisz Nazwisko..." />
            </div>
            <div className="form-group">
                <label for="PESELnumber">PESEL:</label>
                <input type="text" maxLength={11} placeholder="Wpisz numer PESEL..." />
            </div>
            <div className="form-group">
                <label for="citizenship">Obywatelstwo:</label>
                <select id="citizenship">
                    <option value="">Wybierz obywatelstwo</option>
                    <option value="pl">Polska</option>
                    <option value="ge">Niemcy</option>
                    <option value="uk">Wielka Brytania</option>
                    <option value="usa">USA</option>
                    <option value="inne">Inne</option>
                </select>
            </div>
            <div className="form-group">
                <label for="IDNumber">Numer dowodu osobistego:</label>
                <input type="text"  maxLength={9} placeholder="Wpisz Numer dowodu osobitego" />
            </div>
            <div className="form-group">
                <label for="IDExpirationDate">Data ważności dowodu osobistego:</label>
                <input type="date" placeholder="Wpisz date ważdności dowodu osobitego" />
            </div>
            <div className="form-group">
                <label htmlFor="maritalStatus">Stan cywilny:</label>
                <select id="maritalStatus">
                  <option value="">Wybierz stan cywilny</option>
                  <option value="single">Kawaler / Panna</option>
                  <option value="married">Żonaty / Zamężna</option>
                  <option value="divorced">Rozwiedziony / Rozwiedziona</option>
                  <option value="widowed">Wdowiec / Wdowa</option>
                </select>
            </div>
            <div className="form-group">
                <label for="householdMembers">Liczba osób na utrzymaniu:</label>
                <input type="number" min={1} max={10} placeholder="Wpisz liczbę..." />
            </div>
        </div>

        <Link to="/application/contactDetails">
            <button>Dalej</button>
        </Link>

    </header>
  );
}

function ContactDetails() {
  return (
    <header className="App-header">
        <img src={logo} className="logo-top-right" alt="logo" />
        <h2>Informacje kontaktowe</h2>
        <div className="form-grid">
            <div className="form-group">
                <label for="phoneNumber">Numer telefonu:</label>
                <input type="text" maxLength={30} placeholder="Wpisz numer telefonu..."  />
            </div>
            <div className="form-group">
                <label for="email">Adres email:</label>
                <input type="text" maxLength={10} placeholder="Wpisz adres email..." />
            </div>
        </div>

        <h2>Adres Zamieszkania/Korespodencyjny</h2>

        <div className="form-grid">
            <div className="form-group">
                <label for="street">Ulica:</label>
                <input type="text" maxLength={30} placeholder="Wpisz ulice..."  />
            </div>
            <div className="form-group">
                <label for="buildingNumber">Numer budynku:</label>
                <input type="text" maxLength={10} placeholder="Wpisz numer budynku..." />
            </div>
            <div className="form-group">
                <label for="apartmentNumber">Numer mieszkania:</label>
                <input type="text" maxLength={10} placeholder="Wpisz numer mieszkania..." />
            </div>

            <div className="form-group">
                <label for="city">Miasto:</label>
                <input type="text"  maxLength={30} placeholder="Wpisz miasto..." />
            </div>
            <div className="form-group">
                <label htmlFor="postalCode">Kod pocztowy:</label>
                <input
                    type="text"
                    maxLength={6}
                    placeholder="00-000"
                    onInput={(e) => e.target.value = e.target.value.replace(/[^0-9-]/g, "")}
                />
            </div>
        </div>


        <Link to="/application/incomeDetails">
            <button>Dalej</button>
        </Link>

    </header>
  );
}

function IncomeDetails() {
  return (
    <header className="App-header">
        <img src={logo} className="logo-top-right" alt="logo" />
        <h2>Dochód</h2>
        <div className="form-grid">
            <div className="form-group">
                <label htmlFor="employmentType">Typ dochodu:</label>
                <select id="employmentType">
                  <option value="">Wybierz typ dochodu</option>
                  <option value="employmentContract">Umowa o pracę</option>
                  <option value="pension">Emerytura</option>
                  <option value="annuity">Renta</option>
                  <option value="businessActivity">Działalność gospodarcza</option>
                </select>
            </div>
            <div className="form-group">
                <label for="monthlyNetIncome">Dochód miesięczny netto:</label>
                <input type="number" min={1} max={1000000} placeholder="Wpisz dochód miesięczny netto..."  />
            </div>
        </div>

        <h2>Adres firmy</h2>

        <div className="form-grid">
            <div className="form-group">
                <label for="street">Ulica:</label>
                <input type="text" maxLength={30} placeholder="Wpisz ulice..."  />
            </div>
            <div className="form-group">
                <label for="buildingNumber">Numer budynku:</label>
                <input type="text" maxLength={10} placeholder="Wpisz numer budynku..." />
            </div>
            <div className="form-group">
                <label for="apartmentNumber">Numer mieszkania:</label>
                <input type="text" maxLength={10} placeholder="Wpisz numer mieszkania..." />
            </div>

            <div className="form-group">
                <label for="city">Miasto:</label>
                <input type="text"  maxLength={30} placeholder="Wpisz miasto..." />
            </div>
            <div className="form-group">
                <label htmlFor="postalCode">Kod pocztowy:</label>
                <input
                    type="text"
                    maxLength={6}
                    placeholder="00-000"
                    onInput={(e) => e.target.value = e.target.value.replace(/[^0-9-]/g, "")}
                />
            </div>
        </div>


        <Link to="/application/loanOffer">
            <button>Wyślij wniosek</button>
        </Link>

    </header>
  );
}

function LoanOffer() {
  return (
    <header className="App-header">
        <img src={logo} className="logo-top-right" alt="logo" />
        <h2>Parametry Oferty</h2>
        <div className="form-grid">
            <div className="form-group">
                <label for="loanAmount">Kwota pożyczki: <b>200 0000</b></label>
                <label for="loanCurrency">Waluta: <b>PLN</b></label>
                <label for="loanTerm">Okres: <b>140 miesięcy</b></label>
                <label for="numberInstallments">Liczba rat: <b>140</b></label>
                <label for="firstInstallmentDate">Data płatności pierwszej raty: <b>01-04-2026</b></label>
            </div>
            <div className="form-group">
                <label for="rrso">RRSO: <b>12,23%</b></label>
                <label for="interest">Oprocentowanie: <b>5,23%</b></label>
                <label for="interestAmount">Odsetki: <b>23 239,43</b></label>
                <label for="commission">Procent prowizji: <b>3,24%</b></label>
                <label for="commissionAmount">Kwota prowizji: <b>12 033,22</b></label>
            </div>
        </div>

        <Link to="/application/successScreen">
            <button>Zatwierdz ofertę</button>
        </Link>

    </header>
  );
}


function SuccessScreen() {
  return (
    <header className="App-header">
        <img src={logo} className="logo-top-right" alt="logo" />
        <div className="success-icon">✔️</div>
        <h2>Wniosek został złożony!</h2>
        <p>Dziękujemy za przesłanie formularza. Skontaktujemy się z Tobą w najbliższym czasie.</p>

        <Link to="/">
            <button className="success-btn">Powrót do strony głównej</button>
        </Link>
    </header>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/application/personalInformation" element={<PersonalInformation />} />
        <Route path="/application/contactDetails" element={<ContactDetails />} />
        <Route path="/application/incomeDetails" element={<IncomeDetails />} />
        <Route path="/application/loanOffer" element={<LoanOffer />} />
        <Route path="/application/successScreen" element={<SuccessScreen />} />
      </Routes>
    </Router>
  );
}


export default App;