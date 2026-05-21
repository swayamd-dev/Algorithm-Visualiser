import asyncio
from typing import List, Dict, Any
# Bubble Sort Algorithm with step-by-step visualization

# Merge Sort, Quick sort, Insertion sort, Selection Sort, 

async def insertion_sort_with_steps(arr: List[int]) -> List[Dict[str, Any]]:
    """Insertion sort algorithm that yields visualization steps"""
    steps = []
    arr = arr.copy()
    
    steps.append({
        "type": "info",
        "message": "Insertion Sort: Building sorted array one element at a time"
    })
    
    for i in range(1, len(arr)):
        key = arr[i]
        j = i - 1
        
        steps.append({
            "type": "info",
            "message": f"Inserting element {key} at position {i} into sorted portion"
        })
        
        # Highlight the key element being inserted
        steps.append({
            "type": "highlight",
            "indices": [i],
            "message": f"Current key: {key}"
        })
        await asyncio.sleep(0)
        
        while j >= 0 and arr[j] > key:
            # Compare key with element at j
            steps.append({
                "type": "compare",
                "indices": [j, i],
                "values": [arr[j], key],
                "message": f"Comparing {arr[j]} > {key}"
            })
            await asyncio.sleep(0)
            
            # Shift element to the right
            arr[j + 1] = arr[j]
            steps.append({
                "type": "set",
                "index": j + 1,
                "value": arr[j],
                "array": arr.copy(),
                "message": f"Shifting {arr[j]} to position {j + 1}"
            })
            await asyncio.sleep(0)
            
            j -= 1
        
        # Place key in its correct position
        arr[j + 1] = key
        steps.append({
            "type": "set",
            "index": j + 1,
            "value": key,
            "array": arr.copy(),
            "message": f"Placed {key} at position {j + 1}"
        })
        await asyncio.sleep(0)
        
        # Mark all elements up to i as finalized (they're sorted)
        for k in range(i + 1):
            steps.append({
                "type": "finalize",
                "index": k
            })
        await asyncio.sleep(0)
    
    steps.append({
        "type": "complete",
        "message": "Insertion Sort completed! Array is now sorted."
    })
    
    return steps


async def selection_sort_with_steps(arr: List[int]) -> List[Dict[str, Any]]:
    """Selection sort algorithm that yields visualization steps"""
    steps = []
    arr = arr.copy()
    
    steps.append({
        "type": "info",
        "message": "Selection Sort: Finding minimum element and placing at beginning"
    })
    
    n = len(arr)
    
    for i in range(n):
        min_idx = i
        
        steps.append({
            "type": "info",
            "message": f"Finding minimum element from position {i} to {n - 1}"
        })
        
        # Find minimum element in remaining unsorted array
        for j in range(i + 1, n):
            # Compare current minimum candidate with next element
            steps.append({
                "type": "compare",
                "indices": [min_idx, j],
                "values": [arr[min_idx], arr[j]],
                "message": f"Comparing current minimum {arr[min_idx]} with {arr[j]}"
            })
            await asyncio.sleep(0)
            
            if arr[j] < arr[min_idx]:
                min_idx = j
                steps.append({
                    "type": "info",
                    "message": f"New minimum found: {arr[min_idx]} at position {min_idx}"
                })
                await asyncio.sleep(0)
        
        # Swap the found minimum element with the first element
        if min_idx != i:
            steps.append({
                "type": "swap",
                "indices": [i, min_idx],
                "values": [arr[i], arr[min_idx]],
                "message": f"Swapping {arr[i]} with minimum {arr[min_idx]}"
            })
            arr[i], arr[min_idx] = arr[min_idx], arr[i]
            steps.append({
                "type": "array_update",
                "array": arr.copy(),
                "message": f"After swap: {arr[i]} now at position {i}"
            })
            await asyncio.sleep(0)
        
        # Mark current position as finalized
        steps.append({
            "type": "finalize",
            "index": i,
            "message": f"Element {arr[i]} is now in its final sorted position"
        })
        await asyncio.sleep(0)
    
    steps.append({
        "type": "complete",
        "message": "Selection Sort completed! Array is now sorted."
    })
    
    return steps





