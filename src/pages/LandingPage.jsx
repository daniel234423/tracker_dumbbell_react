import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Timer, ClipboardList, HardDrive, BarChart3, ChevronRight, ChevronLeft } from 'lucide-react';
import AccessibilityButton from "../components/ui/AccessibilityButton";

export default function LandingPage() {
  const [currentSlide, setCurrentSlide] = React.useState(0);
  const slides = [
    { src: '/img/bench_press.png', alt: 'Dumbbell Bench Press' },
    { src: '/img/squats.png', alt: 'Dumbbell Squats' },
    { src: '/img/rows.png', alt: 'Dumbbell Rows' }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  // We should copy the images later

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground font-sans">
      <header className="flex justify-between items-center p-6 lg:px-12 border-b border-border bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="text-2xl font-black tracking-tighter">
          DUMBBELL <span className="text-primary">TRACKER</span>
        </div>
        <nav className="w-full max-w-sm flex justify-end gap-4">
          <AccessibilityButton />
          <Button>
            <Link className='flex items-center' to="/login">Empezar <ChevronRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </nav>
      </header>

      <main>
        <section className="container mx-auto px-6 py-20 lg:py-10 grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center rounded-full border px-2.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
              REGISTRO DE ENTRENAMIENTO
            </div>
            <h1 className="text-5xl lg:text-7xl font-black tracking-tight leading-none">
              ENTRENA<br />CON <span className="text-primary">DATA.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-lg">
              Registra cada serie, controla tus descansos y visualiza tu progreso en tiempo real con nuestra herramienta optimizada para el gimnasio.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" >
                <Link className='flex items-center' to="/login">Empezar Entrenamiento <ChevronRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button size="lg" variant="outline">
                <a href="#features">Ver características</a>
              </Button>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden aspect-square lg:aspect-video bg-muted border group">
            {slides.map((slide, index) => (
              <div key={index} className={`absolute inset-0 transition-opacity duration-500 ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
                <img src={slide.src} alt={slide.alt} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-background/20 pointer-events-none"></div>
              </div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-20 pointer-events-none"></div>

            <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-background/50 hover:bg-background p-2 rounded-full backdrop-blur transition-colors text-foreground">
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-background/50 hover:bg-background p-2 rounded-full backdrop-blur transition-colors text-foreground">
              <ChevronRight className="h-6 w-6" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all ${index === currentSlide ? 'bg-primary w-6' : 'bg-primary/50'}`}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-border bg-muted/50 py-12">
          <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-black text-primary mb-2">60s</div>
              <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Descanso Controlado</div>
            </div>
            <div>
              <div className="text-4xl font-black text-primary mb-2">∞</div>
              <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Series Registradas</div>
            </div>
            <div>
              <div className="text-4xl font-black text-primary mb-2">100%</div>
              <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Sin Suscripción</div>
            </div>
            <div>
              <div className="text-4xl font-black text-primary mb-2">0 kb</div>
              <div className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Sin Instalación</div>
            </div>
          </div>
        </section>

        <section id="features" className="container mx-auto px-6 py-24">
          <div className="text-center mb-16">
            <div className="inline-block rounded-full border px-3 py-1 text-xs font-semibold mb-4">FUNCIONALIDADES</div>
            <h2 className="text-4xl font-black tracking-tight">TODO LO QUE NECESITAS</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-card border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-6">
                <Timer className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Cronómetro de descanso</h3>
              <p className="text-muted-foreground">Cuenta atrás automática con barra de progreso visual para optimizar tu recuperación.</p>
            </div>
            <div className="bg-card border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-6">
                <ClipboardList className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Registro de series</h3>
              <p className="text-muted-foreground">Guarda ejercicio, peso y repeticiones en segundos con un historial detallado por fecha.</p>
            </div>
            <div className="bg-card border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-6">
                <HardDrive className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Persistencia local</h3>
              <p className="text-muted-foreground">Tus datos se guardan en tu navegador. Sin necesidad de cuenta, no pierdes nada al recargar.</p>
            </div>
            <div className="bg-card border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow">
              <div className="h-12 w-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-6">
                <BarChart3 className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Estadísticas en vivo</h3>
              <p className="text-muted-foreground">Volumen de entrenamiento, series totales y repeticiones calculadas en tiempo real.</p>
            </div>
          </div>
        </section>
        <section id="contact" className="container mx-auto px-6 py-24 border-t border-border bg-background">
          <div className="max-w-2xl mx-auto bg-muted border border-border p-8 md:p-12 rounded-2xl">
            <div className="text-center mb-10">
              <div className="inline-block rounded-full border border-primary/20 bg-primary/10 text-primary px-3 py-1 text-xs font-semibold mb-4 tracking-wider">PONTE EN CONTACTO</div>
              <h2 className="text-3xl font-black tracking-tight mb-2">¿Preguntas o sugerencias?</h2>
              <p className="text-muted-foreground">Nos gustaría escuchar tus comentarios para mejorar</p>
            </div>

            <form className="grid gap-6 sm:grid-cols-2" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-2">
                <label htmlFor="contactName" className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Nombre</label>
                <input type="text" id="contactName" placeholder="Tu nombre completo" required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent" />
              </div>
              <div className="space-y-2">
                <label htmlFor="contactEmail" className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Email</label>
                <input type="email" id="contactEmail" placeholder="tu@email.com" required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="contactAsunto" className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Asunto</label>
                <input type="text" id="contactAsunto" placeholder="¿Sobre qué es tu mensaje?" required className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent" />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <label htmlFor="contactMessage" className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Mensaje</label>
                <textarea id="contactMessage" placeholder="Cuéntanos lo que piensas..." rows="5" required className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-transparent resize-y min-h-[120px]"></textarea>
              </div>
              <Button type="submit" className="sm:col-span-2 w-full font-bold h-12 text-md">
                Enviar mensaje <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
            <p className="text-center text-sm text-muted-foreground mt-6">Responderemos en las próximas 24 horas</p>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-12 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Dumbbell Tracker. Proyecto migrado a React.</p>
        <div className="mt-4 text-sm flex flex-col gap-1">
          <p><strong>Alumno:</strong> Daniel Nuñez</p>
          <p><strong>Profesor:</strong> Víctor Armando Vásquez Muñoz</p>
          <p><strong>Asignatura:</strong> Programación Front End</p>
          <p><strong>Sección:</strong> FB50-N3-P13-C1</p>
        </div>
      </footer>
    </div>
  );
}
