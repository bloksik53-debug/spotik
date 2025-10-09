import { useState } from "react";
import './AddTrackForm.css';

function AddTrackForm({ onAddTrack }){
    // Состояние для всех полей ввода
    const[title, setTitle] = useState('');
    const[artist, setArtist] = useState('');
    const[duration, setDuration] = useState('');

    // Обраюотчик отправки формы

    function handleSubmit(e){
        e.preventDefault(); // Предпотвращения перезагрузки страницы

        // Создаём новый трек
        const newTrack ={
            id: Date.now(), //Простой способ сделать уникальный id (нынешнее время)
            title,
            artist,
            duration
        };

        onAddTrack(newTrack);

        // Очищаем поля ввода
        setTitle('');
        setArtist('');
        setDuration('');


    }
    return(
        <form className="add-track-form" onSubmit={handleSubmit}>
            <input 
                type="text"
                placeholder="Название трека"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <input 
                type="text"
                placeholder="Испольнитель"
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                required
            />
            <input 
                type="text"
                placeholder="Длительность трека (Пример: 2:34)"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                required
            />
            <button type="submit"> Добавить трек</button>
        </form>
    );


}
export default AddTrackForm;