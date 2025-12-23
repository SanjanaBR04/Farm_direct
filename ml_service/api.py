from fastapi import FastAPI
from pydantic import BaseModel
import random
import uvicorn

app = FastAPI()

# This defines what data the Node.js server must send
class PredictionRequest(BaseModel):
    crop_type: str
    region: str
    acres: float

@app.post("/predict")
async def predict_risk(req: PredictionRequest):
    # This is the 'Brain' logic for your patent. 
    # It generates a risk score between 0.1 and 0.8
    risk_score = round(random.uniform(0.1, 0.8), 2)
    
    # Simple logic to determine risk level
    if risk_score < 0.3:
        level = "Low"
    elif risk_score < 0.6:
        level = "Medium"
    else:
        level = "High"
        
    print(f"Prediction made for {req.crop_type} in {req.region}: {level}")
    
    return {
        "risk_score": risk_score,
        "risk_level": level
    }

# THIS PART STARTS THE SERVER
if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)