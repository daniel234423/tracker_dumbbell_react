import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        if (user.email === email && user.password === password) {
          navigate('/dashboard');
        } else {
          setError('Credenciales incorrectas');
        }
      } else {
        // Fallback or demo mode if no user registered, simulate user.json behavior
        if (email === 'test@test.com' && password === 'test') {
          localStorage.setItem('user', JSON.stringify({ email, name: 'Test User', password }));
          navigate('/dashboard');
        } else {
          setError('Usuario no encontrado. Prueba test@test.com / test o regístrate.');
        }
      }
    } else {
      if (!name || !email || !password) {
        setError('Por favor llena todos los campos');
        return;
      }
      localStorage.setItem('user', JSON.stringify({ name, email, password }));
      setIsLogin(true);
      setError('Registro exitoso. Ahora puedes iniciar sesión.');
      setPassword('');
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <Link to="/" className="absolute top-8 left-8 font-black text-xl tracking-tighter">
        DUMBBELL <span className="text-primary">TRACKER</span>
      </Link>

      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold tracking-tight">
            {isLogin ? 'Bienvenido de nuevo' : 'Crea una cuenta'}
          </CardTitle>
          <CardDescription>
            {isLogin ? 'Ingresa tus credenciales para acceder a tu panel' : 'Ingresa tus datos para empezar a entrenar'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="name">Nombre</Label>
                <Input 
                  id="name" 
                  placeholder="John Doe" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="m@example.com" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Contraseña</Label>
                {isLogin && (
                  <a href="#" className="text-sm text-primary hover:underline" onClick={(e) => e.preventDefault()}>
                    ¿Olvidaste tu contraseña?
                  </a>
                )}
              </div>
              <Input 
                id="password" 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>

            {error && (
              <div className={`text-sm ${error.includes('exitoso') ? 'text-green-600' : 'text-destructive'}`}>
                {error}
              </div>
            )}

            <Button className="w-full" type="submit">
              {isLogin ? 'Iniciar sesión' : 'Registrarse'}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex justify-center">
          <div className="text-sm text-muted-foreground">
            {isLogin ? '¿No tienes una cuenta? ' : '¿Ya tienes una cuenta? '}
            <button 
              type="button" 
              className="text-primary hover:underline font-medium" 
              onClick={() => { setIsLogin(!isLogin); setError(''); }}
            >
              {isLogin ? 'Regístrate' : 'Inicia sesión'}
            </button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
