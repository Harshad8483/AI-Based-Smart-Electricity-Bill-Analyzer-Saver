from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import pandas as pd
import numpy as np
import pickle
import os
from datetime import datetime, timedelta
from pydantic import BaseModel

app = FastAPI(title="GreenAI Electricity Analyzer")

# CORS Setup
origins = [
    "http://localhost",
    "http://localhost:5173", # Vite default
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables to store data and model
DATA_PATH = "electricity_data.csv"
MODEL_PATH = "electricity_model.pkl"

data_store = None
model_store = None

# Initialize data and model on startup
@app.on_event("startup")
async def startup_event():
    global data_store, model_store
    
    # Check if files exist, if not, wait for first upload or generate
    if os.path.exists(DATA_PATH):
        try:
            data_store = pd.read_csv(DATA_PATH)
            data_store['date'] = pd.to_datetime(data_store['date'])
            print("Data loaded successfully.")
        except Exception as e:
            print(f"Error loading data: {e}")
            
    if os.path.exists(MODEL_PATH):
        try:
            with open(MODEL_PATH, 'rb') as f:
                model_store = pickle.load(f)
            print("Model loaded successfully.")
        except Exception as e:
            print(f"Error loading model: {e}")

class PredictionResponse(BaseModel):
    predicted_usage: float
    estimated_bill: float
    co2_emissions: float
    green_score: float
    unit: str = "kWh"

@app.get("/")
def read_root():
    return {"message": "Welcome to GreenAI Energy Analyzer API"}

@app.get("/api/stats")
def get_stats():
    global data_store
    if data_store is None:
        return JSONResponse(status_code=404, content={"message": "No data available"})
    
    usage = data_store['usage']
    
    stats = {
        "average_usage": float(usage.mean()),
        "peak_usage": float(usage.max()),
        "last_recorded": float(usage.iloc[-1]),
        "total_readings": len(usage)
    }
    return stats

@app.get("/api/trends")
def get_trends():
    global data_store
    if data_store is None:
        return JSONResponse(status_code=404, content={"message": "No data available"})
    
    # Return data for charts (last 30 points for clarity if dataset is large)
    recent_data = data_store.tail(30).copy()
    recent_data['date'] = recent_data['date'].dt.strftime('%Y-%m-%d')
    records = recent_data[['date', 'usage']].to_dict(orient='records')
    return records

@app.get("/api/predict", response_model=PredictionResponse)
def predict_next():
    global data_store, model_store
    if data_store is None or model_store is None:
        return JSONResponse(status_code=404, content={"message": "Model or Data not available"})
    
    last_usage = data_store['usage'].iloc[-1]
    avg_usage = data_store['usage'].mean()
    
    # Reshape for sklearn
    input_data = np.array([[last_usage]])
    prediction = model_store.predict(input_data)[0]
    
    # Calculations
    # Approx cost: $0.15 per kWh (example)
    # CO2: 0.4 kg per kWh (approx grid average)
    estimated_bill = prediction * 0.15 
    co2_emissions = prediction * 0.4 
    
    # Green Score Calculation (Simple Heuristic)
    # If prediction is lower than average, score is high.
    # Baseline score 70. Adjust by % difference from average.
    if avg_usage > 0:
        diff_pct = (avg_usage - prediction) / avg_usage
        raw_score = 70 + (diff_pct * 40) # +10% efficiency -> +4 points
    else:
        raw_score = 50
        
    green_score = max(0, min(100, raw_score))
    
    return {
        "predicted_usage": float(prediction),
        "estimated_bill": float(estimated_bill),
        "co2_emissions": float(co2_emissions),
        "green_score": float(green_score)
    }

@app.post("/api/upload")
async def upload_file(file: UploadFile = File(...)):
    global data_store
    try:
        contents = await file.read()
        import io
        df = pd.read_csv(io.BytesIO(contents))
        
        # Column validation and mapping logic
        # Map User columns to internal standard 'date' and 'usage'
        column_mapping = {
            'Timestamp': 'date',
            'Electricity_Consumption': 'usage',
            'Date': 'date',
            'Consumption': 'usage'
        }
        
        df.rename(columns=column_mapping, inplace=True)
        
        # Check if critical columns exist
        if 'usage' not in df.columns:
             # Try to find numeric column if no specific name matches
            numeric_cols = df.select_dtypes(include=[np.number]).columns
            if len(numeric_cols) > 0:
                df.rename(columns={numeric_cols[0]: 'usage'}, inplace=True)
            else:
                 return JSONResponse(status_code=400, content={"message": "Invalid CSV format. No 'Electricity_Consumption' or 'usage' column found."})
        
        if 'date' not in df.columns:
            # Create dummy date index if missing
            df['date'] = pd.date_range(end=datetime.now(), periods=len(df), freq='D')
        else:
            df['date'] = pd.to_datetime(df['date'])
        
        data_store = df
        
        # Save to disk
        data_store.to_csv(DATA_PATH, index=False)
        
        return {"message": "File uploaded and processed successfully", "rows": len(df), "columns": list(df.columns)}
    except Exception as e:
        return JSONResponse(status_code=500, content={"message": f"Upload failed: {str(e)}"})
