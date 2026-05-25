from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from pydantic import BaseModel
from typing import List, Dict, Any
import json
import asyncio
import time
from algorithms.sorting import (
    bubble_sort_with_steps, 
    quick_sort_with_steps, 
    merge_sort_with_steps,
    insertion_sort_with_steps,  # NEW
    selection_sort_with_steps   # NEW
)

from ai_tutor import explain_step
# Merge Sort, Quick sort, Insertion sort, Selection Sort, 



app = FastAPI(title="DSA Visualiser API")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class SortRequest(BaseModel):
    array: List[int]

@app.get("/")
def root():
    return {"message": "DSA Visualiser Backend Running"}

@app.post("/sort/bubble")
async def bubble_sort(request: SortRequest):
    steps = await bubble_sort_with_steps(request.array)
    final_array = steps[-1].get("array", request.array) if steps else request.array
    return {"steps": steps, "final_array": final_array}

@app.post("/sort/quick")
async def quick_sort(request: SortRequest):
    steps = await quick_sort_with_steps(request.array)
    final_array = steps[-1].get("array", request.array) if steps else request.array
    return {"steps": steps, "final_array": final_array}

@app.post("/sort/merge")
async def merge_sort(request: SortRequest):
    steps = await merge_sort_with_steps(request.array)
    final_array = steps[-1].get("array", request.array) if steps else request.array
    return {"steps": steps, "final_array": final_array}

@app.post("/sort/insertion")
async def insertion_sort(request: SortRequest):
    steps = await insertion_sort_with_steps(request.array)
    final_array = steps[-1].get("array", request.array) if steps else request.array
    return {"steps": steps, "final_array": final_array}

@app.post("/sort/selection")
async def selection_sort(request: SortRequest):
    steps = await selection_sort_with_steps(request.array)
    final_array = steps[-1].get("array", request.array) if steps else request.array
    return {"steps": steps, "final_array": final_array}

@app.get("/sort/{algorithm}/stream")
async def sort_stream(algorithm: str, array: str):
    import ast
    arr = ast.literal_eval(array)
    
    async def event_generator():
        if algorithm == "bubble":
            steps = await bubble_sort_with_steps(arr)
        elif algorithm == "quick":
            steps = await quick_sort_with_steps(arr)
        elif algorithm == "merge":
            steps = await merge_sort_with_steps(arr)
        else:
            steps = []
        
        for step in steps:
            yield f"data: {json.dumps(step)}\n\n"
            await asyncio.sleep(0.1)  # 100ms between steps for visibility
        
        yield f"data: {json.dumps({'type': 'complete', 'message': f'{algorithm.capitalize()} sort finished!'})}\n\n"
    
    return StreamingResponse(event_generator(), media_type="text/event-stream")

class AiTutorRequest(BaseModel):
    algorithm: str 
    step: Dict[str, Any]

@app.post("/ai/explain")
async def ai_tutor_explain(request: AiTutorRequest):
    explanation = await explain_step(request.algorithm, request.step)
    return {"explanation": explanation}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)