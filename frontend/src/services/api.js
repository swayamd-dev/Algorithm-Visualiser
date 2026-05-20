const API_BASE = 'http://localhost:8000'

export const api = {
    streamSortingSteps(algorithm, array, onStep, onComplete, onError){
        const encodedArray = encodeURIComponent(JSON.stringify(array))
        const eventSource = new EventSource('${API_BASE}/sort/${algorithm}/stream?array=${encodedArray}')
        eventSource.onmessage = (event) => {
            const step = JSON.parse(event.data)
            if (step.complete){
                eventSource.close()
                onComplete()
            } else {
                onStep(step)
            }
        }
        eventSource.onerror = onError
        return eventSource
    }, 

    async runSorting(algorithm, array){
        const response = await fetch('${API_BASE}/sort/${algorithm}', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({array})
        })
        return response.json()
    }
}