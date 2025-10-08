// Импортируем стили для компонента из файла css
import './App.css';

// Импортируем компонент Header
import Header from './components/Header';

// Создание основного компонента приложения 
function App(){
  // Данная функиця будет возращать JSX разметку 
  return(
    <div className='App'>
      <Header />  {/* Размещение компонента Header в начале страницы */}
      <h1>spotik - мой первый клон на React</h1>
    </div>
  );
}

// Экспортируем компонент App, чтобы его можно было использовать в других файлах 
export default App;   