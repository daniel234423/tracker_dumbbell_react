import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Play, Square, Save, Trash2, LogOut, Timer as TimerIcon } from 'lucide-react';

export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [exercises, setExercises] = useState([]);
  const [currentExercise, setCurrentExercise] = useState('');
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  
  // Timer state
  const [timeLeft, setTimeLeft] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      navigate('/login');
    } else {
      setUser(JSON.parse(storedUser));
      const savedExercises = localStorage.getItem('exercises');
      if (savedExercises) {
        setExercises(JSON.parse(savedExercises));
      }
    }
  }, [navigate]);

  useEffect(() => {
    let timer;
    if (isTimerRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      // Play sound or alert
    }
    return () => clearInterval(timer);
  }, [isTimerRunning, timeLeft]);

  const handleLogout = () => {
    // Optionally clear user or just redirect
    navigate('/');
  };

  const startTimer = () => {
    setTimeLeft(60);
    setIsTimerRunning(true);
  };

  const stopTimer = () => {
    setIsTimerRunning(false);
    setTimeLeft(0);
  };

  const addExercise = (e) => {
    e.preventDefault();
    if (!currentExercise || !weight || !reps) return;
    
    const newExercise = {
      id: Date.now(),
      name: currentExercise,
      weight: parseFloat(weight),
      reps: parseInt(reps),
      date: new Date().toLocaleDateString()
    };
    
    const updatedExercises = [newExercise, ...exercises];
    setExercises(updatedExercises);
    localStorage.setItem('exercises', JSON.stringify(updatedExercises));
    
    // Reset form but keep exercise name for the next set
    setWeight('');
    setReps('');
    startTimer();
  };

  const deleteExercise = (id) => {
    const updatedExercises = exercises.filter(ex => ex.id !== id);
    setExercises(updatedExercises);
    localStorage.setItem('exercises', JSON.stringify(updatedExercises));
  };

  const totalVolume = exercises.reduce((acc, curr) => acc + (curr.weight * curr.reps), 0);
  const totalSets = exercises.length;

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col">
      <header className="bg-background border-b border-border p-4 sticky top-0 z-10">
        <div className="container mx-auto flex justify-between items-center">
          <div className="font-black text-xl tracking-tighter">
            DUMBBELL <span className="text-primary">TRACKER</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline-block">
              Hola, <span className="font-semibold text-foreground">{user?.name || 'Atleta'}</span>
            </span>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" /> Salir
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto p-4 lg:p-8 grid gap-6 md:grid-cols-[1fr_300px]">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Registrar Serie</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={addExercise} className="grid sm:grid-cols-3 gap-4 items-end">
                <div className="space-y-2">
                  <Label htmlFor="exercise">Ejercicio</Label>
                  <Input 
                    id="exercise" 
                    placeholder="Ej. Press de Banca" 
                    value={currentExercise}
                    onChange={(e) => setCurrentExercise(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weight">Peso (kg)</Label>
                  <Input 
                    id="weight" 
                    type="number" 
                    step="0.5"
                    placeholder="0" 
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reps">Repeticiones</Label>
                  <div className="flex gap-2">
                    <Input 
                      id="reps" 
                      type="number" 
                      placeholder="0" 
                      value={reps}
                      onChange={(e) => setReps(e.target.value)}
                      required
                    />
                    <Button type="submit" className="shrink-0">
                      <Save className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Historial Reciente</CardTitle>
            </CardHeader>
            <CardContent>
              {exercises.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground border-2 border-dashed rounded-lg">
                  No hay series registradas aún. ¡Empieza a entrenar!
                </div>
              ) : (
                <div className="space-y-3">
                  {exercises.map((ex) => (
                    <div key={ex.id} className="flex justify-between items-center p-3 bg-muted rounded-md border">
                      <div>
                        <div className="font-semibold">{ex.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {ex.weight} kg × {ex.reps} reps
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-sm font-medium text-right hidden sm:block">
                          <div>Vol: {ex.weight * ex.reps} kg</div>
                          <div className="text-xs text-muted-foreground">{ex.date}</div>
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => deleteExercise(ex.id)} className="text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className={isTimerRunning ? "border-primary shadow-md shadow-primary/20 transition-all" : ""}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TimerIcon className="h-5 w-5" /> Descanso
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="text-6xl font-black font-mono tracking-tighter mb-6 text-primary">
                {String(Math.floor(timeLeft / 60)).padStart(2, '0')}:{String(timeLeft % 60).padStart(2, '0')}
              </div>
              <div className="w-full bg-muted rounded-full h-2 mb-6 overflow-hidden">
                <div 
                  className="bg-primary h-2 transition-all duration-1000 ease-linear" 
                  style={{ width: `${(timeLeft / 60) * 100}%` }}
                ></div>
              </div>
              <div className="flex justify-center gap-3">
                {!isTimerRunning ? (
                  <Button onClick={startTimer} className="w-full">
                    <Play className="h-4 w-4 mr-2" /> Iniciar 60s
                  </Button>
                ) : (
                  <Button onClick={stopTimer} variant="destructive" className="w-full">
                    <Square className="h-4 w-4 mr-2" /> Detener
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Estadísticas</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-muted rounded-md border">
                <span className="font-medium">Volumen Total</span>
                <span className="font-bold text-lg text-primary">{totalVolume} kg</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-muted rounded-md border">
                <span className="font-medium">Series Totales</span>
                <span className="font-bold text-lg">{totalSets}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
