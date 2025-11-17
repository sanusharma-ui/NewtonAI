@echo off
echo NEWTON AI....

:: Ollama
start "OLLAMA" cmd /c "ollama serve"
timeout /t 5

:: FastAPI
start "API" cmd /c "call venv_final\Scripts\activate && uvicorn backend.main:app --port=8000 --reload"

:: React
cd frontend
start "FRONTEND" cmd /c "npm run dev -- --host"

echo.
echo NEWTON LIVE: http://localhost:5173
echo 
echo.
pause