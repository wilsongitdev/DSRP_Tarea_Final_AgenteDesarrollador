from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers.todos import router as todos_router

app = FastAPI(
    title="Todo App Windows 95 Style",
    description="Una aplicación de lista de tareas con diseño retro Windows 95",
    version="1.0.0"
)

# Configurar CORS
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
    return {"message": "Todo App Windows 95 Style API"}

@app.get("/health")
def health_check():
    return {"status": "OK", "message": "API is running"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)