import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "jason-de-roadmap-v3";

const phases = [
  {
    id: 0, emoji: "🖥️", title: "FASE 0: Fundamentos de Computación",
    subtitle: "Lo que nadie te enseña pero todos asumen que sabes",
    duration: "3–4 semanas", color: "#6B7280", accent: "#9CA3AF",
    topics: [
      { id: "0-0", name: "Cómo funciona una computadora", detail: "CPU, RAM, almacenamiento (SSD/HDD). Qué es un proceso y la memoria. Diferencia entre un programa y un archivo. Por qué cuando 'corres' Python algo físico pasa en la máquina.", datacamp: [], resources: [{ name: "CS50 Harvard – semana 0 y 1, GRATIS", url: "https://cs50.harvard.edu/x/" }, { name: "Crash Course Computer Science – YouTube", url: "https://youtube.com/playlist?list=PL8dPuuaLjXtNlUrzyH5r6jN9ulIgZBpdo" }] },
      { id: "0-1", name: "Sistema de archivos y rutas", detail: "Qué es una carpeta, un archivo, ruta absoluta vs relativa. Extensiones (.py, .csv, .json). Qué es el PATH del sistema operativo.", datacamp: [], resources: [{ name: "File System Explained – freeCodeCamp YouTube", url: "https://youtube.com/watch?v=HbgzrKJvDRw" }] },
      { id: "0-2", name: "Terminal / Línea de comandos (CLI)", detail: "Qué es la terminal. CMD/PowerShell (Windows) vs Terminal (Mac/Linux). Comandos: pwd, ls, cd, mkdir, rm, cp, mv, cat, echo, clear. Por qué los data engineers viven en la terminal.", datacamp: [{ name: "Introduction to Shell", url: "https://app.datacamp.com/learn/courses/introduction-to-shell", note: "" }], resources: [{ name: "The Missing Semester – MIT, GRATIS", url: "https://missing.csail.mit.edu/" }] },
      { id: "0-3", name: "Cómo funciona Internet (básico)", detail: "Qué es un servidor, cliente, HTTP/HTTPS. IP, puerto, dominio. Qué es una API. Por qué importa para data engineering — los datos vienen de APIs y viajan por redes.", datacamp: [], resources: [{ name: "How the Internet Works – Khan Academy", url: "https://khanacademy.org/computing/computers-and-internet" }, { name: "HTTP Crash Course – Traversy Media YouTube", url: "https://youtube.com/watch?v=iYM2zFP3Zn0" }] },
      { id: "0-4", name: "Git y GitHub desde CERO", detail: "Qué es control de versiones y por qué existe. Instalar Git. Comandos: git init, add, commit, status, log, push, pull, clone. Repositorio, branch, merge. Crear cuenta en GitHub. El MIT usa GitHub para TODOS los portafolios del programa.", datacamp: [{ name: "Introduction to Git", url: "https://app.datacamp.com/learn/courses/introduction-to-git", note: "" }], resources: [{ name: "Pro Git Book – GRATIS online", url: "https://git-scm.com/book/en/v2" }, { name: "Git & GitHub – freeCodeCamp YouTube", url: "https://youtube.com/watch?v=RGOj5yH7evk" }] }
    ],
    extraResources: {
      books: [
        { name: "Pro Git", author: "Scott Chacon & Ben Straub", free: true, url: "https://git-scm.com/book/en/v2", note: "100% gratis, el libro oficial de Git" },
        { name: "The Missing Semester of CS Education", author: "MIT", free: true, url: "https://missing.csail.mit.edu/", note: "Gratis en web — todo lo que no te enseñan en la universidad" }
      ],
      communities: [],
      platforms: [{ name: "CS50 Harvard (gratis total)", url: "https://cs50.harvard.edu/x/" }, { name: "DataCamp: Introduction to Shell", url: "https://app.datacamp.com/learn/courses/introduction-to-shell" }, { name: "DataCamp: Introduction to Git", url: "https://app.datacamp.com/learn/courses/introduction-to-git" }]
    }
  },
  {
    id: 1, emoji: "🐍", title: "FASE 1: Python desde CERO ABSOLUTO",
    subtitle: "El lenguaje principal del MIT xPRO — dominarlo es no negociable",
    duration: "8–10 semanas", color: "#1D4ED8", accent: "#60A5FA",
    topics: [
      { id: "1-0", name: "Instalar Python y configurar el entorno", detail: "Qué es Python. Instalar Python 3.x desde python.org. Qué es pip. Entornos virtuales (venv). Instalar VS Code y la extensión de Python. Diferencia entre ejecutar python en terminal vs un archivo .py.", datacamp: [], resources: [{ name: "Python.org – instalación oficial", url: "https://python.org/downloads/" }, { name: "VS Code Python Tutorial – oficial", url: "https://code.visualstudio.com/docs/python/python-tutorial" }] },
      { id: "1-1", name: "Tipos de datos y variables", detail: "Variables. Tipos: int, float, str, bool, None. Conversión entre tipos. Operadores aritméticos (+,-,*,/,//,%,**). Operadores de comparación (==,!=,<,>). Operadores lógicos (and, or, not).", datacamp: [{ name: "Introduction to Python", url: "https://app.datacamp.com/learn/courses/intro-to-python-for-data-science", note: "" }], resources: [{ name: "Python for Everybody (Py4E) – Dr. Chuck, GRATIS", url: "https://py4e.com/" }] },
      { id: "1-2", name: "Estructuras de datos", detail: "Listas: indexación, slicing, .append, .remove, .sort, .pop. Tuplas: inmutables. Diccionarios: clave-valor, .keys(), .values(), .items(). Sets: sin duplicados. Cuándo usar cada una.", datacamp: [{ name: "Intermediate Python", url: "https://app.datacamp.com/learn/courses/intermediate-python", note: "" }], resources: [{ name: "Real Python – Data Structures", url: "https://realpython.com/python-data-structures/" }] },
      { id: "1-3", name: "Control de flujo", detail: "if / elif / else. Bucles for: iterar sobre listas, rangos, diccionarios. Bucles while y el riesgo de bucles infinitos. break, continue, pass. List comprehensions. enumerate() y zip().", datacamp: [{ name: "Intermediate Python", url: "https://app.datacamp.com/learn/courses/intermediate-python", note: "" }], resources: [{ name: "Automate the Boring Stuff – GRATIS online", url: "https://automatetheboringstuff.com/" }] },
      { id: "1-4", name: "Funciones", detail: "Qué es una función y por qué existen. def, return, parámetros, argumentos. Valores por defecto. *args y **kwargs. Scope local vs global. Funciones lambda. Funciones integradas clave: print, len, range, type, sorted, map, filter.", datacamp: [{ name: "Python Data Science Toolbox (Part 1)", url: "https://app.datacamp.com/learn/courses/python-data-science-toolbox-part-1", note: "" }], resources: [{ name: "Python Functions – Real Python", url: "https://realpython.com/defining-your-own-python-function/" }] },
      { id: "1-5", name: "Manejo de archivos y excepciones", detail: "Leer/escribir archivos con open(). Modos: 'r', 'w', 'a'. Context manager (with open(...)). try / except / finally / raise. Excepciones comunes: FileNotFoundError, ValueError, TypeError, KeyError, IndexError.", datacamp: [{ name: "Writing Efficient Python Code", url: "https://app.datacamp.com/learn/courses/writing-efficient-python-code", note: "" }], resources: [{ name: "Real Python – File I/O", url: "https://realpython.com/read-write-files-python/" }] },
      { id: "1-6", name: "Módulos y paquetes", detail: "Qué es un módulo. Importar: import, from X import Y, as. Módulos clave: os, sys, math, datetime, json, csv, re. Qué es requirements.txt. Cómo instalar paquetes con pip.", datacamp: [{ name: "Python Data Science Toolbox (Part 2)", url: "https://app.datacamp.com/learn/courses/python-data-science-toolbox-part-2", note: "" }], resources: [{ name: "Python Standard Library – docs oficiales", url: "https://docs.python.org/3/library/" }] },
      { id: "1-7", name: "Programación Orientada a Objetos (POO)", detail: "Qué es un objeto y una clase. Atributos y métodos. __init__. Instanciar una clase. Herencia y super(). Encapsulamiento. El MIT usa POO en proyectos de data engineering (ej: clase DatabaseConnection).", datacamp: [{ name: "Object-Oriented Programming in Python", url: "https://app.datacamp.com/learn/courses/object-oriented-programming-in-python", note: "" }], resources: [{ name: "OOP en Python – Corey Schafer YouTube", url: "https://youtube.com/playlist?list=PL-osiE80TeTsqhIuOqKhwlXsIBIdSeqVi" }] },
      { id: "1-8", name: "Python avanzado: decoradores, generadores, async", detail: "Decoradores: @staticmethod, @property, @wraps. Qué son los wrappers. Generadores con yield. Context managers personalizados. Programación asíncrona: asyncio, async/await. El MIT lo usa en event-driven programming (módulos 9-11).", datacamp: [{ name: "Python Data Science Toolbox (Part 2)", url: "https://app.datacamp.com/learn/courses/python-data-science-toolbox-part-2", note: "" }], resources: [{ name: "Python Decorators – Real Python", url: "https://realpython.com/primer-on-python-decorators/" }, { name: "Fluent Python – Ramalho (el libro avanzado)", url: "https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/" }] }
    ],
    extraResources: {
      books: [
        { name: "Python Crash Course", author: "Eric Matthes", free: false, url: "https://nostarch.com/pythoncrashcourse3e", note: "El mejor libro para aprender Python con proyectos — muy recomendado" },
        { name: "Automate the Boring Stuff with Python", author: "Al Sweigart", free: true, url: "https://automatetheboringstuff.com/", note: "Gratis online — cada capítulo termina en un script útil real" },
        { name: "Fluent Python", author: "Luciano Ramalho", free: false, url: "https://www.oreilly.com/library/view/fluent-python-2nd/9781492056348/", note: "Avanzado — leerlo después de dominar los fundamentos" }
      ],
      communities: [{ name: "r/learnpython", url: "https://reddit.com/r/learnpython" }],
      platforms: [{ name: "DataCamp: Python Track completo", url: "https://app.datacamp.com/learn/skill-assessments/python" }, { name: "Codecademy Python (gratis nivel básico)", url: "https://codecademy.com/learn/learn-python-3" }, { name: "CS50P – Harvard Python, GRATIS", url: "https://cs50.harvard.edu/python/" }, { name: "LeetCode – ejercicios fáciles (Python)", url: "https://leetcode.com/problemset/?difficulty=EASY&page=1" }]
    }
  },
  {
    id: 2, emoji: "📐", title: "FASE 2: Matemáticas para Data Engineering",
    subtitle: "El MIT asume base matemática — la construimos desde cero",
    duration: "6–8 semanas (paralelo con programación)", color: "#7C3AED", accent: "#A78BFA",
    topics: [
      { id: "2-0", name: "Álgebra lineal (vectores y matrices)", detail: "Variables y ecuaciones. Qué es un vector y una matriz. Operaciones: suma, multiplicación de matrices, transpuesta. Por qué en data engineering los datos SIEMPRE son matrices (NumPy, Spark, TensorFlow).", datacamp: [], resources: [{ name: "Khan Academy – Álgebra lineal GRATIS", url: "https://khanacademy.org/math/linear-algebra" }, { name: "3Blue1Brown – Essence of Linear Algebra", url: "https://youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab" }] },
      { id: "2-1", name: "Estadística descriptiva", detail: "Media, mediana, moda. Varianza y desviación estándar. Percentiles y cuartiles. Distribución normal. Correlación vs causalidad. Qué es un outlier. Estas métricas están integradas en Pandas y NumPy.", datacamp: [{ name: "Introduction to Statistics", url: "https://app.datacamp.com/learn/courses/introduction-to-statistics", note: "" }], resources: [{ name: "Statistics – Khan Academy GRATIS", url: "https://khanacademy.org/math/statistics-probability" }, { name: "StatQuest with Josh Starmer – YouTube", url: "https://youtube.com/c/joshstarmer" }] },
      { id: "2-2", name: "Probabilidad", detail: "Qué es la probabilidad. Probabilidad condicional P(A|B). Teorema de Bayes (el MIT lo usa en el módulo de Naïve Bayes). Distribuciones: Binomial, Normal, Poisson. Esperanza matemática.", datacamp: [{ name: "Statistical Thinking in Python (Part 1)", url: "https://app.datacamp.com/learn/courses/statistical-thinking-in-python-part-1", note: "" }], resources: [{ name: "Probability – Khan Academy", url: "https://khanacademy.org/math/statistics-probability/probability-library" }] },
      { id: "2-3", name: "Cálculo esencial para ML", detail: "Qué es una derivada (tasa de cambio). Regla de la cadena — fundamental para backpropagation. Gradiente: por qué 'gradient descent' se llama así. Mínimos y máximos. No necesitas dominar todo, pero sí la intuición.", datacamp: [], resources: [{ name: "3Blue1Brown – Essence of Calculus YouTube", url: "https://youtube.com/playlist?list=PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr" }, { name: "Calculus – Khan Academy", url: "https://khanacademy.org/math/calculus-1" }] }
    ],
    extraResources: {
      books: [
        { name: "Mathematics for Machine Learning", author: "Deisenroth, Faisal, Ong", free: true, url: "https://mml-book.github.io/book/mml-book.pdf", note: "PDF gratis — el libro matemático del MIT nivel" }
      ],
      communities: [],
      platforms: [{ name: "Khan Academy – Matemáticas completo GRATIS", url: "https://khanacademy.org/math" }, { name: "3Blue1Brown – Visualizaciones matemáticas YouTube", url: "https://youtube.com/c/3blue1brown" }, { name: "StatQuest YouTube – Estadística visual", url: "https://youtube.com/c/joshstarmer" }]
    }
  },
  {
    id: 3, emoji: "📊", title: "FASE 3: Python para Datos — NumPy, Pandas, Matplotlib",
    subtitle: "Módulos 1–3 del MIT. Aquí empieza el data engineering real.",
    duration: "6–8 semanas", color: "#0F766E", accent: "#2DD4BF",
    topics: [
      { id: "3-0", name: "Jupyter Notebook y Google Colab", detail: "Qué es Jupyter y para qué sirve. Google Colab (el MIT usa Colab). Celdas de código vs markdown. Ejecutar celdas, reiniciar kernel. Atajos de teclado. Cómo Colab guarda en Google Drive.", datacamp: [], resources: [{ name: "Google Colab – guía oficial", url: "https://colab.research.google.com/notebooks/intro.ipynb" }, { name: "Jupyter Tutorial – Real Python", url: "https://realpython.com/jupyter-notebook-introduction/" }] },
      { id: "3-1", name: "NumPy – Computación numérica", detail: "Arrays de NumPy vs listas Python. np.array(), np.zeros(), np.arange(), np.linspace(). Indexación y slicing. Operaciones vectorizadas. Broadcasting. np.sum(), np.mean(), np.std(), np.dot(). Álgebra lineal con np.linalg. Reshape y transpose.", datacamp: [{ name: "Introduction to NumPy", url: "https://app.datacamp.com/learn/courses/introduction-to-numpy", note: "" }], resources: [{ name: "NumPy Official Tutorial", url: "https://numpy.org/doc/stable/user/absolute_beginners.html" }, { name: "CS231n Stanford – NumPy Tutorial GRATIS", url: "https://cs231n.github.io/python-numpy-tutorial/" }] },
      { id: "3-2", name: "Pandas – Manipulación de datos", detail: "DataFrame y Series. pd.read_csv(), pd.read_json(), pd.read_sql(). .head(), .info(), .describe(), .shape. iloc vs loc. Filtrar filas. Valores nulos: .isnull(), .dropna(), .fillna(). .groupby(). Merge y join. .apply() con lambda. .to_csv(). Base del ETL del MIT.", datacamp: [{ name: "Data Manipulation with pandas", url: "https://app.datacamp.com/learn/courses/data-manipulation-with-pandas", note: "" }], resources: [{ name: "Pandas Official Getting Started", url: "https://pandas.pydata.org/docs/getting_started/intro_tutorials/" }, { name: "Pandas Tutorial – Kaggle Learn, GRATIS", url: "https://kaggle.com/learn/pandas" }] },
      { id: "3-3", name: "Matplotlib – Visualización", detail: "plt.plot(), plt.bar(), plt.scatter(), plt.hist(). Títulos, etiquetas, leyendas. plt.figure() y plt.subplot(). Guardar gráficas. Por qué visualizar es parte de todo pipeline de datos.", datacamp: [{ name: "Intro to Data Visualization with Matplotlib", url: "https://app.datacamp.com/learn/courses/introduction-to-data-visualization-with-matplotlib", note: "" }], resources: [{ name: "Matplotlib Tutorial – oficial", url: "https://matplotlib.org/stable/tutorials/index.html" }] },
      { id: "3-4", name: "Seaborn – Visualización estadística", detail: "Seaborn sobre Matplotlib para gráficas estadísticas. sns.heatmap(), sns.pairplot(), sns.boxplot(), sns.distplot(). Cuándo usar cada tipo de gráfica. El MIT usa Seaborn para exploración de datos en el módulo de ETL.", datacamp: [{ name: "Intro to Data Visualization with Seaborn", url: "https://app.datacamp.com/learn/courses/introduction-to-data-visualization-with-seaborn", note: "" }], resources: [{ name: "Seaborn Tutorial – oficial", url: "https://seaborn.pydata.org/tutorial.html" }] },
      { id: "3-5", name: "PROYECTO: Predicción de precios de casas (Módulo 7 MIT)", detail: "Cargar dataset Kaggle con Pandas. Limpiar datos. Explorar estadísticas descriptivas. Visualizar correlaciones. Implementar regresión lineal con scikit-learn. Evaluar modelo. Subir todo a GitHub. Primer proyecto del portafolio.", datacamp: [], resources: [{ name: "House Prices – Kaggle Competition", url: "https://kaggle.com/c/house-prices-advanced-regression-techniques" }, { name: "Linear Regression en Python – Real Python", url: "https://realpython.com/linear-regression-in-python/" }] }
    ],
    extraResources: {
      books: [
        { name: "Python for Data Analysis", author: "Wes McKinney (creador de Pandas)", free: false, url: "https://www.oreilly.com/library/view/python-for-data/9781098104023/", note: "El libro definitivo de Pandas — muy técnico y completo" }
      ],
      communities: [{ name: "r/datascience", url: "https://reddit.com/r/datascience" }, { name: "Kaggle Community", url: "https://kaggle.com/discussion" }],
      platforms: [{ name: "Kaggle Learn – Pandas, NumPy, Visualización GRATIS", url: "https://kaggle.com/learn" }, { name: "DataCamp: Data Scientist with Python Track", url: "https://app.datacamp.com/learn/career-tracks/data-scientist-in-python" }]
    }
  },
  {
    id: 4, emoji: "🗄️", title: "FASE 4: Bases de Datos y SQL",
    subtitle: "Módulos 4–6 del MIT. Sin bases de datos, no hay data engineering.",
    duration: "6–8 semanas", color: "#B45309", accent: "#FCD34D",
    topics: [
      { id: "4-0", name: "Qué es una base de datos", detail: "Diferencia entre CSV vs base de datos. Qué es un DBMS. Relacionales vs NoSQL. Por qué las empresas usan BBDD: consistencia, concurrencia, seguridad. ACID: Atomicity, Consistency, Isolation, Durability. El MIT trabaja con MySQL, MongoDB, Cassandra, Redis y Firebase.", datacamp: [], resources: [{ name: "CMU Database Course 15-445, GRATIS", url: "https://15445.courses.cs.cmu.edu/" }], completedByJason: true },
      { id: "4-1", name: "SQL desde cero con MySQL", detail: "Instalar MySQL y MySQL Workbench. CREATE DATABASE, tipos de datos (INT, VARCHAR, DATE), CREATE TABLE, PRIMARY KEY. CRUD: INSERT, SELECT, UPDATE, DELETE. WHERE, AND, OR, IN, BETWEEN, LIKE. ORDER BY, LIMIT. GROUP BY, HAVING. COUNT, SUM, AVG, MAX, MIN. JOINs: INNER, LEFT, RIGHT JOIN.", datacamp: [{ name: "Introduction to SQL ✅ COMPLETADO", url: "https://app.datacamp.com/learn/courses/introduction-to-sql", note: "completado", completed: true }, { name: "Introduction to Relational Databases in SQL", url: "https://app.datacamp.com/learn/courses/introduction-to-relational-databases-in-sql", note: "" }], resources: [{ name: "SQLZoo – interactivo GRATIS", url: "https://sqlzoo.net/" }, { name: "MySQL Tutorial – oficial", url: "https://dev.mysql.com/doc/mysql-getting-started/en/" }], completedByJason: true },
      { id: "4-2", name: "SQL avanzado", detail: "Subconsultas (subqueries). CTEs con WITH. Window Functions: ROW_NUMBER(), RANK(), LAG(), LEAD(). Índices y rendimiento. Vistas (VIEWS). Stored Procedures básico. Expresiones regulares en SQL (el MIT las cubre en módulo 5).", datacamp: [{ name: "Intermediate SQL — 42% completado", url: "https://app.datacamp.com/learn/courses/intermediate-sql", note: "42%", inProgress: true }, { name: "Joining Data in SQL", url: "https://app.datacamp.com/learn/courses/joining-data-in-sql", note: "" }], resources: [{ name: "Advanced SQL – Mode Analytics GRATIS", url: "https://mode.com/sql-tutorial/intro-to-advanced-sql/" }, { name: "SQL Murder Mystery – GRATIS interactivo", url: "https://mystery.knightlab.com/" }] },
      { id: "4-3", name: "Python + MySQL Connector", detail: "Qué es un driver de base de datos. Instalar mysql-connector-python. Crear conexión: connection, cursor. Ejecutar queries desde Python. Parametrizar queries (evitar SQL injection). Leer resultados en Pandas: pd.read_sql(). Escribir DataFrames a MySQL: .to_sql().", datacamp: [], resources: [{ name: "MySQL Connector Python – docs oficiales", url: "https://dev.mysql.com/doc/connector-python/en/" }] },
      { id: "4-4", name: "Arquitectura cliente-servidor", detail: "Qué es un servidor de base de datos. Cómo Python (cliente) se comunica con MySQL (servidor). Puerto 3306. Autenticación: usuarios y permisos. Query execution plan. Base de los módulos 6 y 11 del MIT.", datacamp: [{ name: "Database Design", url: "https://app.datacamp.com/learn/courses/database-design", note: "" }], resources: [{ name: "Client-Server Model – GeeksForGeeks", url: "https://geeksforgeeks.org/client-server-model/" }] },
      { id: "4-5", name: "YAML y archivos de configuración", detail: "Qué es YAML. Sintaxis: indentación, listas, diccionarios. Diferencia YAML vs JSON vs TOML. Leer YAML en Python con PyYAML. Casos de uso: configurar conexiones de DB, pipelines de Airflow, Docker Compose.", datacamp: [], resources: [{ name: "YAML Tutorial – Learn X in Y Minutes", url: "https://learnxinyminutes.com/docs/yaml/" }] }
    ],
    extraResources: {
      books: [
        { name: "Learning SQL", author: "Alan Beaulieu", free: false, url: "https://www.oreilly.com/library/view/learning-sql-3rd/9781492057604/", note: "Muy legible, cubre todo el SQL que necesitas" }
      ],
      communities: [{ name: "r/SQL", url: "https://reddit.com/r/SQL" }, { name: "r/mysql", url: "https://reddit.com/r/mysql" }],
      platforms: [{ name: "SQLZoo – SQL interactivo GRATIS", url: "https://sqlzoo.net/" }, { name: "Mode Analytics SQL Tutorial GRATIS", url: "https://mode.com/sql-tutorial/" }, { name: "SQL Murder Mystery – GRATIS divertido", url: "https://mystery.knightlab.com/" }]
    }
  },
  {
    id: 5, emoji: "⚙️", title: "FASE 5: Ingeniería de Software y Contenedores",
    subtitle: "Módulos 9–16 del MIT. Docker, APIs, Flask, CDC, Java básico.",
    duration: "8–10 semanas", color: "#047857", accent: "#34D399",
    topics: [
      { id: "5-0", name: "Docker — contenedores desde CERO", detail: "Qué es un contenedor. Diferencia con máquina virtual. Imagen vs contenedor. Instalar Docker Desktop. docker pull, run, ps, stop, rm, images. Ejecutar MySQL en Docker. Volúmenes. Variables de entorno con -e. Docker Compose con YAML. El MIT usa Docker para Spark, Kafka y bases de datos.", datacamp: [{ name: "Introduction to Docker", url: "https://app.datacamp.com/learn/courses/introduction-to-docker", note: "" }], resources: [{ name: "Docker Official Get Started", url: "https://docs.docker.com/get-started/" }, { name: "Docker Tutorial – TechWorld with Nana YouTube", url: "https://youtube.com/watch?v=3c-iBn73dDE" }] },
      { id: "5-1", name: "APIs REST — qué son y cómo funcionan", detail: "Qué es una API REST. Verbos HTTP: GET, POST, PUT, DELETE. Status codes: 200, 201, 400, 401, 404, 500. Headers y JSON. Qué es un endpoint. Probar APIs con Postman. Curl: llamadas desde la terminal. OAuth2 básico (MIT módulo 15).", datacamp: [], resources: [{ name: "REST API Tutorial – restfulapi.net", url: "https://restfulapi.net/" }, { name: "Postman Learning Center", url: "https://learning.postman.com/" }] },
      { id: "5-2", name: "Flask — servidor web en Python", detail: "@app.route(), métodos GET y POST. Parámetros en URL. jsonify() para retornar JSON. Plantillas HTML con Jinja2. Bootstrap para frontend. Cookies y sesiones. El MIT usa Flask como web server en múltiples módulos.", datacamp: [], resources: [{ name: "Flask Official Tutorial", url: "https://flask.palletsprojects.com/en/3.0.x/tutorial/" }, { name: "Flask – Corey Schafer YouTube", url: "https://youtube.com/playlist?list=PL-osiE80TeTs4UjLw5MM6OjgkjFeUxCYH" }] },
      { id: "5-3", name: "JWT y seguridad de APIs", detail: "Autenticación vs autorización. JWT: header, payload, signature. Flujo: login → token → usar token. Flask-JWT-Extended. OAuth2. Okta (plataforma de identidad del MIT). OpenSSL y cifrado básico.", datacamp: [], resources: [{ name: "JWT.io – explicación interactiva", url: "https://jwt.io/introduction" }, { name: "OAuth 2.0 Simplified – Aaron Parecki", url: "https://aaronparecki.com/oauth-2-simplified/" }] },
      { id: "5-4", name: "NoSQL: MongoDB, Cassandra, Redis, Firebase", detail: "Por qué NoSQL existe. MongoDB: documentos JSON, CRUD, pymongo. Cassandra: columnar, alta disponibilidad para big data. Redis: clave-valor en memoria, caché ultrarrápido. Firebase: tiempo real para apps web/mobile. Cuándo usar cada una (MIT módulo 12).", datacamp: [], resources: [{ name: "MongoDB University – GRATIS", url: "https://university.mongodb.com/" }, { name: "Redis University – GRATIS", url: "https://university.redis.com/" }] },
      { id: "5-5", name: "Change Data Capture (CDC) con Debezium", detail: "Qué es CDC: capturar cambios en BBDD en tiempo real (INSERT, UPDATE, DELETE). Por qué es crítico en data engineering. Debezium: la herramienta CDC más popular, basada en Kafka. Captura del binlog de MySQL. Instalar con Docker. Conectar a MySQL y Kafka (MIT módulo 13).", datacamp: [], resources: [{ name: "Debezium Documentation Tutorial", url: "https://debezium.io/documentation/reference/stable/tutorial.html" }, { name: "What is CDC – Confluent Blog", url: "https://confluent.io/learn/data-streaming/change-data-capture/" }] },
      { id: "5-6", name: "Java básico para Debezium y Spring Boot", detail: "Por qué Java en data engineering (Kafka, Hadoop, Spark están en Java/Scala). Instalar JDK. Hola mundo en Java. Variables, tipos, control de flujo. Clases en Java. Compilar: javac y java. Maven (gestor de dependencias Java). Spring Boot para APIs en Java (MIT módulo 14).", datacamp: [], resources: [{ name: "Java for Beginners – Cave of Programming YouTube", url: "https://youtube.com/playlist?list=PL9DF6E4B45C36D411" }, { name: "Maven in 5 Minutes – oficial", url: "https://maven.apache.org/guides/getting-started/maven-in-five-minutes.html" }] },
      { id: "5-7", name: "APIs de tránsito: Mapbox, Swagger, Node.js", detail: "Mapbox: plataforma de mapas, consumir su API desde Python. Swagger (OpenAPI Spec): documentación de APIs. Strapi: CMS headless para crear APIs. Node.js: JavaScript en el servidor (MIT lo usa para el web server de Kafka). npm: gestor de paquetes de Node. JavaScript básico para data engineering.", datacamp: [], resources: [{ name: "Mapbox Documentation", url: "https://docs.mapbox.com/" }, { name: "Node.js Introduction – oficial", url: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs" }] }
    ],
    extraResources: {
      books: [
        { name: "Flask Web Development", author: "Miguel Grinberg", free: false, url: "https://www.oreilly.com/library/view/flask-web-development/9781491991725/", note: "El libro de referencia para Flask — muy práctico" }
      ],
      communities: [{ name: "r/flask", url: "https://reddit.com/r/flask" }, { name: "Docker Community Forum", url: "https://forums.docker.com/" }],
      platforms: [{ name: "MongoDB University GRATIS", url: "https://university.mongodb.com/" }, { name: "Redis University GRATIS", url: "https://university.redis.com/" }, { name: "DataCamp: Introduction to Docker", url: "https://app.datacamp.com/learn/courses/introduction-to-docker" }]
    }
  },
  {
    id: 6, emoji: "🔄", title: "FASE 6: ETL, Pipelines y Data Warehousing",
    subtitle: "Módulos 8, 17 del MIT. El corazón del trabajo de un data engineer.",
    duration: "6–8 semanas", color: "#9D174D", accent: "#F9A8D4",
    topics: [
      { id: "6-0", name: "ETL: Extract, Transform, Load", detail: "Extract: obtener datos de APIs, BBDD, archivos, web scraping. Transform: limpiar, normalizar, enriquecer, agregar. Load: cargar al destino (data warehouse, BBDD). ETL vs ELT. Construir un pipeline ETL completo en Python con Pandas (MIT módulo 8).", datacamp: [{ name: "Building Data Engineering Pipelines in Python", url: "https://app.datacamp.com/learn/courses/building-data-engineering-pipelines-in-python", note: "" }], resources: [{ name: "ETL Tutorial – freeCodeCamp", url: "https://freecodecamp.org/news/etl-extract-transform-and-load-explained/" }] },
      { id: "6-1", name: "Apache NiFi — ETL visual", detail: "Qué es NiFi: integración de datos con interfaz visual. Instalar NiFi con Docker. FlowFiles, Processors, Connections. Processors clave: GetFile, PutDatabaseRecord, QueryDatabaseTable. Construir un pipeline visual: leer CSV → transformar → escribir en MySQL (MIT módulo 17).", datacamp: [], resources: [{ name: "Apache NiFi Quickstart – oficial", url: "https://nifi.apache.org/docs/nifi-docs/html/getting-started.html" }] },
      { id: "6-2", name: "Data Warehousing y diseño", detail: "Data warehouse vs base de datos operacional (OLTP vs OLAP). Star Schema y Snowflake Schema. Dimensiones y hechos (Dimension Tables y Fact Tables). Data marts. Herramientas: Amazon Redshift, Google BigQuery, Snowflake.", datacamp: [], resources: [{ name: "Google BigQuery – free tier para practicar", url: "https://cloud.google.com/bigquery/docs/quickstarts/query-public-dataset-console" }, { name: "Kimball Group – Data Warehouse Techniques", url: "https://kimballgroup.com/data-warehouse-business-intelligence-resources/" }] },
      { id: "6-3", name: "Data Wrangling avanzado con Python", detail: "Estrategias avanzadas de manejo de nulos. Detección de outliers. Normalización y estandarización. One-Hot Encoding y Label Encoding. Feature engineering básico. Regex en Python: re.match(), re.search(), re.sub(). Pandas avanzado: pivot_table, melt, stack/unstack.", datacamp: [{ name: "Cleaning Data in Python", url: "https://app.datacamp.com/learn/courses/cleaning-data-in-python", note: "" }], resources: [{ name: "Data Wrangling – Kaggle Learn GRATIS", url: "https://kaggle.com/learn/data-cleaning" }, { name: "Regex Tutorial – Regexone.com GRATIS interactivo", url: "https://regexone.com/" }] }
    ],
    extraResources: {
      books: [
        { name: "Fundamentals of Data Engineering", author: "Joe Reis y Matt Housley", free: false, url: "https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/", note: "EL libro del campo — léelo después de terminar esta fase" }
      ],
      communities: [{ name: "r/dataengineering", url: "https://reddit.com/r/dataengineering" }, { name: "Locally Optimistic Discord (data professionals)", url: "https://locallyoptimistic.com/community/" }, { name: "DataTalks.Club", url: "https://datatalks.club/" }],
      platforms: [{ name: "Google BigQuery – Sandbox gratis", url: "https://console.cloud.google.com/bigquery" }]
    }
  },
  {
    id: 7, emoji: "🐘", title: "FASE 7: Big Data — Hadoop, Spark, Airflow, DASK",
    subtitle: "Módulos 18–19, 22 del MIT. Cuando los datos no caben en una sola máquina.",
    duration: "8–10 semanas", color: "#C2410C", accent: "#FB923C",
    topics: [
      { id: "7-0", name: "Qué es Big Data y las 5 V's", detail: "Por qué existe Big Data: datos que no caben en RAM ni en un disco. Las 5 V's: Volume, Velocity, Variety, Veracity, Value. El ecosistema Hadoop. Computación distribuida: dividir trabajo entre muchas máquinas.", datacamp: [], resources: [{ name: "Big Data – Coursera IBM GRATIS auditar", url: "https://coursera.org/learn/big-data-introduction" }] },
      { id: "7-1", name: "Apache Hadoop", detail: "NameNode y DataNodes. HDFS: cómo almacena datos en bloques distribuidos. MapReduce: Map (transformar) + Reduce (agregar). YARN: gestor de recursos. Comandos HDFS: hdfs dfs -ls, -put, -get, -mkdir. Ejecutar Hadoop en Docker.", datacamp: [{ name: "Big Data Fundamentals with PySpark", url: "https://app.datacamp.com/learn/courses/big-data-fundamentals-with-pyspark", note: "Cubre contexto de Hadoop" }], resources: [{ name: "Hadoop Tutorial – TutorialsPoint", url: "https://tutorialspoint.com/hadoop/index.htm" }] },
      { id: "7-2", name: "Apache Spark y PySpark", detail: "Por qué Spark supera a Hadoop MapReduce (procesamiento en memoria, 100x más rápido). Driver, Workers, Executors. RDD (Resilient Distributed Dataset). DataFrames en Spark. SparkSQL. PySpark: la API Python (el MIT la usa). Instalar con Docker. Operaciones lazy vs acciones.", datacamp: [{ name: "Introduction to PySpark", url: "https://app.datacamp.com/learn/courses/introduction-to-pyspark", note: "" }, { name: "Cleaning Data with Apache Spark in Python", url: "https://app.datacamp.com/learn/courses/cleaning-data-with-apache-spark-in-python", note: "" }], resources: [{ name: "PySpark Tutorial – Databricks GRATIS", url: "https://spark.apache.org/docs/latest/api/python/getting_started/index.html" }] },
      { id: "7-3", name: "Apache Airflow — orquestación de pipelines", detail: "Qué es orquestación de workflows. DAG (Directed Acyclic Graph), Task, Operator, Scheduler. Escribir un DAG en Python. PythonOperator, BashOperator, MySqlOperator, SparkSubmitOperator. Programar con CRON. UI de Airflow: ejecuciones, logs, dependencias. Docker Compose para Airflow (MIT módulo 19).", datacamp: [{ name: "Introduction to Airflow in Python", url: "https://app.datacamp.com/learn/courses/introduction-to-airflow-in-python", note: "" }], resources: [{ name: "Airflow Official Tutorial", url: "https://airflow.apache.org/docs/apache-airflow/stable/tutorial/index.html" }, { name: "Marc Lamberti – Airflow YouTube", url: "https://youtube.com/c/MarcLamberti" }] },
      { id: "7-4", name: "DASK — Pandas paralelo para big data", detail: "Por qué DASK: Pandas no puede manejar datasets que no caben en RAM. DASK extiende Pandas para computación paralela. Lazy evaluation y dask.compute(). Leer múltiples archivos en paralelo. El MIT hace un proyecto de 100 millones de líneas con DASK (módulo 22).", datacamp: [], resources: [{ name: "DASK Tutorial – oficial GRATIS", url: "https://tutorial.dask.org/00_overview.html" }] },
      { id: "7-5", name: "Parquet, Feather y Apache Arrow", detail: "Por qué CSV es ineficiente para big data. Parquet: formato columnar comprimido, perfecto para analytics. Feather: binario ultrarrápido. Arrow: formato de memoria en columnas. Leer/escribir Parquet con Pandas y PySpark. El MIT usa estos en el módulo 21.", datacamp: [], resources: [{ name: "Apache Parquet – official docs", url: "https://parquet.apache.org/docs/" }, { name: "Apache Arrow Python Cookbook", url: "https://arrow.apache.org/cookbook/py/" }] }
    ],
    extraResources: {
      books: [
        { name: "Learning Spark (2nd Edition)", author: "Jules Damji et al.", free: false, url: "https://www.oreilly.com/library/view/learning-spark-2nd/9781492050032/", note: "El libro de Spark de O'Reilly — muy técnico y completo" },
        { name: "Kafka: The Definitive Guide", author: "Gwen Shapira et al.", free: true, url: "https://www.confluent.io/resources/kafka-the-definitive-guide-v2/", note: "Gratis con registro en Confluent — PDF oficial" }
      ],
      communities: [{ name: "DataTalks.Club – comunidad de data engineers", url: "https://datatalks.club/" }, { name: "r/apachespark", url: "https://reddit.com/r/apachespark" }],
      platforms: [{ name: "Databricks Community Edition – Spark gratis", url: "https://community.cloud.databricks.com/" }, { name: "DataCamp: PySpark Track", url: "https://app.datacamp.com/learn/courses/introduction-to-pyspark" }]
    }
  },
  {
    id: 8, emoji: "📡", title: "FASE 8: Streaming y Datos en Tiempo Real",
    subtitle: "Módulos 18, 23 del MIT. Kafka, Mosquitto, ThingsBoard, WebSockets.",
    duration: "6–8 semanas", color: "#1E40AF", accent: "#93C5FD",
    topics: [
      { id: "8-0", name: "Conceptos de streaming", detail: "Diferencia entre batch y streaming. Por qué el streaming es crítico: finanzas, IoT, redes sociales, logística. Event-driven architecture. Message broker. Producer y Consumer. Topics, partitions, offsets (conceptos Kafka).", datacamp: [], resources: [{ name: "Streaming vs Batch – Confluent Blog", url: "https://confluent.io/learn/batch-vs-real-time-data-processing/" }] },
      { id: "8-1", name: "Apache Kafka", detail: "Broker, ZooKeeper, Topics, Partitions, Producers, Consumers, Consumer Groups. Instalar Kafka con Docker. CLI: kafka-topics.sh, kafka-console-producer.sh, kafka-console-consumer.sh. kafka-python: producer y consumer en Python. Construir web server Node.js como consumer (MIT módulo 23). Kafka Connect y Kafka Streams.", datacamp: [], resources: [{ name: "Kafka Official Quickstart", url: "https://kafka.apache.org/quickstart" }, { name: "Kafka Tutorial – TechWorld with Nana YouTube", url: "https://youtube.com/watch?v=Ch5VhJzaoaI" }] },
      { id: "8-2", name: "MQTT, Mosquitto y IoT", detail: "Qué es IoT. MQTT: protocolo ligero para sensores. Por qué MQTT no HTTP para IoT: bajo ancho de banda, bajo consumo. Mosquitto: el broker MQTT más popular. Instalar Mosquitto. mosquitto_pub y mosquitto_sub. Producer MQTT en Python con Paho. Simular sensores de temperatura y humedad (MIT módulo 23).", datacamp: [], resources: [{ name: "Eclipse Mosquitto Docs", url: "https://mosquitto.org/documentation/" }, { name: "MQTT Tutorial – HiveMQ", url: "https://hivemq.com/mqtt-protocol/" }] },
      { id: "8-3", name: "ThingsBoard — dashboard IoT en tiempo real", detail: "Qué es ThingsBoard: plataforma IoT open-source. Instalar con Docker. Configurar un device. Recibir datos de Mosquitto vía MQTT. Crear dashboards en tiempo real: temperatura, humedad, alertas. Rule chains. El MIT hace un proyecto completo de streaming IoT aquí.", datacamp: [], resources: [{ name: "ThingsBoard Getting Started", url: "https://thingsboard.io/docs/getting-started-guides/helloworld/" }] },
      { id: "8-4", name: "WebSockets — comunicación bidireccional", detail: "Diferencia HTTP (request-response) vs WebSockets (conexión persistente). Cuándo usar: chat, datos de mercado, dashboards en vivo. websockets o Flask-SocketIO en Python. Enviar datos de streaming a una página web en tiempo real (MIT módulo 23).", datacamp: [], resources: [{ name: "WebSockets – MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API" }, { name: "Flask-SocketIO Tutorial", url: "https://flask-socketio.readthedocs.io/" }] }
    ],
    extraResources: {
      books: [
        { name: "Kafka: The Definitive Guide (v2)", author: "Gwen Shapira et al.", free: true, url: "https://www.confluent.io/resources/kafka-the-definitive-guide-v2/", note: "Gratis con registro en Confluent — el libro oficial de Kafka" }
      ],
      communities: [{ name: "Confluent Community Forum", url: "https://forum.confluent.io/" }, { name: "DataTalks.Club", url: "https://datatalks.club/" }],
      platforms: [{ name: "Confluent Training Platform – algunos cursos gratis", url: "https://training.confluent.io/" }]
    }
  },
  {
    id: 9, emoji: "🤖", title: "FASE 9: Machine Learning y Redes Neuronales",
    subtitle: "Módulos 20–21 del MIT. ML aplicado a data engineering.",
    duration: "8–10 semanas", color: "#5B21B6", accent: "#C4B5FD",
    topics: [
      { id: "9-0", name: "Fundamentos de Machine Learning", detail: "Qué es ML. Supervisado (clasificación, regresión), No supervisado (clustering), Por refuerzo. Train/Test split. Overfitting y underfitting. Métricas: accuracy, precision, recall, F1, MSE, RMSE. Pipeline de ML: datos → features → modelo → evaluación → deployment.", datacamp: [{ name: "Supervised Learning with scikit-learn", url: "https://app.datacamp.com/learn/courses/supervised-learning-with-scikit-learn", note: "" }], resources: [{ name: "ML Crash Course – Google GRATIS", url: "https://developers.google.com/machine-learning/crash-course" }] },
      { id: "9-1", name: "Scikit-learn — ML en Python", detail: "LinearRegression, LogisticRegression, DecisionTreeClassifier, RandomForestClassifier. Naïve Bayes: GaussianNB (el MIT lo implementa en módulo 20). K-Means: KMeans (también módulo 20). Pipeline de Scikit-learn. GridSearchCV. El MIT pide implementar Naïve Bayes y K-Means DESDE CERO en Python y luego con Scikit-learn.", datacamp: [{ name: "Supervised Learning with scikit-learn", url: "https://app.datacamp.com/learn/courses/supervised-learning-with-scikit-learn", note: "" }, { name: "Unsupervised Learning in Python", url: "https://app.datacamp.com/learn/courses/unsupervised-learning-in-python", note: "" }], resources: [{ name: "Scikit-learn User Guide – oficial", url: "https://scikit-learn.org/stable/user_guide.html" }, { name: "Kaggle ML Course – GRATIS", url: "https://kaggle.com/learn/intro-to-machine-learning" }] },
      { id: "9-2", name: "Gradient Descent — base del entrenamiento", detail: "Función de costo (loss function). Por qué minimizarla. Gradient descent: moverse opuesto al gradiente. Learning rate. Batch GD, Stochastic GD, Mini-batch GD. Implementar gradient descent desde cero en Python. El MIT pide 'Apply gradient descent to reduce error' — ahora entiendes qué significa.", datacamp: [], resources: [{ name: "Gradient Descent – 3Blue1Brown YouTube", url: "https://youtube.com/watch?v=IHZwWFHWa-w" }] },
      { id: "9-3", name: "Redes Neuronales y Deep Learning con TensorFlow", detail: "Neurona artificial. Perceptrón. Capas: input, hidden, output. ReLU, Sigmoid, Softmax. Forward y backpropagation. TensorFlow + Keras. Modelo secuencial, compilar, .fit(), .evaluate(), .predict(). El MIT usa Deep Dream en Colab con TensorFlow (proyecto de visualización de redes neuronales profundas).", datacamp: [{ name: "Introduction to TensorFlow in Python", url: "https://app.datacamp.com/learn/courses/introduction-to-tensorflow-in-python", note: "" }, { name: "Introduction to Deep Learning with Keras", url: "https://app.datacamp.com/learn/courses/introduction-to-deep-learning-with-keras", note: "" }], resources: [{ name: "TensorFlow Tutorials – oficial", url: "https://tensorflow.org/tutorials" }, { name: "Deep Learning Specialization – Coursera Andrew Ng", url: "https://coursera.org/specializations/deep-learning" }] },
      { id: "9-4", name: "Reinforcement Learning con OpenAI Gym", detail: "Agente, entorno, estado, acción, recompensa. Reward matrix. Q-Learning. Quality matrix (Q-matrix). Ecuación de Bellman: cómo calcular el valor óptimo. Deep Q-Network (DQN). OpenAI Gym (el MIT lo usa explícitamente). Implementar un robot de navegación con RL en Python.", datacamp: [], resources: [{ name: "RL: An Introduction – Sutton & Barto, GRATIS", url: "http://incompleteideas.net/book/the-book-2nd.html" }, { name: "Stable Baselines3 + OpenAI Gym Tutorial", url: "https://stable-baselines3.readthedocs.io/en/master/guide/quickstart.html" }] }
    ],
    extraResources: {
      books: [
        { name: "Hands-On ML with Scikit-Learn, Keras & TensorFlow", author: "Aurélien Géron", free: false, url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/", note: "El libro práctico de ML más completo — muy recomendado" },
        { name: "Deep Learning", author: "Goodfellow, Bengio, Courville", free: true, url: "https://www.deeplearningbook.org/", note: "Gratis en web — el libro teórico de deep learning" },
        { name: "Reinforcement Learning: An Introduction", author: "Sutton & Barto", free: true, url: "http://incompleteideas.net/book/the-book-2nd.html", note: "Gratis online — el libro clásico de RL" }
      ],
      communities: [{ name: "r/MachineLearning", url: "https://reddit.com/r/MachineLearning" }, { name: "fast.ai forums", url: "https://forums.fast.ai/" }],
      platforms: [{ name: "Kaggle Learn ML GRATIS", url: "https://kaggle.com/learn" }, { name: "fast.ai – Deep Learning gratis", url: "https://fast.ai/" }, { name: "Coursera Deep Learning Specialization (auditable)", url: "https://coursera.org/specializations/deep-learning" }]
    }
  },
  {
    id: 10, emoji: "🌐", title: "FASE 10: JavaScript, D3.js y Visualización Web",
    subtitle: "Módulo 23 del MIT. Visualizar datos directamente en el browser.",
    duration: "4–5 semanas", color: "#92400E", accent: "#FDE68A",
    topics: [
      { id: "10-0", name: "JavaScript para data engineers", detail: "Variables: var, let, const. Tipos, funciones y arrow functions. Arrays y objetos. Async/await y Promises. DOM: seleccionar elementos, cambiar contenido. Fetch API: llamar APIs desde el browser. JSON.parse() y JSON.stringify(). El MIT cubre JS en módulos 15 y 23.", datacamp: [], resources: [{ name: "JavaScript.info – el mejor tutorial de JS, GRATIS", url: "https://javascript.info/" }, { name: "freeCodeCamp JavaScript GRATIS", url: "https://freecodecamp.org/learn/javascript-algorithms-and-data-structures/" }] },
      { id: "10-1", name: "D3.js — Data-Driven Documents", detail: "Qué es D3: visualizaciones de datos en el browser con SVG. Cómo D3 une datos con elementos HTML/SVG. Scales, Axes. Bar chart, line chart, scatter plot, force-directed graph. d3.csv(), d3.json(). El MIT usa D3 en el módulo 23 para crear un sensemaking data pipeline visual.", datacamp: [], resources: [{ name: "D3.js Official Tutorial", url: "https://d3js.org/getting-started" }, { name: "Observable – D3 ejemplos interactivos", url: "https://observablehq.com/@d3/gallery" }] },
      { id: "10-2", name: "HTML y CSS básico", detail: "Estructura HTML: html, head, body, div, p, h1-h6, a, img. CSS: selectores, box model. Flexbox y Grid. Bootstrap 5: framework CSS para interfaces rápidas. El MIT usa HTML/CSS para renderizar visualizaciones y dashboards.", datacamp: [], resources: [{ name: "freeCodeCamp HTML & CSS GRATIS", url: "https://freecodecamp.org/learn/responsive-web-design/" }, { name: "Bootstrap 5 Docs", url: "https://getbootstrap.com/docs/5.3/" }] }
    ],
    extraResources: {
      books: [
        { name: "Interactive Data Visualization for the Web", author: "Scott Murray", free: false, url: "https://www.oreilly.com/library/view/interactive-data-visualization/9781491921296/", note: "El libro de D3.js — muy didáctico" }
      ],
      communities: [{ name: "Observable Community", url: "https://observablehq.com/" }],
      platforms: [{ name: "Observable – D3 playground gratis", url: "https://observablehq.com/@d3/gallery" }, { name: "freeCodeCamp – JavaScript & HTML/CSS GRATIS", url: "https://freecodecamp.org/" }]
    }
  },
  {
    id: 11, emoji: "🏗️", title: "FASE 11: Portafolio GitHub y Proyectos MIT-Level",
    subtitle: "La culminación. Lo que le demuestras al mercado laboral.",
    duration: "Continuo durante todo el proceso", color: "#991B1B", accent: "#FCA5A5",
    topics: [
      { id: "11-0", name: "Configurar tu GitHub profesional", detail: "README profile de GitHub. READMEs de calidad: descripción, instalación, arquitectura, tecnologías. GitHub Pages. Buenas prácticas de commits. .gitignore. Pull Requests aunque trabajes solo.", datacamp: [], resources: [{ name: "GitHub Profile README Generator", url: "https://rahuldkjain.github.io/gh-profile-readme-generator/" }, { name: "How to Write Good README – freeCodeCamp", url: "https://freecodecamp.org/news/how-to-write-a-good-readme-file/" }] },
      { id: "11-1", name: "Proyecto 1: Pipeline ETL completo", detail: "Extraer datos de una API pública. Transformar con Pandas. Cargar en MySQL. Visualizar con Matplotlib. Automatizar con Airflow (DAG cada hora). Containerizar con Docker Compose. Documentar arquitectura. Subir a GitHub.", datacamp: [], resources: [{ name: "APIs Públicas – lista gigante", url: "https://github.com/public-apis/public-apis" }] },
      { id: "11-2", name: "Proyecto 2: Big Data con Spark", detail: "Dataset: 1M+ filas de Kaggle. Cargar con PySpark. Transformar y limpiar. SparkSQL. Comparar rendimiento Pandas vs PySpark. Guardar en Parquet. DAG de Airflow que orqueste todo. Docker para Spark.", datacamp: [], resources: [{ name: "Kaggle Datasets – millones de datasets gratis", url: "https://kaggle.com/datasets" }] },
      { id: "11-3", name: "Proyecto 3: Streaming IoT en tiempo real", detail: "Productor: simular sensores IoT con Mosquitto. Broker: Kafka recibe datos. Consumidor: Python procesa y limpia. Visualización: ThingsBoard dashboard en tiempo real. Alertas por umbral. Docker Compose completo. Bonus: agregar CDC con Debezium.", datacamp: [], resources: [{ name: "Awesome Kafka – recursos comunidad", url: "https://github.com/monksy/awesome-kafka" }] },
      { id: "11-4", name: "Proyecto 4: ML integrado en pipeline de datos", detail: "Dataset de fraude financiero. Pipeline ETL para preparar datos. Entrenar modelo con Scikit-learn. GridSearchCV. Servir modelo como API con Flask. Dashboard con D3.js para predicciones en tiempo real. Docker. GitHub Actions para CI/CD básico.", datacamp: [], resources: [{ name: "Credit Card Fraud Dataset – Kaggle", url: "https://kaggle.com/datasets/mlg-ulb/creditcardfraud" }] },
      { id: "11-5", name: "Certificaciones complementarias", detail: "Google Professional Data Engineer (el más reconocido). AWS Certified Data Engineer Associate. Databricks Certified Apache Spark Developer. MongoDB Certified Developer. dbt Analytics Engineering Certification.", datacamp: [], resources: [{ name: "Google Cloud Professional Data Engineer", url: "https://cloud.google.com/certification/data-engineer" }, { name: "AWS Certified Data Engineer", url: "https://aws.amazon.com/certification/certified-data-engineer-associate/" }] }
    ],
    extraResources: {
      books: [
        { name: "Designing Data-Intensive Applications", author: "Martin Kleppmann", free: false, url: "https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/", note: "EL libro técnico más importante del campo — léelo en esta fase" }
      ],
      communities: [{ name: "r/dataengineering", url: "https://reddit.com/r/dataengineering" }, { name: "Locally Optimistic Discord", url: "https://locallyoptimistic.com/community/" }, { name: "DataTalks.Club – zona libre de BS", url: "https://datatalks.club/" }, { name: "LinkedIn Data Engineering groups", url: "https://linkedin.com" }],
      platforms: [{ name: "Kaggle Competitions – aplica todo lo aprendido", url: "https://kaggle.com/competitions" }, { name: "GitHub – portafolio público", url: "https://github.com" }]
    }
  }
];

const allTopics = phases.flatMap(p => p.topics.map(t => ({ ...t, phaseId: p.id })));
const totalTopics = allTopics.length;
const JASON_INITIAL = { "4-0": true, "4-1": true }; // Intro SQL completado, conceptos DB cubiertos

// ── Donut SVG ──
function DonutChart({ pct, color }) {
  const r = 52, cx = 64, cy = 64;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);
  return (
    <svg width="128" height="128" viewBox="0 0 128 128">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="14" />
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth="14"
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cy})`} style={{ transition: "stroke-dashoffset 0.6s ease" }} />
      <text x={cx} y={cy - 6} textAnchor="middle" fill="#F9FAFB" fontSize="22" fontWeight="800" fontFamily="'Courier New', monospace">{pct}%</text>
      <text x={cx} y={cy + 14} textAnchor="middle" fill="#9CA3AF" fontSize="10" fontFamily="'Courier New', monospace">completado</text>
    </svg>
  );
}

// ── Phase progress bar ──
function PhaseBar({ phase, checked }) {
  const total = phase.topics.length;
  const done = phase.topics.filter(t => checked[t.id]).length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <div style={{ marginBottom: "10px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "4px" }}>
        <span style={{ fontSize: "11px", color: "#D1D5DB", letterSpacing: "0.5px" }}>{phase.emoji} {phase.title.split(":")[1]?.trim() || phase.title}</span>
        <span style={{ fontSize: "11px", color: phase.accent, fontWeight: "700" }}>{done}/{total}</span>
      </div>
      <div style={{ height: "6px", background: "rgba(255,255,255,0.07)", borderRadius: "3px", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: phase.color, borderRadius: "3px", transition: "width 0.5s ease" }} />
      </div>
    </div>
  );
}

export default function Roadmap() {
  const [tab, setTab] = useState("roadmap");
  const [checked, setChecked] = useState(JASON_INITIAL);
  const [activePhase, setActivePhase] = useState(null);
  const [activeTopic, setActiveTopic] = useState(null);
  const [, setStorageReady] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const result = await window.storage.get(STORAGE_KEY);
        if (result) setChecked(JSON.parse(result.value));
        else setChecked(JASON_INITIAL);
      } catch { setChecked(JASON_INITIAL); }
      setStorageReady(true);
    }
    load();
  }, []);

  const toggle = useCallback((id) => {
    setChecked(prev => {
      const next = { ...prev, [id]: !prev[id] };
      window.storage?.set(STORAGE_KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const checkedCount = allTopics.filter(t => checked[t.id]).length;
  const overallPct = Math.round((checkedCount / totalTopics) * 100);
  const nextTopic = allTopics.find(t => !checked[t.id]);
  const nextPhase = nextTopic ? phases.find(p => p.id === nextTopic.phaseId) : null;

  const tabStyle = (t) => ({
    padding: "10px 20px", border: "none", cursor: "pointer", fontSize: "12px",
    fontFamily: "'Courier New', monospace", fontWeight: "700", letterSpacing: "1px",
    background: tab === t ? "rgba(239,68,68,0.15)" : "transparent",
    color: tab === t ? "#EF4444" : "#6B7280",
    borderBottom: tab === t ? "2px solid #EF4444" : "2px solid transparent",
    transition: "all 0.2s",
  });

  return (
    <div style={{ fontFamily: "'Courier New','Lucida Console',monospace", background: "#0A0A0A", minHeight: "100vh", color: "#E5E7EB" }}>

      {/* ── HEADER ── */}
      <div style={{ background: "linear-gradient(135deg,#1a0000,#3D0000,#1a0000)", borderBottom: "3px solid #8B0000", padding: "36px 24px 28px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(0deg,transparent,transparent 30px,rgba(139,0,0,0.04) 30px,rgba(139,0,0,0.04) 31px),repeating-linear-gradient(90deg,transparent,transparent 30px,rgba(139,0,0,0.04) 30px,rgba(139,0,0,0.04) 31px)" }} />
        <div style={{ position: "relative", maxWidth: "860px", margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
            <span style={{ fontSize: "10px", letterSpacing: "4px", color: "#EF4444", textTransform: "uppercase" }}>MIT xPRO Level · Data Engineering</span>
          </div>
          <h1 style={{ fontSize: "clamp(22px,4vw,40px)", fontWeight: "900", letterSpacing: "-0.5px", margin: "0 0 6px", color: "#FFF", lineHeight: 1.1 }}>
            ROADMAP: DATA ENGINEERING
          </h1>
          <p style={{ fontSize: "14px", color: "#9CA3AF", margin: "0 0 20px", fontFamily: "Georgia,serif", fontStyle: "italic" }}>
            Para <strong style={{ color: "#F9FAFB" }}>Jason Castillo</strong>, estudiante de Ingeniería Industrial — desde cero absoluto hasta nivel MIT xPRO
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {[["⏱️ Duración", "18–24 meses"], ["🗂️ Fases", "12 fases completas"], ["🎯 Destino", "MIT xPRO Certificate"], ["🇵🇦 Inicio", "Cero conocimiento técnico"]].map(([k, v]) => (
              <div key={k} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: "6px", padding: "8px 14px" }}>
                <div style={{ fontSize: "10px", color: "#9CA3AF" }}>{k}</div>
                <div style={{ fontSize: "13px", color: "#F9FAFB", fontWeight: "700" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TAB BAR ── */}
      <div style={{ background: "#111", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", paddingLeft: "24px" }}>
        {[["roadmap", "🗺️ ROADMAP"], ["progreso", "📊 MI PROGRESO"], ["recursos", "📚 RECURSOS EXTRA"]].map(([t, label]) => (
          <button key={t} onClick={() => setTab(t)} style={tabStyle(t)}>{label}</button>
        ))}
      </div>

      {/* ══════════════════════════ PROGRESO TAB ══════════════════════════ */}
      {tab === "progreso" && (
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "28px 16px" }}>
          {/* Overall + What's next */}
          <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "24px", marginBottom: "32px", alignItems: "center" }}>
            <div style={{ textAlign: "center" }}>
              <DonutChart pct={overallPct} color="#EF4444" />
              <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "4px" }}>{checkedCount} de {totalTopics} temas</div>
            </div>
            <div>
              {nextTopic && nextPhase ? (
                <div style={{ background: `${nextPhase.color}15`, border: `1px solid ${nextPhase.color}44`, borderRadius: "10px", padding: "20px" }}>
                  <div style={{ fontSize: "10px", color: nextPhase.accent, letterSpacing: "3px", textTransform: "uppercase", marginBottom: "8px" }}>▶ CONTINÚA AQUÍ</div>
                  <div style={{ fontSize: "11px", color: "#9CA3AF", marginBottom: "4px" }}>{nextPhase.emoji} {nextPhase.title}</div>
                  <div style={{ fontSize: "16px", color: "#F9FAFB", fontWeight: "800", lineHeight: "1.3" }}>{nextTopic.name}</div>
                  <div style={{ marginTop: "10px", fontSize: "12px", color: "#D1D5DB", fontFamily: "Georgia,serif" }}>{nextTopic.detail.slice(0, 160)}...</div>
                  <div style={{ marginTop: "12px", fontSize: "11px", color: nextPhase.accent }}>⏱ Duración estimada de la fase: {nextPhase.duration}</div>
                </div>
              ) : (
                <div style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.4)", borderRadius: "10px", padding: "20px", textAlign: "center" }}>
                  <div style={{ fontSize: "32px", marginBottom: "8px" }}>🎓</div>
                  <div style={{ fontSize: "18px", color: "#4ADE80", fontWeight: "800" }}>¡ROADMAP COMPLETADO!</div>
                  <div style={{ fontSize: "13px", color: "#9CA3AF", marginTop: "6px" }}>MIT xPRO level — Data Engineer profesional.</div>
                </div>
              )}
            </div>
          </div>

          {/* Phase bars */}
          <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "10px", padding: "24px" }}>
            <div style={{ fontSize: "10px", color: "#EF4444", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "20px" }}>Progreso por fase</div>
            {phases.map(p => <PhaseBar key={p.id} phase={p} checked={checked} />)}
          </div>

          {/* Stats grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "12px", marginTop: "20px" }}>
            {[
              ["✅ Completados", checkedCount, "#22C55E"],
              ["⏳ Restantes", totalTopics - checkedCount, "#F59E0B"],
              ["📈 Avance", `${overallPct}%`, "#EF4444"],
            ].map(([label, val, color]) => (
              <div key={label} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: "8px", padding: "16px", textAlign: "center" }}>
                <div style={{ fontSize: "10px", color: "#6B7280", marginBottom: "6px" }}>{label}</div>
                <div style={{ fontSize: "28px", fontWeight: "900", color }}>{val}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══════════════════════════ ROADMAP TAB ══════════════════════════ */}
      {tab === "roadmap" && (
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "20px 16px" }}>
          {/* Mini progress bar */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", padding: "12px 16px", background: "rgba(255,255,255,0.02)", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ fontSize: "12px", color: "#9CA3AF", whiteSpace: "nowrap" }}>Progreso total</div>
            <div style={{ flex: 1, height: "6px", background: "rgba(255,255,255,0.07)", borderRadius: "3px", overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${overallPct}%`, background: "linear-gradient(90deg,#DC2626,#EF4444)", borderRadius: "3px", transition: "width 0.5s" }} />
            </div>
            <div style={{ fontSize: "13px", color: "#EF4444", fontWeight: "800", whiteSpace: "nowrap" }}>{overallPct}% · {checkedCount}/{totalTopics}</div>
          </div>

          {/* What's next banner */}
          {nextTopic && nextPhase && (
            <div style={{ marginBottom: "20px", background: `${nextPhase.color}12`, border: `1px solid ${nextPhase.color}44`, borderRadius: "8px", padding: "12px 16px", display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "20px" }}>▶</span>
              <div>
                <div style={{ fontSize: "10px", color: nextPhase.accent, letterSpacing: "2px", textTransform: "uppercase" }}>Siguiente paso</div>
                <div style={{ fontSize: "13px", color: "#F9FAFB", fontWeight: "700" }}>{nextTopic.name} <span style={{ color: "#6B7280", fontWeight: "400" }}>— {nextPhase.title.split(":")[1]?.trim()}</span></div>
              </div>
            </div>
          )}

          {/* Warning */}
          <div style={{ marginBottom: "20px", padding: "10px 16px", background: "rgba(234,179,8,0.08)", border: "1px solid rgba(234,179,8,0.25)", borderRadius: "6px", fontSize: "12px", color: "#FCD34D" }}>
            ⚠️ El MIT xPRO asume Python, SQL y STEM como prerrequisitos. Este roadmap los construye desde cero. No saltes fases. Marca ✓ al dominar cada tema, no al terminar el tutorial.
          </div>

          {/* Phase list */}
          {phases.map(phase => {
            const isOpen = activePhase === phase.id;
            const phaseDone = phase.topics.filter(t => checked[t.id]).length;
            const phasePct = Math.round((phaseDone / phase.topics.length) * 100);
            return (
              <div key={phase.id} style={{ marginBottom: "10px" }}>
                <button onClick={() => { setActivePhase(isOpen ? null : phase.id); setActiveTopic(null); }} style={{ width: "100%", background: isOpen ? `${phase.color}18` : "rgba(255,255,255,0.02)", border: `1px solid ${isOpen ? phase.color : "rgba(255,255,255,0.07)"}`, borderRadius: isOpen ? "8px 8px 0 0" : "8px", padding: "16px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: "14px", textAlign: "left", transition: "all 0.2s" }}>
                  <span style={{ fontSize: "24px", flexShrink: 0 }}>{phase.emoji}</span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "12px", fontWeight: "800", color: phase.accent, letterSpacing: "1.5px", textTransform: "uppercase", marginBottom: "2px" }}>{phase.title}</div>
                    <div style={{ fontSize: "11px", color: "#6B7280", fontFamily: "Georgia,serif" }}>{phase.subtitle}</div>
                    <div style={{ marginTop: "6px", height: "4px", background: "rgba(255,255,255,0.07)", borderRadius: "2px", overflow: "hidden", width: "100%" }}>
                      <div style={{ height: "100%", width: `${phasePct}%`, background: phase.color, borderRadius: "2px", transition: "width 0.4s" }} />
                    </div>
                  </div>
                  <div style={{ flexShrink: 0, textAlign: "right" }}>
                    <div style={{ fontSize: "11px", color: phase.accent, background: `${phase.color}22`, border: `1px solid ${phase.color}44`, borderRadius: "4px", padding: "3px 8px", marginBottom: "4px", whiteSpace: "nowrap" }}>{phaseDone}/{phase.topics.length} · {phasePct}%</div>
                    <div style={{ fontSize: "10px", color: "#6B7280", marginBottom: "4px" }}>{phase.duration}</div>
                    <div style={{ fontSize: "16px", color: phase.accent }}>{isOpen ? "▲" : "▼"}</div>
                  </div>
                </button>

                {isOpen && (
                  <div style={{ border: `1px solid ${phase.color}33`, borderTop: "none", borderRadius: "0 0 8px 8px", background: `${phase.color}06` }}>
                    {phase.topics.map((topic, tIdx) => {
                      const isLast = tIdx === phase.topics.length - 1;
                      const topicKey = `${phase.id}-${tIdx}`;
                      const isTopicOpen = activeTopic === topicKey;
                      const isChecked = !!checked[topic.id];
                      const isNext = nextTopic?.id === topic.id;
                      return (
                        <div key={topic.id} style={{ borderBottom: !isLast ? `1px solid ${phase.color}18` : "none" }}>
                          <div style={{ display: "flex", alignItems: "center", background: isTopicOpen ? `${phase.color}12` : "transparent" }}>
                            {/* Checkbox */}
                            <button onClick={() => toggle(topic.id)} style={{ flexShrink: 0, width: "40px", height: "48px", background: "transparent", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }} title={isChecked ? "Marcar como pendiente" : "Marcar como completado"}>
                              <div style={{ width: "20px", height: "20px", borderRadius: "4px", border: `2px solid ${isChecked ? phase.color : "rgba(255,255,255,0.2)"}`, background: isChecked ? phase.color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s", flexShrink: 0 }}>
                                {isChecked && <span style={{ color: "#fff", fontSize: "12px", lineHeight: 1 }}>✓</span>}
                              </div>
                            </button>
                            {/* Topic label */}
                            <button onClick={() => setActiveTopic(isTopicOpen ? null : topicKey)} style={{ flex: 1, background: "transparent", border: "none", padding: "12px 8px 12px 0", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px", textAlign: "left" }}>
                              {isNext && <span style={{ fontSize: "10px", background: "#EF4444", color: "#fff", borderRadius: "3px", padding: "1px 5px", flexShrink: 0 }}>SIGUIENTE</span>}
                              <span style={{ fontSize: "13px", fontWeight: isChecked ? "400" : "700", color: isChecked ? "#6B7280" : (isTopicOpen ? phase.accent : "#D1D5DB"), textDecoration: isChecked ? "line-through" : "none", flex: 1 }}>{topic.name}</span>
                              {topic.datacamp.length > 0 && <span style={{ fontSize: "9px", background: "rgba(3,95,204,0.3)", color: "#60A5FA", border: "1px solid rgba(96,165,250,0.4)", borderRadius: "3px", padding: "1px 5px", flexShrink: 0 }}>DC</span>}
                              <span style={{ color: phase.accent, fontSize: "11px", flexShrink: 0 }}>{isTopicOpen ? "▲" : "▼"}</span>
                            </button>
                          </div>

                          {isTopicOpen && (
                            <div style={{ padding: "4px 20px 20px 56px" }}>
                              <p style={{ fontSize: "13px", color: "#D1D5DB", lineHeight: "1.8", fontFamily: "Georgia,serif", margin: "0 0 14px", borderLeft: `3px solid ${phase.color}55`, paddingLeft: "14px" }}>{topic.detail}</p>

                              {/* DataCamp courses */}
                              {topic.datacamp.length > 0 && (
                                <div style={{ marginBottom: "14px" }}>
                                  <div style={{ fontSize: "10px", color: "#60A5FA", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "6px", fontWeight: "800" }}>📘 En tu DataCamp</div>
                                  {topic.datacamp.map((dc, i) => (
                                    <a key={i} href={dc.url} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", marginBottom: "4px", background: dc.completed ? "rgba(34,197,94,0.1)" : dc.inProgress ? "rgba(251,191,36,0.1)" : "rgba(3,95,204,0.12)", border: `1px solid ${dc.completed ? "rgba(34,197,94,0.4)" : dc.inProgress ? "rgba(251,191,36,0.4)" : "rgba(96,165,250,0.3)"}`, borderRadius: "6px", textDecoration: "none", fontSize: "12px", color: dc.completed ? "#4ADE80" : dc.inProgress ? "#FCD34D" : "#93C5FD" }}>
                                      <span>{dc.completed ? "✅" : dc.inProgress ? "⏳" : "🎓"}</span>
                                      <span style={{ flex: 1 }}>{dc.name}</span>
                                      {dc.completed && <span style={{ fontSize: "10px", background: "rgba(34,197,94,0.2)", borderRadius: "3px", padding: "1px 5px" }}>COMPLETADO</span>}
                                      {dc.inProgress && <span style={{ fontSize: "10px", background: "rgba(251,191,36,0.2)", borderRadius: "3px", padding: "1px 5px" }}>42% — CONTINÚA</span>}
                                      {!dc.completed && !dc.inProgress && <span style={{ fontSize: "10px", opacity: 0.7 }}>→ Abrir</span>}
                                    </a>
                                  ))}
                                </div>
                              )}

                              {/* Resources */}
                              {topic.resources.length > 0 && (
                                <div>
                                  <div style={{ fontSize: "10px", color: phase.accent, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "6px", fontWeight: "800" }}>📚 Recursos</div>
                                  {topic.resources.map((res, i) => (
                                    <a key={i} href={res.url} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "7px 12px", marginBottom: "4px", background: `${phase.color}12`, border: `1px solid ${phase.color}30`, borderRadius: "6px", textDecoration: "none", fontSize: "12px", color: "#93C5FD" }}>
                                      <span style={{ color: phase.accent }}>→</span>{res.name}
                                    </a>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* ══════════════════════════ RECURSOS TAB ══════════════════════════ */}
      {tab === "recursos" && (
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "24px 16px" }}>
          <div style={{ marginBottom: "20px", padding: "14px 18px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: "8px", fontSize: "13px", color: "#FCA5A5", fontFamily: "Georgia,serif" }}>
            Todos los recursos ordenados según el roadmap. Los libros gratis los puedes abrir ahora mismo. Los de pago tienen enlace a dónde comprarlos — son los mejores del campo, valen la inversión cuando llegues a esa fase.
          </div>

          {phases.map(phase => {
            const hasContent = phase.extraResources.books.length > 0 || phase.extraResources.communities.length > 0 || phase.extraResources.platforms.length > 0;
            if (!hasContent) return null;
            return (
              <div key={phase.id} style={{ marginBottom: "20px", border: `1px solid ${phase.color}33`, borderRadius: "10px", overflow: "hidden" }}>
                {/* Phase header */}
                <div style={{ background: `${phase.color}15`, padding: "14px 20px", borderBottom: `1px solid ${phase.color}22` }}>
                  <div style={{ fontSize: "13px", fontWeight: "800", color: phase.accent, letterSpacing: "1px" }}>{phase.emoji} {phase.title}</div>
                  <div style={{ fontSize: "11px", color: "#6B7280", marginTop: "2px", fontFamily: "Georgia,serif" }}>{phase.subtitle}</div>
                </div>
                <div style={{ padding: "16px 20px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>

                  {/* Books */}
                  {phase.extraResources.books.length > 0 && (
                    <div>
                      <div style={{ fontSize: "10px", color: phase.accent, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "10px", fontWeight: "800" }}>📖 Libros</div>
                      {phase.extraResources.books.map((book, i) => (
                        <a key={i} href={book.url} target="_blank" rel="noopener noreferrer" style={{ display: "block", padding: "10px 12px", marginBottom: "8px", background: book.free ? "rgba(34,197,94,0.08)" : "rgba(255,255,255,0.03)", border: `1px solid ${book.free ? "rgba(34,197,94,0.3)" : "rgba(255,255,255,0.1)"}`, borderRadius: "8px", textDecoration: "none" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "3px" }}>
                            <span style={{ fontSize: "14px" }}>{book.free ? "🆓" : "💰"}</span>
                            <span style={{ fontSize: "12px", fontWeight: "700", color: "#F9FAFB" }}>{book.name}</span>
                          </div>
                          <div style={{ fontSize: "11px", color: "#6B7280" }}>por {book.author}</div>
                          <div style={{ fontSize: "11px", color: book.free ? "#4ADE80" : "#9CA3AF", marginTop: "3px" }}>{book.note}</div>
                        </a>
                      ))}
                    </div>
                  )}

                  <div>
                    {/* Platforms */}
                    {phase.extraResources.platforms.length > 0 && (
                      <div style={{ marginBottom: "16px" }}>
                        <div style={{ fontSize: "10px", color: phase.accent, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "10px", fontWeight: "800" }}>🖥️ Plataformas</div>
                        {phase.extraResources.platforms.map((p, i) => (
                          <a key={i} href={p.url} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 10px", marginBottom: "4px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "6px", textDecoration: "none", fontSize: "11px", color: "#93C5FD" }}>
                            <span>→</span>{p.name}
                          </a>
                        ))}
                      </div>
                    )}

                    {/* Communities */}
                    {phase.extraResources.communities.length > 0 && (
                      <div>
                        <div style={{ fontSize: "10px", color: phase.accent, letterSpacing: "2px", textTransform: "uppercase", marginBottom: "10px", fontWeight: "800" }}>💬 Comunidades</div>
                        {phase.extraResources.communities.map((c, i) => (
                          <a key={i} href={c.url} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "center", gap: "6px", padding: "7px 10px", marginBottom: "4px", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "6px", textDecoration: "none", fontSize: "11px", color: "#A78BFA" }}>
                            <span>→</span>{c.name}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Global communities & anti-tutorial-hell note */}
          <div style={{ marginTop: "8px", padding: "20px", background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.25)", borderRadius: "10px" }}>
            <div style={{ fontSize: "10px", color: "#EF4444", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "12px", fontWeight: "800" }}>⚠️ Regla Anti-Tutorial-Hell</div>
            <p style={{ fontSize: "13px", color: "#FCA5A5", lineHeight: "1.8", fontFamily: "Georgia,serif", margin: 0 }}>
              Por cada hora de tutorial o video, pasa al menos una hora escribiendo código propio que no estaba en el tutorial. Si aprendiste un JOIN, escríbelo con un dataset diferente sin ver el tutorial. Si no puedes hacerlo solo, no lo aprendiste — solo lo viste. Marca el checkbox solo cuando puedas explicárselo a alguien más.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}