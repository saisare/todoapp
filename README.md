# 📝 TodoApp - Instructions de démarrage

## Structure du projet

```
portfolio/
├── index.html           # Interface utilisateur
├── app.js              # Logique frontend (fetch API)
├── Activiter7_REST.py  # Backend Flask + API REST Supabase
├── .env                # Variables d'environnement (NE PAS PARTAGER)
├── test_connection.py  # Test de connexion Supabase
├── test_local_api.py   # Test de l'API locale
├── DOCUMENTATION.md    # Documentation détaillée
└── README.md           # Ce fichier
```

## Installation et démarrage

### 1️⃣ Activer l'environnement virtuel

```powershell
& C:/Users/USER/Desktop/portfolio/.venv/Scripts/Activate.ps1
```

### 2️⃣ Installer les dépendances (une seule fois)

```powershell
pip install flask requests python-dotenv flask-cors
```

Ou via requirements.txt (si créé):
```powershell
pip install -r requirements.txt
```

### 3️⃣ Lancer le serveur Flask (API)

Dans un premier terminal (PowerShell):

```powershell
cd C:\Users\USER\Desktop\portfolio
python Activiter7_REST.py
```

**Résultat attendu:**
```
✓ Configuration API REST Supabase chargée
 * Running on http://127.0.0.1:5000
```

### 4️⃣ Servir le frontend (dans un second terminal)

```powershell
cd C:\Users\USER\Desktop\portfolio
python -m http.server 8000
```

**Résultat attendu:**
```
Serving HTTP on 0.0.0.0 port 8000 (http://0.0.0.0:8000/) ...
```

### 5️⃣ Ouvrir dans le navigateur

Allez à: **http://127.0.0.1:8000/index.html**

## Utilisation

1. **Ajouter une tâche:** Tapez du texte dans le champ et cliquez "Ajouter"
2. **Marquer comme fait:** Cliquez sur le bouton ✔ (vert = fait, jaune = à faire)
3. **Supprimer:** Cliquez sur le bouton ✖
4. **Debugger:** Ouvrez DevTools (F12) → onglet "Console" pour voir les logs

## Tests

### Test de connexion Supabase

```powershell
python test_connection.py
```

Vérifie:
- ✓ Connexion au serveur Supabase
- ✓ Authentification avec la clé anon
- ✓ Lecture des tâches
- ✓ Création de tâche

### Test de l'API locale

```powershell
python test_local_api.py
```

Vérifie:
- ✓ L'API Flask répond
- ✓ Création (POST)
- ✓ Lecture (GET)
- ✓ Modification (PATCH/toggle)
- ✓ Suppression (DELETE)

## Architecture

```
Frontend (index.html + app.js)
         ↓ fetch HTTP
         ↓
Backend (Flask / Activiter7_REST.py)
         ↓ requests HTTP
         ↓
Supabase API REST
         ↓
Base de données PostgreSQL
```

## Variables d'environnement (.env)

```
SUPABASE_URL=https://wzoxyqkwybmyllsoxbve.supabase.co
SUPABASE_KEY=eyJhbGciOiJIUzI1NiIs... (clé anon)
```

**⚠️ NE PARTAGEZ PAS `.env` sur GitHub!** Ajoutez à `.gitignore`.

## Points importants

- **Clé API:** Utilisez la clé `anon` (public), pas `service_role`
- **CORS:** Activé pour autoriser les requêtes du frontend local
- **IPv6:** La solution REST contourne les problèmes IPv6
- **Port Flask:** 5000
- **Port Frontend:** 8000

## Troubleshooting

| Erreur | Cause | Solution |
|--------|-------|----------|
| `Connection refused 5000` | API pas démarrée | Lancez `python Activiter7_REST.py` |
| `401 Unauthorized` | Clé API invalide | Vérifiez la clé `anon` dans Supabase |
| `CORS error` | Pas de CORS dans l'API | Vérifiez `from flask_cors import CORS` + `CORS(app)` |
| `Cannot GET /todos` | Frontend ne trouve pas l'API | Vérifiez que l'API tourne sur 5000 |
| Table not found | Table `todo` n'existe pas | Créez la table dans Supabase |

## Prochaines étapes

- Push sur GitHub: 
  ```powershell
  git add .
  git commit -m "TodoApp: Frontend + REST API integration"
  git push origin main
  ```
- Déployer le backend (ex: Heroku, Railway, Render)
- Déployer le frontend (ex: GitHub Pages, Vercel, Netlify)

## Documentation

Voir `DOCUMENTATION.md` pour les détails techniques.
