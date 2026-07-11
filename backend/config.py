from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

MODEL_PATH = BASE_DIR / "models" / "delay_model.pkl"

DATA_PATH = BASE_DIR / "data" / "DataCoSupplyChainDataset.csv"

FEATURE_PATH = BASE_DIR / "feature_importance.csv"