// Proyectos del portafolio. Para agregar o quitar uno, edita esta lista.
const gh = (repo) => `https://github.com/EderCabascango/${repo}`;

const project = (data) => ({ ...data, tags: data.tools });

export const PROJECTS = [
    project({
        id: 9,
        image: "/static/images/cover_cortex.svg",
        title: "Fuyu Cortex – ERP florícola con agente de IA",
        description: "ERP para el sector florícola, actualmente en piloto, con un asistente de IA que responde en lenguaje natural preguntas sobre los datos del sistema, en modo de solo lectura.",
        tools: "ERP, Agentes de IA, Consultas en lenguaje natural",
    }),
    project({
        id: 8,
        title: "Fuyu Enterprise RAG",
        description: "Sistema RAG empresarial con búsqueda híbrida (semántica y léxica), evaluación automática LLM-as-a-judge de fidelidad y relevancia, y observabilidad de extremo a extremo con Azure Application Insights.",
        tools: "Azure OpenAI, Azure AI Search, Python, Chainlit, OpenTelemetry, Bicep",
        github_link: gh("fuyu-enterprise-rag"),
        image: "/static/images/LogoFuyuApp_slogan.png",
    }),
    project({
        id: 7,
        title: "RoseFlow AI – IA multimodal y logística",
        description: "Plataforma para optimizar la cadena de suministro florícola: extrae datos de facturas físicas con IA multimodal y calcula rutas de distribución con un motor de optimización de rutas (VRP).",
        tools: "Gemini, Google OR-Tools, PostgreSQL (pgvector), Docker, SQLAlchemy",
        github_link: gh("RoseFlow-AI"),
        image: "/static/images/f40f4df3-7e8f-4e1c-92a8-0be6656527e4_47PdrRA.jpg",
    }),
    project({
        id: 10,
        image: "/static/images/cover_forecast.svg",
        title: "Pronóstico de ventas en retail (MLOps)",
        description: "Sistema de pronóstico de demanda de extremo a extremo: pipeline ETL Medallion, variables temporales validadas, modelos de gradient boosting, evaluación de riesgo de inventario, registro de modelos en MLflow, API REST en FastAPI e interfaz en Streamlit.",
        tools: "Python, MLflow, FastAPI, Streamlit, Gradient Boosting",
        github_link: gh("favorita-store-sales-forecasting-mlops"),
    }),
    project({
        id: 11,
        image: "/static/images/cover_gcp.svg",
        title: "Pipeline de ML serverless en GCP",
        description: "Pipeline de inferencia por lotes: preparación de datos en BigQuery, modelo almacenado en Cloud Storage y predicción con Vertex AI Pipelines y Cloud Run, con separación en varios proyectos y permisos IAM de mínimo privilegio.",
        tools: "BigQuery, Vertex AI, Kubeflow Pipelines, Cloud Run, IAM",
        github_link: gh("Production-Grade-Serverless-ML-Pipeline-with-Least-Privilege-IAM-on-GCP"),
    }),
    project({
        id: 12,
        image: "/static/images/cover_risk.svg",
        title: "Riesgo crediticio con XGBoost",
        description: "Predicción de la probabilidad de impago sobre una cartera de más de 250 mil clientes con clases muy desbalanceadas, desarrollada en Databricks. El modelo XGBoost alcanzó un AUC-ROC de 0,88 en el conjunto de prueba.",
        tools: "Databricks, PySpark, XGBoost, Scikit-learn, SMOTE",
        github_link: gh("Credit-Risk---XGboost"),
    }),
    project({
        id: 2,
        title: "Predicción de churn de clientes",
        description: "Modelo supervisado que estima la probabilidad de que un cliente de telecomunicaciones abandone el servicio. Incluye análisis exploratorio, balanceo de clases con SMOTE, comparación de Regresión Logística, Árboles de Decisión, Random Forest y SVM, una API en Django REST y una interfaz en Flutter.",
        tools: "Python, Scikit-Learn, Pandas, Django REST, Flutter",
        github_link: gh("Churning-Clientes"),
        image: "/static/images/Churning_Clientes2.png",
    }),
];
