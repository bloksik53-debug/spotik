// Импортируем стили для компонента из файла css
import './App.css';
import { useState } from 'react';

// Импортируем компонент Header
import Header from './components/Header';
import AddTrackForm from './components/AddTrackForm';
import Track from './components/Track';

// Создание основного компонента приложения 
function App(){
  // Создаем состояние tracks, начальное состояние - будет массив треков 
  const [tracks, setTracks] = useState([
    {
      id: 1, // Уникальный id для треков
      title: "A Double Suicid",
      artist: "Sheena Ringo",
      duration: "3:12"
    },
        {
      id: 2, // Уникальный id для треков
      title: "Harness Your Hopes",
      artist: "Pavement",
      duration: "3:26"
    },
    {
      id: 3, // Уникальный id для треков
      title: "Loving Machine",
      artist: "TV Girl",
      duration: "3:47"
    }
  ]);

  // Функция добавления нового трека
  function handleAddTrack(newTrack){

    setTracks([...tracks, newTrack]);
  }


  // Данная функиця будет возращать JSX разметку 
  return(
    <div className='App'>
      <Header />  {/* Размещение компонента Header в начале страницы */}
      <AddTrackForm onAddTrack={handleAddTrack} />
      {/* Рендер (отображения/вывод) треков динамически */}
      {tracks.map(track => (
      <Track 
        key={track.id} // key - в react позволяет отследить уникальный элементы списка
        title={track.title}
        artist={track.artist}
        duration={track.duration}
      />        
      ))}

    </div>
  );
}

// Добавьте ещё 2-3 трека в App.js  с разными данными
// 2. В компонента Header создайте переменную currentTime которая будет содержать текущее время(исользуйте new Date().toLocaleTimeString()), и 
//выведите её рядом с кнопкой.

//3. Попробуйте добавить новый пром isExplicit (булево значение) компоненту Track
// и условно отображать значок "Explicit" (Например, [E]) рядом с названием трека если значение true


// Экспортируем компонент App, чтобы его можно было использовать в других файлах 
export default App;   