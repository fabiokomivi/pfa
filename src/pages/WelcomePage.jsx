import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { School, Menu, X, ChevronDown, Star, BookOpen, Users, Award, Calendar, CreditCard } from "lucide-react";
import { Button } from "@/components/ui-jsx/Button";
import { Card, CardContent } from "@/components/ui-jsx/Card";
import { cn } from "@/lib/utils";

const TABS = [
  { id: "home", label: "Home" },
  { id: "mission", label: "Our mission" },
  { id: "story", label: "Our story" },
];

const QUICK_LINKS = [
  { icon: BookOpen, title: "Matières", desc: "Programmes complets du secondaire" },
  { icon: Users, title: "Équipe pédagogique", desc: "Enseignants qualifiés et passionnés" },
  { icon: Award, title: "Résultats", desc: "Suivi des notes et progrès" },
  { icon: Calendar, title: "Emploi du temps", desc: "Organisation claire de la semaine" },
  { icon: CreditCard, title: "Paiements", desc: "Gestion simplifiée des frais" },
  { icon: Star, title: "Absences", desc: "Contrôle de la présence" },
];

export default function WelcomePage() {
  const [activeTab, setActiveTab] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
      const sections = TABS.map((t) => document.getElementById(t.id));
      const scrollPosition = window.scrollY + 120;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveTab(TABS[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setActiveTab(id);
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Topbar */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled ? "bg-card/95 backdrop-blur-md shadow-md border-b" : "bg-transparent",
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="h-9 w-9 rounded-lg bg-primary text-primary-foreground grid place-items-center">
                <School className="h-5 w-5" />
              </div>
              <div className="font-semibold text-lg leading-tight">ScolaBF</div>
            </Link>

            {/* Desktop tabs */}
            <nav className="hidden md:flex items-center gap-1">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => scrollTo(tab.id)}
                  className={cn(
                    "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                    activeTab === tab.id
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent",
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </nav>

            {/* CTA */}
            <div className="hidden md:block">
              <Button onClick={() => scrollTo("subscribe")}>Suscribe my child</Button>
            </div>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden p-2 rounded-md hover:bg-accent"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Ouvrir le menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-card border-b px-4 pb-4 space-y-1">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => scrollTo(tab.id)}
                className={cn(
                  "w-full text-left px-4 py-2 rounded-md text-sm font-medium transition-colors",
                  activeTab === tab.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent",
                )}
              >
                {tab.label}
              </button>
            ))}
            <div className="pt-2">
              <Button className="w-full" onClick={() => scrollTo("subscribe")}>
                Suscribe my child
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Home / Hero */}
      <section id="home" className="pt-32 pb-20 lg:pt-40 lg:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              Gestion académique moderne
            </div>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
              Bienvenue à <span className="text-primary">ScolaBF</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl">
              La plateforme qui simplifie la gestion scolaire au Burkina Faso : notes, inscriptions, absences, paiements et emploi du temps, tout au même endroit.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button size="lg" onClick={() => scrollTo("subscribe")}>
                Suscribe my child
              </Button>
              <Button size="lg" variant="outline" onClick={() => scrollTo("mission")}>
                Découvrir notre mission
              </Button>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-background bg-accent grid place-items-center text-xs font-medium"
                  >
                    {["A", "C", "E", "P"][i - 1]}
                  </div>
                ))}
              </div>
              <span>Admin, Censeur, Enseignant, Élève et Parent</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl bg-gradient-to-br from-primary/20 via-accent/30 to-destructive/10 blur-2xl" />
            <Card className="relative">
              <CardContent className="p-6 grid grid-cols-2 gap-4">
                {QUICK_LINKS.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors">
                    <Icon className="h-6 w-6 text-primary mb-2" />
                    <div className="font-medium text-sm">{title}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{desc}</div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <button
            onClick={() => scrollTo("mission")}
            className="flex flex-col items-center text-muted-foreground hover:text-foreground transition-colors"
          >
            <span className="text-xs font-medium mb-1">En savoir plus</span>
            <ChevronDown className="h-5 w-5 animate-bounce" />
          </button>
        </div>
      </section>

      {/* Our mission */}
      <section id="mission" className="py-20 lg:py-28 bg-muted/30 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-bold tracking-tight">Notre mission</h2>
            <p className="text-muted-foreground mt-3">
              Faciliter la vie des écoles secondaires burkinabées en centralisant toutes les données académiques dans un outil simple, sécurisé et accessible.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Award, title: "Excellence scolaire", desc: "Un suivi rigoureux des notes et des progrès de chaque élève." },
              { icon: Users, title: "Collaboration", desc: "Censeurs, enseignants, parents et élèves travaillent ensemble." },
              { icon: Calendar, title: "Organisation", desc: "Emploi du temps, absences et événements en temps réel." },
              { icon: CreditCard, title: "Transparence financière", desc: "Paiements et inscriptions traçables pour chaque famille." },
              { icon: BookOpen, title: "Programmes adaptés", desc: "Matières et classes conformes au système scolaire local." },
              { icon: Star, title: "Accessibilité", desc: "Une interface claire, responsive et utilisable par tous." },
            ].map(({ icon: Icon, title, desc }) => (
              <Card key={title}>
                <CardContent className="p-6">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 text-primary grid place-items-center mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold text-lg">{title}</h3>
                  <p className="text-sm text-muted-foreground mt-2">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our story */}
      <section id="story" className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-40 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <BookOpen className="h-10 w-10 text-primary" />
                </div>
                <div className="h-56 rounded-2xl bg-accent/40 flex items-center justify-center">
                  <Users className="h-10 w-10 text-accent-foreground" />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-56 rounded-2xl bg-destructive/10 flex items-center justify-center">
                  <Award className="h-10 w-10 text-destructive" />
                </div>
                <div className="h-40 rounded-2xl bg-secondary/50 flex items-center justify-center">
                  <Calendar className="h-10 w-10 text-secondary-foreground" />
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">Notre histoire</h2>
            <p className="text-muted-foreground">
              ScolaBF est né d’un constat simple : les établissements scolaires du Burkina Faso méritent des outils numériques à la hauteur de leurs ambitions.
            </p>
            <p className="text-muted-foreground">
              Conçu par des acteurs du terrain, notre application répond aux besoins réels des écoles secondaires : gérer les élèves, suivre les notes, coordonner les enseignants, informer les parents et sécuriser les paiements.
            </p>
            <p className="text-muted-foreground">
              Aujourd’hui, ScolaBF accompagne les établissements vers une gestion académique moderne, sans paperasse inutile et avec une vision claire de la réussite de chaque élève.
            </p>
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">5</div>
                <div className="text-sm text-muted-foreground">Rôles utilisateurs</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">10+</div>
                <div className="text-sm text-muted-foreground">Modules intégrés</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Disponibilité</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subscribe my child */}
      <section id="subscribe" className="py-20 lg:py-28 bg-primary text-primary-foreground px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">Inscrire mon enfant</h2>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">
            Prêt à rejoindre l’aventure ScolaBF ? Inscrivez votre enfant dès maintenant et accédez à un suivi scolaire complet, transparent et moderne.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link to="/login">
              <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                Se connecter à l’espace famille
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => scrollTo("home")}
            >
              Retour en haut
            </Button>
          </div>
          <p className="text-sm opacity-70">
            Déjà un compte ? Connectez-vous pour consulter les notes, les absences et les paiements de votre enfant.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground grid place-items-center">
              <School className="h-4 w-4" />
            </div>
            <span className="font-semibold">ScolaBF</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ScolaBF — Gestion académique au Burkina Faso.
          </p>
          <div className="flex gap-4 text-sm text-muted-foreground">
            <button onClick={() => scrollTo("home")} className="hover:text-foreground">Home</button>
            <button onClick={() => scrollTo("mission")} className="hover:text-foreground">Our mission</button>
            <button onClick={() => scrollTo("story")} className="hover:text-foreground">Our story</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
