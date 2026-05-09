from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
app = FastAPI(title = "DSA Visualiser API")

app.add_middleware(CORSMiddleware,allow_origins=[],allow_methods=["*"],allow_headers=["*"],)

@app.get("/")
def root():
    return {"message" : "DSA Visualiser Backend Running"}

@app.get("/health")
def health():
    return {"status" : "Ok"}

