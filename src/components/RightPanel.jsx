import { useState, useEffect } from 'react';
import { 
  Clock as ClockIcon, 
  Calendar as CalendarIcon, 
  Plus, 
  Trash2, 
  Check, 
  ChevronLeft, 
  ChevronRight,
  MapPin,
  Sun,
  Moon,
  Cloud,
  CloudRain,
  CloudDrizzle,
  CloudLightning,
  CloudFog,
  Snowflake,
  CloudSun,
  CloudMoon,
  Droplets,
  Wind,
  Search
} from 'lucide-react';

export default function RightPanel() {
  // --- REL-TIME CLOCK STATE ---
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('pt-BR', { hour12: false });
  };

  // --- REAL-TIME WEATHER STATE ---
  const [weather, setWeather] = useState(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState(null);
  const [searchCity, setSearchCity] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const fetchWeather = async (lat, lon, cityName) => {
    try {
      setWeatherLoading(true);
      setWeatherError(null);
      const res = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&timezone=auto`
      );
      if (!res.ok) throw new Error('Erro ao buscar clima');
      const data = await res.json();
      
      setWeather({
        temp: Math.round(data.current.temperature_2m),
        feelsLike: Math.round(data.current.apparent_temperature),
        humidity: data.current.relative_humidity_2m,
        windSpeed: Math.round(data.current.wind_speed_10m),
        weatherCode: data.current.weather_code,
        isDay: data.current.is_day === 1,
        city: cityName,
      });
    } catch (err) {
      setWeatherError('Falha ao carregar clima');
      console.error(err);
    } finally {
      setWeatherLoading(false);
    }
  };

  useEffect(() => {
    const defaultLat = -23.5505;
    const defaultLon = -46.6333;
    const defaultCity = 'São Paulo, SP';

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          fetchWeather(lat, lon, 'Sua Localização');
        },
        () => {
          fetchWeather(defaultLat, defaultLon, defaultCity);
        },
        { timeout: 5000 }
      );
    } else {
      fetchWeather(defaultLat, defaultLon, defaultCity);
    }
  }, []);

  const handleCitySearch = async (e) => {
    e.preventDefault();
    if (!searchCity.trim()) return;
    try {
      setIsSearching(true);
      setWeatherError(null);
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(searchCity.trim())}&count=1&language=pt`
      );
      if (!res.ok) throw new Error('Erro na busca');
      const data = await res.json();
      if (data.results && data.results.length > 0) {
        const result = data.results[0];
        const stateSuffix = result.admin1 ? `, ${result.admin1}` : '';
        const countrySuffix = result.country_code === 'BR' ? '' : ` (${result.country_code.toUpperCase()})`;
        const formattedCityName = `${result.name}${stateSuffix}${countrySuffix}`;
        
        await fetchWeather(result.latitude, result.longitude, formattedCityName);
        setSearchCity('');
      } else {
        setWeatherError('Cidade não encontrada.');
      }
    } catch (err) {
      console.error(err);
      setWeatherError('Erro ao buscar cidade.');
    } finally {
      setIsSearching(false);
    }
  };

  const getWeatherDetails = (code, isDay) => {
    switch (code) {
      case 0:
        return { 
          text: 'Céu Limpo', 
          bg: 'from-amber-50 to-orange-100', 
          textCol: 'text-amber-600' 
        };
      case 1:
      case 2:
      case 3:
        return { 
          text: 'Parcialmente Nublado', 
          bg: 'from-blue-50 to-indigo-50/70', 
          textCol: 'text-blue-500' 
        };
      case 45:
      case 48:
        return { 
          text: 'Nevoeiro', 
          bg: 'from-slate-50 to-zinc-100', 
          textCol: 'text-zinc-500' 
        };
      case 51:
      case 53:
      case 55:
        return { 
          text: 'Garoa', 
          bg: 'from-blue-50 to-sky-100', 
          textCol: 'text-sky-500' 
        };
      case 61:
      case 63:
      case 65:
        return { 
          text: 'Chuva', 
          bg: 'from-sky-50 to-blue-100', 
          textCol: 'text-blue-600' 
        };
      case 71:
      case 73:
      case 75:
        return { 
          text: 'Neve', 
          bg: 'from-blue-50 to-sky-50', 
          textCol: 'text-sky-400' 
        };
      case 80:
      case 81:
      case 82:
        return { 
          text: 'Pancadas de Chuva', 
          bg: 'from-sky-50 to-indigo-100', 
          textCol: 'text-indigo-600' 
        };
      case 95:
      case 96:
      case 99:
        return { 
          text: 'Tempestade', 
          bg: 'from-indigo-50 to-purple-100', 
          textCol: 'text-purple-600' 
        };
      default:
        return { 
          text: 'Nublado', 
          bg: 'from-slate-50 to-gray-100', 
          textCol: 'text-gray-500' 
        };
    }
  };

  const renderWeatherIcon = (code, isDay) => {
    const iconClass = "w-6 h-6 stroke-[2]";
    switch (code) {
      case 0:
        return isDay ? <Sun className={iconClass} /> : <Moon className={iconClass} />;
      case 1:
      case 2:
      case 3:
        return isDay ? <CloudSun className={iconClass} /> : <CloudMoon className={iconClass} />;
      case 45:
      case 48:
        return <CloudFog className={iconClass} />;
      case 51:
      case 53:
      case 55:
        return <CloudDrizzle className={iconClass} />;
      case 61:
      case 63:
      case 65:
        return <CloudRain className={iconClass} />;
      case 71:
      case 73:
      case 75:
        return <Snowflake className={iconClass} />;
      case 80:
      case 81:
      case 82:
        return <CloudRain className={iconClass} />;
      case 95:
      case 96:
      case 99:
        return <CloudLightning className={iconClass} />;
      default:
        return <Cloud className={iconClass} />;
    }
  };

  // --- NAVIGATABLE CALENDAR STATE ---
  const [currentDate] = useState(new Date());
  const [viewDate, setViewDate] = useState(new Date());

  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const getMonthDays = () => {
    const year = viewDate.getFullYear();
    const month = viewDate.getMonth();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const prevTotalDays = new Date(year, month, 0).getDate();
    const days = [];

    // Dias do mes anterior
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      days.push({
        day: prevTotalDays - i,
        isCurrentMonth: false,
        date: new Date(year, month - 1, prevTotalDays - i)
      });
    }

    // Dias do mes atual
    for (let i = 1; i <= totalDays; i++) {
      days.push({
        day: i,
        isCurrentMonth: true,
        date: new Date(year, month, i)
      });
    }

    // Dias do proximo mes
    const remainingCells = 42 - days.length;
    for (let i = 1; i <= remainingCells; i++) {
      days.push({
        day: i,
        isCurrentMonth: false,
        date: new Date(year, month + 1, i)
      });
    }

    return days;
  };

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const weekDays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];

  // --- CHECKLIST STATE ---
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('noovi_portal_tasks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // Fallback
      }
    }
    return [
      { id: 'task-1', text: 'Responder e-mails importantes', completed: true },
      { id: 'task-2', text: 'Verificar pendências do projeto', completed: false },
      { id: 'task-3', text: 'Participar da reunião às 14h', completed: false },
      { id: 'task-4', text: 'Lançar horas no Bate Ponto', completed: false },
      { id: 'task-5', text: 'Atualizar documentos', completed: false }
    ];
  });

  const [newTaskText, setNewTaskText] = useState('');

  useEffect(() => {
    localStorage.setItem('noovi_portal_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    const newTask = {
      id: `task-${Date.now()}`,
      text: newTaskText.trim(),
      completed: false
    };
    setTasks([...tasks, newTask]);
    setNewTaskText('');
  };

  const handleToggleTask = (id) => {
    setTasks(tasks.map(task => task.id === id ? { ...task, completed: !task.completed } : task));
  };

  const handleDeleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const completedCount = tasks.filter(task => task.completed).length;
  const totalCount = tasks.length;
  const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="right-panel">
      {/* CARD 1: REL-TIME CLOCK */}
      <div id="card-realtime-clock" className="right-panel-card" style={{ position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: 0, right: 0, width: '96px', height: '96px', backgroundColor: 'rgba(255,107,0,0.03)', borderRadius: '50%', filter: 'blur(20px)' }}></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ClockIcon style={{ width: '16px', height: '16px', color: 'var(--primary-color)' }} />
          <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)' }}>Horário</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '16px 0' }}>
          <span style={{ fontFamily: 'monospace', fontSize: '36px', fontWeight: '800', color: 'var(--text-main)', tracking: '-1px' }}>
            {formatTime(time)}
          </span>
        </div>
      </div>

      {/* CARD 1.5: WEATHER WIDGET */}
      <div id="card-weather-widget" className="right-panel-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px' }}>
          <MapPin style={{ width: '16px', height: '16px', color: 'var(--primary-color)' }} />
          <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {weatherLoading ? 'Buscando...' : weather?.city || 'Local Indefinido'}
          </span>
        </div>

        {weatherLoading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', padding: '16px 0' }}>
            <div className="weather-spinner" style={{ width: '24px', height: '24px', borderRadius: '50%', border: '2px solid rgba(255,107,0,0.1)', borderTopColor: 'var(--primary-color)', animation: 'spin 1s linear infinite' }}></div>
            <span style={{ fontSize: '10px', color: 'var(--text-light)' }}>Carregando clima...</span>
          </div>
        ) : weatherError ? (
          <div style={{ textAlign: 'center', padding: '12px 0' }}>
            <p style={{ fontSize: '12px', color: '#DC2626' }}>{weatherError}</p>
            <button
              onClick={() => fetchWeather(-23.5505, -46.6333, 'São Paulo, SP')}
              style={{ background: 'none', border: 'none', marginTop: '8px', fontSize: '10px', color: 'var(--primary-color)', fontWeight: '700', cursor: 'pointer', textDecoration: 'underline' }}
            >
              Tentar São Paulo
            </button>
          </div>
        ) : weather ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  padding: '12px',
                  borderRadius: '16px',
                  backgroundColor: 'var(--primary-light)',
                  color: 'var(--primary-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {renderWeatherIcon(weather.weatherCode, weather.isDay)}
                </div>
                <div>
                  <span style={{ fontFamily: 'monospace', fontSize: '28px', fontWeight: '800', color: 'var(--text-main)' }}>
                    {weather.temp}°C
                  </span>
                  <span style={{ fontSize: '12px', color: 'var(--text-sub)', display: 'block', marginTop: '2px' }}>
                    {getWeatherDetails(weather.weatherCode, weather.isDay).text}
                  </span>
                </div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '10px', color: 'var(--text-light)', display: 'block' }}>Sensação</span>
                <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-sub)' }}>{weather.feelsLike}°C</span>
              </div>
            </div>

            <div className="weather-footer">
              <div className="weather-stat">
                <span className="weather-stat-label">Umidade</span>
                <span className="weather-stat-value">{weather.humidity}%</span>
              </div>
              <div className="weather-stat">
                <span className="weather-stat-label">Vento</span>
                <span className="weather-stat-value">{weather.windSpeed} km/h</span>
              </div>
            </div>
          </div>
        ) : null}

        <form onSubmit={handleCitySearch} className="reminders-form" style={{ marginTop: '12px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search style={{ width: '12px', height: '12px', color: 'var(--text-light)', position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
            <input
              type="text"
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              placeholder="Buscar outra cidade..."
              disabled={isSearching}
              className="reminder-input"
              style={{ paddingLeft: '28px' }}
            />
          </div>
          <button
            type="submit"
            disabled={isSearching || !searchCity.trim()}
            className="btn-add-reminder"
            style={{ width: '32px', height: '32px' }}
          >
            {isSearching ? '...' : 'Ir'}
          </button>
        </form>
      </div>

      {/* CARD 2: MONTHLY CALENDAR */}
      <div id="card-monthly-calendar" className="right-panel-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>Calendário</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <button onClick={handlePrevMonth} className="credential-action-btn" style={{ padding: '4px' }}>
              <ChevronLeft style={{ width: '14px', height: '14px' }} />
            </button>
            <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-main)', minWidth: '70px', textAlign: 'center' }}>
              {monthNames[viewDate.getMonth()]} {viewDate.getFullYear()}
            </span>
            <button onClick={handleNextMonth} className="credential-action-btn" style={{ padding: '4px' }}>
              <ChevronRight style={{ width: '14px', height: '14px' }} />
            </button>
          </div>
        </div>

        {/* Semanas */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', textAlign: 'center', marginBottom: '8px' }}>
          {weekDays.map((day, idx) => (
            <span key={idx} style={{ fontSize: '10px', fontWeight: '700', color: 'var(--text-light)' }}>
              {day}
            </span>
          ))}
        </div>

        {/* Dias */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '4px', textAlign: 'center' }}>
          {getMonthDays().map((item, idx) => {
            const isToday = 
              item.date.getDate() === currentDate.getDate() &&
              item.date.getMonth() === currentDate.getMonth() &&
              item.date.getFullYear() === currentDate.getFullYear();

            return (
              <div
                key={idx}
                style={{
                  aspectRatio: '1',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: '8px',
                  fontSize: '11px',
                  fontWeight: '600',
                  position: 'relative',
                  backgroundColor: isToday ? 'var(--primary-color)' : 'transparent',
                  color: !item.isCurrentMonth 
                    ? 'var(--text-light)' 
                    : isToday 
                      ? 'white' 
                      : 'var(--text-main)',
                  cursor: item.isCurrentMonth ? 'pointer' : 'default',
                  opacity: item.isCurrentMonth ? 1 : 0.4
                }}
              >
                <span>{item.day}</span>
                {isToday && (
                  <span style={{ position: 'absolute', bottom: '2px', width: '3px', height: '3px', backgroundColor: 'white', borderRadius: '50%' }}></span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* CARD 3: CHECKLIST WIDGET */}
      <div id="card-checklist-tasks" className="right-panel-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>Checklist do dia</span>
          <span style={{ fontSize: '10px', color: 'var(--text-light)' }}>{completedCount} de {totalCount} concluídas</span>
        </div>

        <form onSubmit={handleAddTask} className="reminders-form" style={{ marginBottom: '12px' }}>
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            placeholder="Nova tarefa..."
            className="reminder-input"
          />
          <button type="submit" className="btn-add-reminder">
            <Plus style={{ width: '16px', height: '16px' }} />
          </button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '200px', overflowY: 'auto' }}>
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`reminder-item ${task.completed ? 'completed' : ''}`}
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 10px' }}
            >
              <div 
                onClick={() => handleToggleTask(task.id)}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', flex: 1, minWidth: 0, cursor: 'pointer' }}
              >
                <div style={{
                  width: '16px',
                  height: '16px',
                  borderRadius: '4px',
                  border: '1.5px solid var(--border-color)',
                  backgroundColor: task.completed ? 'var(--primary-color)' : 'transparent',
                  borderColor: task.completed ? 'var(--primary-color)' : 'var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  flexShrink: 0
                }}>
                  {task.completed && <Check style={{ width: '12px', height: '12px', strokeWidth: '3' }} />}
                </div>
                <span className="reminder-text" style={{ fontSize: '12px', textDecoration: task.completed ? 'line-through' : 'none', color: task.completed ? 'var(--text-light)' : 'var(--text-main)' }}>
                  {task.text}
                </span>
              </div>
              <button
                onClick={() => handleDeleteTask(task.id)}
                className="credential-action-btn delete"
                style={{ padding: '4px' }}
              >
                <Trash2 style={{ width: '13px', height: '13px' }} />
              </button>
            </div>
          ))}

          {tasks.length === 0 && (
            <div style={{ textAlign: 'center', padding: '16px 0', color: 'var(--text-light)', fontSize: '11px' }}>
              Sem tarefas pendentes!
            </div>
          )}
        </div>

        {totalCount > 0 && (
          <div style={{ marginTop: '12px', paddingTop: '8px', borderTop: '1px solid var(--bg-color)' }}>
            <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--bg-color)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ width: `${progressPercent}%`, height: '100%', backgroundColor: 'var(--primary-color)', borderRadius: '3px', transition: 'width 0.3s' }}></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
