from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers.todos import router as todos_router

app = FastAPI(
    title="Todo App Windows 10 Style",
    description="Una aplicación de lista de tareas con diseño moderno Windows 10/11",
    version="2.0.0"
)

# Configurar CORS — permite todos los orígenes en desarrollo
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Incluir routers
app.include_router(todos_router)

@app.get("/")
def read_root():
    return {"message": "Todo App Windows 10 Style API"}

@app.get("/health")
def health_check():
    return {"status": "OK", "message": "API is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)