async def bubble_sort_with_steps(arr: List[int]) -> List[Dict[str, Any]]:
    steps = []
    n = len(arr)
    arr = arr.copy()
    
    for i in range(n):
        for j in range(0, n - i - 1):
            # Compare step
            steps.append({
                "type": "compare",
                "indices": [j, j + 1],
                "values": [arr[j], arr[j + 1]]
            })
            await asyncio.sleep(0)
            
            if arr[j] > arr[j + 1]:
                # Swap step
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                steps.append({
                    "type": "swap",
                    "indices": [j, j + 1],
                    "array": arr.copy()
                })
                await asyncio.sleep(0)
        
        # Mark as finalized
        steps.append({
            "type": "finalize",
            "index": n - i - 1
        })
    
    return steps

# Quick Sort Algorithm with step-by-step visualization
async def quick_sort_with_steps(arr: List[int]) -> List[Dict[str, Any]]:
    steps = []
    arr = arr.copy()
    
    async def quick_sort_recursive(low, high):
        if low < high:
            pi = await partition(low, high)
            await quick_sort_recursive(low, pi - 1)
            await quick_sort_recursive(pi + 1, high)
    
    async def partition(low, high):
        pivot = arr[high]
        i = low - 1
        
        steps.append({
            "type": "info",
            "message": f"Partition: pivot = {pivot} at index {high}"
        })
        
        for j in range(low, high):
            steps.append({
                "type": "compare",
                "indices": [j, high],
                "values": [arr[j], pivot]
            })
            await asyncio.sleep(0)
            
            if arr[j] <= pivot:
                i += 1
                arr[i], arr[j] = arr[j], arr[i]
                steps.append({
                    "type": "swap",
                    "indices": [i, j],
                    "array": arr.copy()
                })
                await asyncio.sleep(0)
        
        arr[i + 1], arr[high] = arr[high], arr[i + 1]
        steps.append({
            "type": "swap",
            "indices": [i + 1, high],
            "array": arr.copy()
        })
        await asyncio.sleep(0)
        
        steps.append({
            "type": "info",
            "message": f"Pivot {pivot} placed at index {i + 1}"
        })
        
        return i + 1
    
    await quick_sort_recursive(0, len(arr) - 1)
    
    # Mark all as finalized
    for i in range(len(arr)):
        steps.append({"type": "finalize", "index": i})
    
    steps.append({
        "type": "complete",
        "message": "Quick Sort completed!"
    })
    
    return steps

# Merge Sort Algorithm with step-by-step visualization
async def merge_sort_with_steps(arr: List[int]) -> List[Dict[str, Any]]:
    steps = []
    arr = arr.copy()
    
    async def merge_sort_recursive(left, right):
        if left < right:
            mid = (left + right) // 2
            await merge_sort_recursive(left, mid)
            await merge_sort_recursive(mid + 1, right)
            await merge(left, mid, right)
    
    async def merge(left, mid, right):
        left_arr = arr[left:mid + 1]
        right_arr = arr[mid + 1:right + 1]
        
        i = j = 0
        k = left
        
        steps.append({
            "type": "info",
            "message": f"Merging subarrays [{left}:{mid}] and [{mid + 1}:{right}]"
        })
        
        while i < len(left_arr) and j < len(right_arr):
            steps.append({
                "type": "compare",
                "indices": [left + i, mid + 1 + j],
                "values": [left_arr[i], right_arr[j]]
            })
            await asyncio.sleep(0)
            
            if left_arr[i] <= right_arr[j]:
                arr[k] = left_arr[i]
                steps.append({
                    "type": "set",
                    "index": k,
                    "value": left_arr[i],
                    "array": arr.copy()
                })
                i += 1
            else:
                arr[k] = right_arr[j]
                steps.append({
                    "type": "set",
                    "index": k,
                    "value": right_arr[j],
                    "array": arr.copy()
                })
                j += 1
            k += 1
        
        while i < len(left_arr):
            arr[k] = left_arr[i]
            steps.append({
                "type": "set",
                "index": k,
                "value": left_arr[i],
                "array": arr.copy()
            })
            i += 1
            k += 1
        
        while j < len(right_arr):
            arr[k] = right_arr[j]
            steps.append({
                "type": "set",
                "index": k,
                "value": right_arr[j],
                "array": arr.copy()
            })
            j += 1
            k += 1
    
    await merge_sort_recursive(0, len(arr) - 1)
    
    for i in range(len(arr)):
        steps.append({"type": "finalize", "index": i})
    
    steps.append({
        "type": "complete",
        "message": "Merge Sort completed!"
    })
    
    return steps
