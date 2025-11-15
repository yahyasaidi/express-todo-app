const express = require('express');
const app = express();
const PORT = 3000;

// Middleware pour parser le JSON
app.use(express.json());
// Middleware pour parser les données de formulaire HTML
app.use(express.urlencoded({ extended: true }));
// Middleware pour les fichiers statiques
app.use(express.static('public'));
// Configuration du moteur de template
app.set('view engine', 'ejs');

// Données temporaires pour les tâches
let tasks = [
  { id: 1, title: 'Apprendre Express', done: false },
  { id: 2, title: 'Créer une application de démonstration', done: false },
];

// Routes des pages
app.get('/', (req, res) => {
  res.render('index', { user: 'Yahya Saidi' });
});

app.get('/tasks', (req, res) => {
  res.render('tasks', { 
    tasks: tasks,
    totalTasks: tasks.length
  });
});

app.get('/about', (req, res) => {
  res.render('about', {
    course: 'Node.js et Express.js',
    description: 'Ce projet est une démonstration des concepts appris dans le cours sur le développement backend avec Node.js et Express.js.'
  });
});

app.get('/contact', (req, res) => {
  res.render('contact', {
    email: 'yahya.saidi.contact@gmail.com'
  });
});

// API JSON
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/api/tasks', (req, res) => {
  if (!req.body.title || req.body.title.trim() === '') {
    return res.status(400).json({ error: 'Le titre de la tâche est requis' });
  }

  const newTask = {
    id: tasks.length + 1,
    title: req.body.title.trim(),
    done: false
  };
  
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Route pour le formulaire HTML
app.post('/tasks', (req, res) => {
  if (!req.body.title || req.body.title.trim() === '') {
    return res.redirect('/tasks?error=TitleRequired');
  }

  const newTask = {
    id: tasks.length + 1,
    title: req.body.title.trim(),
    done: false
  };
  
  tasks.push(newTask);
  res.redirect('/tasks');
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Serveur en cours d'exécution sur http://localhost:${PORT}`);
});