import pandas as pd
from sklearn.ensemble import RandomForestRegressor
import joblib

def train_yield_model():
    # Load your historical CSV
    data = pd.read_csv('../data/historical_yields.csv')
    
    # Simple feature selection
    X = data[['rainfall', 'soil_quality', 'fertilizer_use']]
    y = data['actual_yield']
    
    model = RandomForestRegressor(n_estimators=100)
    model.fit(X, y)
    
    # Save the model to the /models folder
    joblib.dump(model, '../models/yield_predictor.pkl')
    print("Yield Prediction Model Trained & Saved!")

if __name__ == "__main__":
    train_yield_model()